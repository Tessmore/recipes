// Generates src/generated/embeddings.json: one vector per recipe, used by the semantic search.
// Runs before `dev` and `build`. Only new or changed recipes are embedded again, so when nothing
// changed the model is not even loaded.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const recipesDir = path.join(root, "recipes");
const outFile = path.join(root, "src", "generated", "embeddings.json");
const config = JSON.parse(await readFile(path.join(root, "src", "search", "config.json"), "utf8"));

const MEAL_TYPES = { breakfast: "ontbijt", lunch: "lunch", dinner: "diner, avondeten", snack: "snack, tussendoortje" };

/** The text that represents a recipe for the search. Steps are left out: they add noise, not meaning. */
function recipeText(recipe) {
    return [
        recipe.title,
        recipe.description,
        MEAL_TYPES[recipe.mealType],
        ...(recipe.ingredients ?? []),
        ...(recipe.sideIngredients ?? []).flatMap((side) => [side.title, ...side.items]),
    ]
        .filter(Boolean)
        .join("\n");
}

let previous = { model: null, dtype: null, recipes: {} };
try {
    previous = JSON.parse(await readFile(outFile, "utf8"));
} catch {
    // First run: nothing to reuse
}
const reusable = previous.model === config.model && previous.dtype === config.dtype ? previous.recipes : {};

const files = (await readdir(recipesDir)).filter((file) => file.endsWith(".json")).sort();
const result = {};
const todo = [];

for (const file of files) {
    const slug = file.replace(/\.json$/, "");
    const text = recipeText(JSON.parse(await readFile(path.join(recipesDir, file), "utf8")));
    const hash = createHash("sha256").update(text).digest("hex").slice(0, 16);

    if (reusable[slug]?.hash === hash) {
        result[slug] = reusable[slug];
    } else {
        todo.push({ slug, text, hash });
    }
}

if (todo.length > 0) {
    console.log(`Embedding ${todo.length} recipe(s) with ${config.model}...`);
    const { pipeline } = await import("@huggingface/transformers");
    const extractor = await pipeline("feature-extraction", config.model, { dtype: config.dtype });

    for (const { slug, text, hash } of todo) {
        const output = await extractor(config.passagePrefix + text, { pooling: "mean", normalize: true });
        result[slug] = { hash, vector: Array.from(output.data, (value) => Math.round(value * 1e5) / 1e5) };
        console.log(`  ${slug}`);
    }
}

const removed = Object.keys(previous.recipes ?? {}).filter((slug) => !(slug in result));
const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
const json = JSON.stringify({ model: config.model, dtype: config.dtype, recipes: sorted });

if (todo.length > 0 || removed.length > 0 || previous.model !== config.model || previous.dtype !== config.dtype) {
    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, json + "\n");
    console.log(`Wrote ${path.relative(root, outFile)} (${files.length} recipes)`);
} else {
    console.log(`Embeddings are up to date (${files.length} recipes)`);
}

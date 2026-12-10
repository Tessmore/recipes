import { COOK_TIMES, MEAL_TYPES, Recipe, RecipeFile } from "./types";

// Every JSON file in /recipes is picked up automatically at build time.
const files = import.meta.glob<unknown>("../recipes/*.json", { eager: true, import: "default" });

const isStringArray = (value: unknown): value is string[] =>
    Array.isArray(value) && value.every((item) => typeof item === "string");

function validate(data: unknown): string[] {
    const errors: string[] = [];
    const recipe = (data ?? {}) as Partial<RecipeFile>;

    if (typeof recipe.title !== "string" || !recipe.title) errors.push("title is required");
    if (typeof recipe.description !== "string") errors.push("description is required");
    if (recipe.url !== undefined && typeof recipe.url !== "string") errors.push("url must be a string");
    if (!MEAL_TYPES.includes(recipe.mealType as never)) errors.push(`mealType must be one of ${MEAL_TYPES.join(", ")}`);
    if (!COOK_TIMES.includes(recipe.time as never)) errors.push(`time must be one of ${COOK_TIMES.join(", ")}`);
    if (!isStringArray(recipe.ingredients)) errors.push("ingredients must be a list of strings");
    if (!isStringArray(recipe.steps)) errors.push("steps must be a list of strings");
    if (recipe.sideIngredients !== undefined) {
        if (!Array.isArray(recipe.sideIngredients)) {
            errors.push("sideIngredients must be a list");
        } else {
            recipe.sideIngredients.forEach((side, index) => {
                if (typeof side?.title !== "string") errors.push(`sideIngredients[${index}].title is required`);
                if (!isStringArray(side?.items)) errors.push(`sideIngredients[${index}].items must be a list of strings`);
            });
        }
    }

    return errors;
}

export const recipes: Recipe[] = Object.entries(files)
    .flatMap(([path, data]) => {
        const slug = path.split("/").pop()!.replace(/\.json$/, "");
        const errors = validate(data);

        if (errors.length > 0) {
            console.error(`Skipping recipes/${slug}.json:\n- ${errors.join("\n- ")}`);
            return [];
        }

        return [{ ...(data as RecipeFile), slug }];
    })
    .sort((a, b) => a.title.localeCompare(b.title, "nl"));

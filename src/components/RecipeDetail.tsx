import { Recipe } from "../types";
import { Badges } from "./Badges";

const IngredientList = ({ items }: { items: string[] }) => (
    <ul className="flex flex-col gap-1.5">
        {items.map((item, index) => (
            <li key={index}>
                {/* Checkboxes are uncontrolled: ticking things off while cooking does not need to be saved */}
                <label className="flex cursor-pointer items-start gap-2.5 has-checked:text-stone-400 has-checked:line-through">
                    <input type="checkbox" className="mt-1.5 accent-stone-700" />
                    <span>{item}</span>
                </label>
            </li>
        ))}
    </ul>
);

export const RecipeDetail = ({ recipe }: { recipe: Recipe }) => (
    <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
            <a href="#/" className="text-sm text-stone-500 hover:text-stone-800">
                ← Alle recepten
            </a>
            <h1 className="text-3xl leading-tight font-bold">{recipe.title}</h1>
            <p className="text-lg text-stone-600">{recipe.description}</p>
            <Badges recipe={recipe} />
            {recipe.url && (
                <a
                    href={recipe.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start text-sm text-blue-600 underline hover:text-blue-800"
                >
                    Bekijk het originele recept
                </a>
            )}
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <section className="flex flex-col gap-6 self-start rounded-xl border border-stone-200 bg-white p-5">
                <div className="flex flex-col gap-3">
                    <h2 className="text-xl font-semibold">Ingrediënten</h2>
                    <IngredientList items={recipe.ingredients} />
                </div>

                {recipe.sideIngredients?.map((side) => (
                    <div key={side.title} className="flex flex-col gap-3 border-t border-stone-200 pt-5">
                        <div>
                            <h3 className="text-lg font-semibold">{side.title}</h3>
                            {side.note && <p className="text-sm text-stone-500">{side.note}</p>}
                        </div>
                        <IngredientList items={side.items} />
                    </div>
                ))}
            </section>

            <section className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Bereidingswijze</h2>
                {recipe.steps.length === 0 && (
                    <p className="text-stone-500">
                        Voor dit recept zijn geen stappen uitgeschreven
                        {recipe.url ? "; bekijk het originele recept voor de bereiding." : "."}
                    </p>
                )}
                <ol className="flex flex-col gap-4">
                    {recipe.steps.map((step, index) => (
                        <li key={index} className="flex gap-4">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-800 text-sm font-semibold text-white">
                                {index + 1}
                            </span>
                            <p className="leading-relaxed">{step}</p>
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    </article>
);

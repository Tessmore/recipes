import { useState } from "react";
import { COOK_TIME_LABELS, COOK_TIMES, CookTime, MEAL_TYPE_LABELS, MEAL_TYPES, MealType, Recipe } from "../types";
import { Badges } from "./Badges";

interface FilterProps<T extends string> {
    label: string;
    options: readonly T[];
    labels: Record<T, string>;
    value: T | null;
    onChange: (value: T | null) => void;
}

function Filter<T extends string>({ label, options, labels, value, onChange }: FilterProps<T>) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className="w-24 text-sm text-stone-500">{label}</span>
            {options.map((option) => (
                <button
                    key={option}
                    aria-pressed={value === option}
                    onClick={() => onChange(value === option ? null : option)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-sm transition-colors ${
                        value === option
                            ? "border-stone-800 bg-stone-800 text-white"
                            : "border-stone-300 bg-white text-stone-700 hover:border-stone-500"
                    }`}
                >
                    {labels[option]}
                </button>
            ))}
        </div>
    );
}

export const RecipeList = ({ recipes }: { recipes: Recipe[] }) => {
    const [search, setSearch] = useState("");
    const [mealType, setMealType] = useState<MealType | null>(null);
    const [time, setTime] = useState<CookTime | null>(null);

    const query = search.trim().toLowerCase();
    const visible = recipes.filter((recipe) => {
        if (mealType && recipe.mealType !== mealType) return false;
        if (time && recipe.time !== time) return false;
        if (!query) return true;

        const haystack = [
            recipe.title,
            recipe.description,
            ...recipe.ingredients,
            ...(recipe.sideIngredients?.items ?? []),
        ].join(" ");

        return haystack.toLowerCase().includes(query);
    });

    return (
        <>
            <div className="mb-8 flex flex-col gap-3">
                <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Zoek op titel of ingrediënt…"
                    aria-label="Zoek recepten"
                    className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2 outline-none focus:border-stone-500"
                />
                <Filter
                    label="Maaltijd"
                    options={MEAL_TYPES}
                    labels={MEAL_TYPE_LABELS}
                    value={mealType}
                    onChange={setMealType}
                />
                <Filter
                    label="Bereidingstijd"
                    options={COOK_TIMES}
                    labels={COOK_TIME_LABELS}
                    value={time}
                    onChange={setTime}
                />
            </div>

            {visible.length === 0 ? (
                <p className="py-12 text-center text-stone-500">Geen recepten gevonden.</p>
            ) : (
                <ul className="grid gap-4 sm:grid-cols-2">
                    {visible.map((recipe) => (
                        <li key={recipe.slug}>
                            <a
                                href={`#/${recipe.slug}`}
                                className="flex h-full flex-col gap-3 rounded-xl border border-stone-200 bg-white p-5 transition-shadow hover:shadow-md"
                            >
                                <h2 className="text-lg leading-snug font-semibold">{recipe.title}</h2>
                                <p className="flex-1 text-sm text-stone-600">{recipe.description}</p>
                                <Badges recipe={recipe} />
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
};

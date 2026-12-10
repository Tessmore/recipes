import { useState } from "react";
import { COOK_TIME_LABELS, COOK_TIMES, CookTime, MEAL_TYPE_LABELS, MEAL_TYPES, MealType, Recipe } from "../types";
import { search } from "../search/rank";
import { SemanticStatus, useSemanticSearch } from "../search/useSemanticSearch";
import { Badges } from "./Badges";

const SEMANTIC_KEY = "semantic-search";

const SEMANTIC_STATUS: Record<SemanticStatus, (progress: number) => string> = {
    off: () => "(eenmalige download van ±135 MB)",
    loading: (progress) => `(model laden… ${progress}%)`,
    ready: () => "(actief)",
    error: () => "(laden mislukt, er wordt gewoon gezocht)",
};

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
    const [query, setQuery] = useState("");
    const [mealType, setMealType] = useState<MealType | null>(null);
    const [time, setTime] = useState<CookTime | null>(null);

    const [semantic, setSemantic] = useState(() => localStorage.getItem(SEMANTIC_KEY) === "on");
    const { status, progress, scores } = useSemanticSearch(query, semantic);

    const toggleSemantic = (enabled: boolean) => {
        setSemantic(enabled);
        localStorage.setItem(SEMANTIC_KEY, enabled ? "on" : "off");
    };

    // Filter first, so the semantic ranking only compares recipes that can be shown
    const filtered = recipes.filter(
        (recipe) => (!mealType || recipe.mealType === mealType) && (!time || recipe.time === time),
    );
    const visible = search(filtered, query, scores);

    return (
        <>
            <div className="mb-8 flex flex-col gap-3">
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={semantic ? "Zoek op titel, ingrediënt of omschrijving…" : "Zoek op titel of ingrediënt…"}
                    aria-label="Zoek recepten"
                    className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2 outline-none focus:border-stone-500"
                />
                <label className="flex cursor-pointer flex-wrap items-center gap-2 text-sm text-stone-600">
                    <input
                        type="checkbox"
                        checked={semantic}
                        onChange={(event) => toggleSemantic(event.target.checked)}
                        className="accent-stone-700"
                    />
                    <span>Slim zoeken op betekenis</span>
                    <span className="text-stone-400" aria-live="polite">
                        {SEMANTIC_STATUS[status](progress)}
                    </span>
                </label>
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

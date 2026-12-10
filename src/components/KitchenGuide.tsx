import { ReactNode, useState } from "react";
import { BASICS, CookingTime, NUTRIENTS, OVEN_TIMES, PAN_TIMES, Tip, TIPS } from "../guide";
import { Recipe } from "../types";

type FindRecipe = (slug: string) => Recipe | undefined;

const RecipeLink = ({ recipe }: { recipe: Recipe | undefined }) =>
    recipe ? (
        <a href={`#/${recipe.slug}`} className="text-blue-600 underline hover:text-blue-800">
            {recipe.title}
        </a>
    ) : null;

const Table = ({ head, children }: { head: string[]; children: ReactNode }) => (
    <div className="overflow-x-auto">
        <table className="w-full min-w-xl text-left text-sm">
            <thead>
                <tr className="border-b border-stone-300 text-stone-500">
                    {head.map((label) => (
                        <th key={label} className="py-2 pr-4 font-medium">
                            {label}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 align-top">{children}</tbody>
        </table>
    </div>
);

const TimesTable = ({ rows, find }: { rows: CookingTime[]; find: FindRecipe }) => (
    <Table head={["Wat", "Hoe", "Temperatuur", "Tijd", "Uit recept"]}>
        {rows.map((row) => (
            <tr key={row.what}>
                <td className="py-2 pr-4 font-medium">{row.what}</td>
                <td className="py-2 pr-4">{row.how}</td>
                <td className="py-2 pr-4 whitespace-nowrap">{row.heat}</td>
                <td className="py-2 pr-4 whitespace-nowrap">{row.time}</td>
                <td className="py-2">
                    <RecipeLink recipe={find(row.slug)} />
                </td>
            </tr>
        ))}
    </Table>
);

const TipCards = ({ tips, find }: { tips: Tip[]; find: FindRecipe }) => (
    <ul className="grid gap-3 sm:grid-cols-2">
        {tips.map((tip) => (
            <li key={tip.title} className="flex flex-col gap-1 rounded-lg border border-stone-200 p-4 text-sm">
                <h3 className="font-semibold">{tip.title}</h3>
                <p className="text-stone-600">{tip.text}</p>
                <p className="text-xs">
                    <RecipeLink recipe={find(tip.slug)} />
                </p>
            </li>
        ))}
    </ul>
);

const NutrientsTable = ({ find }: { find: FindRecipe }) => (
    <div className="flex flex-col gap-3">
        <p className="text-sm text-stone-600">
            Wat je lichaam nodig heeft na de bevalling. Wat je nu eet, legt de basis voor je herstel.
        </p>
        <Table head={["Voedingsstof", "Waarom", "Hier vind je het in", "Recepten"]}>
            {NUTRIENTS.map((nutrient) => (
                <tr key={nutrient.name}>
                    <td className="py-2 pr-4 font-medium whitespace-nowrap">{nutrient.name}</td>
                    <td className="py-2 pr-4">{nutrient.why}</td>
                    <td className="py-2 pr-4">{nutrient.sources}</td>
                    <td className="py-2">
                        <ul className="flex flex-col gap-1">
                            {nutrient.slugs.map((slug) => (
                                <li key={slug}>
                                    <RecipeLink recipe={find(slug)} />
                                </li>
                            ))}
                        </ul>
                    </td>
                </tr>
            ))}
        </Table>
    </div>
);

const CARDS = [
    { id: "nutrients", title: "Voedingsstoffen", summary: "Wat heb je nodig en waar zit het in" },
    { id: "oven", title: "Uit de oven", summary: "Temperatuur en tijd per groente" },
    { id: "pan", title: "In de pan", summary: "Baktijden op het vuur" },
    { id: "basics", title: "Pasta & granen", summary: "Vaste manieren van bereiden" },
    { id: "tips", title: "Tips", summary: "Handigheidjes uit de recepten" },
] as const;

type CardId = (typeof CARDS)[number]["id"];

/** Small cards above the recipe list; clicking one opens its table or tips underneath. */
export const KitchenGuide = ({ recipes }: { recipes: Recipe[] }) => {
    const [open, setOpen] = useState<CardId | null>(null);
    const find: FindRecipe = (slug) => recipes.find((recipe) => recipe.slug === slug);

    const content: Record<CardId, ReactNode> = {
        nutrients: <NutrientsTable find={find} />,
        oven: <TimesTable rows={OVEN_TIMES} find={find} />,
        pan: <TimesTable rows={PAN_TIMES} find={find} />,
        basics: <TipCards tips={BASICS} find={find} />,
        tips: <TipCards tips={TIPS} find={find} />,
    };

    return (
        <section aria-label="Keukenhulp" className="mb-8 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {CARDS.map((card) => (
                    <button
                        key={card.id}
                        aria-expanded={open === card.id}
                        aria-controls="kitchen-guide-panel"
                        onClick={() => setOpen(open === card.id ? null : card.id)}
                        className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-3 text-left transition-colors ${
                            open === card.id
                                ? "border-stone-800 bg-stone-800 text-white"
                                : "border-stone-200 bg-white hover:border-stone-400"
                        }`}
                    >
                        <span className="font-semibold">{card.title}</span>
                        <span className={`text-xs ${open === card.id ? "text-stone-300" : "text-stone-500"}`}>
                            {card.summary}
                        </span>
                    </button>
                ))}
            </div>

            {open && (
                <div id="kitchen-guide-panel" className="rounded-xl border border-stone-200 bg-white p-5">
                    {content[open]}
                </div>
            )}
        </section>
    );
};

import { COOK_TIME_LABELS, MEAL_TYPE_LABELS, Recipe } from "../types";

export const Badges = ({ recipe }: { recipe: Recipe }) => (
    <div className="flex flex-wrap gap-2 text-xs font-medium">
        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-amber-900">{MEAL_TYPE_LABELS[recipe.mealType]}</span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-900">
            Bereidingstijd: {COOK_TIME_LABELS[recipe.time].toLowerCase()}
        </span>
        {recipe.servings && (
            <span className="rounded-full bg-stone-200 px-2.5 py-1 text-stone-700">
                {recipe.servings} {recipe.servings === 1 ? "persoon" : "personen"}
            </span>
        )}
    </div>
);

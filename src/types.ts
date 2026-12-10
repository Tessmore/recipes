export const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack"] as const;
export type MealType = (typeof MEAL_TYPES)[number];

export const COOK_TIMES = ["short", "mid", "long"] as const;
export type CookTime = (typeof COOK_TIMES)[number];

export interface SideIngredients {
    title: string;
    note?: string;
    items: string[];
}

/** The shape of a single `recipes/*.json` file. */
export interface RecipeFile {
    title: string;
    description: string;
    url?: string;
    mealType: MealType;
    time: CookTime;
    servings?: number;
    ingredients: string[];
    /** Extra components of the dish, such as a sauce or a side dish, each with its own ingredients. */
    sideIngredients?: SideIngredients[];
    steps: string[];
}

/** A recipe as used by the app; the slug is the JSON file name without extension. */
export interface Recipe extends RecipeFile {
    slug: string;
}

export const MEAL_TYPE_LABELS: Record<MealType, string> = {
    breakfast: "Ontbijt",
    lunch: "Lunch",
    dinner: "Diner",
    snack: "Snack",
};

export const COOK_TIME_LABELS: Record<CookTime, string> = {
    short: "Kort",
    mid: "Gemiddeld",
    long: "Lang",
};

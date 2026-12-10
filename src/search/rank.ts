import { Recipe } from "../types";
import type { Scores } from "./useSemanticSearch";

// The model gives every text a fairly high similarity (roughly 0.75 - 0.90), so an absolute cut-off
// does not work. Instead, keep the recipes that score close to the best match.
const MAX_DISTANCE_FROM_BEST = 0.03;
const MAX_SEMANTIC_RESULTS = 12;
const KEYWORD_BONUS = 0.1;

const keywordMatch = (recipe: Recipe, query: string) =>
    [
        recipe.title,
        recipe.description,
        ...recipe.ingredients,
        ...(recipe.sideIngredients ?? []).flatMap((side) => [side.title, ...side.items]),
    ]
        .join(" ")
        .toLowerCase()
        .includes(query);

/**
 * Recipes matching the query. Literal matches are always included; with semantic scores the
 * recipes closest in meaning are added and everything is sorted by relevance.
 */
export function search(recipes: Recipe[], query: string, scores: Scores | null): Recipe[] {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return recipes;

    const literal = new Set(recipes.filter((recipe) => keywordMatch(recipe, normalized)));
    if (!scores) return [...literal];

    const score = (recipe: Recipe) => scores.get(recipe.slug) ?? 0;
    const best = Math.max(...recipes.map(score));
    const semantic = recipes
        .filter((recipe) => score(recipe) >= best - MAX_DISTANCE_FROM_BEST)
        .sort((a, b) => score(b) - score(a))
        .slice(0, MAX_SEMANTIC_RESULTS);

    const relevance = (recipe: Recipe) => score(recipe) + (literal.has(recipe) ? KEYWORD_BONUS : 0);

    return [...new Set([...literal, ...semantic])].sort((a, b) => relevance(b) - relevance(a));
}

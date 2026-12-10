# Recipes

A small recipe site, hosted on GitHub Pages. Every recipe is one JSON file in [`recipes/`](recipes).

## Adding a recipe

Add a file such as `recipes/my-recipe.json`. The file name becomes the URL (`#/my-recipe`).

```json
{
    "title": "Title of the dish",
    "description": "One or two sentences.",
    "url": "https://example.com/original-recipe",
    "mealType": "dinner",
    "time": "mid",
    "servings": 2,
    "ingredients": ["150 g parelcouscous"],
    "sideIngredients": [
        {
            "title": "Pesto",
            "note": "Optional remark",
            "items": ["40 g parmezaanse kaas"]
        }
    ],
    "steps": ["First step", "Second step"]
}
```

| Field             | Required | Values                                    |
| ----------------- | -------- | ----------------------------------------- |
| `title`           | yes      | text                                      |
| `description`     | yes      | text                                      |
| `url`             | no       | link to the original recipe               |
| `mealType`        | yes      | `breakfast`, `lunch`, `dinner` or `snack` |
| `time`            | yes      | `short`, `mid` or `long`                  |
| `servings`        | no       | number of people                          |
| `ingredients`     | yes      | list of text                              |
| `sideIngredients` | no       | list of `title`, optional `note`, `items` |
| `steps`           | yes      | list of text                              |

All recipes are vegetarian; fish is allowed.

## Kitchen guide

The cards above the recipe list (nutrients, oven and pan times, pasta & grains, tips) come from `src/guide.ts`.
They are collected by hand from the recipes, so add a row there when a new recipe teaches something new. Each row
links to its recipe through the `slug`.

## Search

The search box matches literal text in the title, description and ingredients. With "Slim zoeken op betekenis"
switched on it also searches on meaning:

- `npm run embed` (runs automatically before `dev` and `build`) turns every recipe into a vector and stores them in
  `src/generated/embeddings.json`. Only new or changed recipes are processed. Commit this file.
- In the browser the same model ([multilingual-e5-small](https://huggingface.co/Xenova/multilingual-e5-small)) turns
  the search text into a vector, inside a web worker. This needs a one-time download of about 135 MB, which is why it
  is opt-in. Nothing you type leaves the browser.

The model is configured in `src/search/config.json`; changing it regenerates all vectors.

## Available commands

Node is managed with [mise](https://mise.jdx.dev): run `mise install` once to get the version from `mise.toml`.

- `npm install`: install dependencies
- `npm run dev`: run in development mode
- `npm run build`: create production build
- `npm run format`: run Prettier formatting
- `npm run deploy`: build and deploy using GitHub Pages

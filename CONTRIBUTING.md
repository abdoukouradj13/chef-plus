# Contributing to Chef+

Thank you for helping improve Chef+!

## How to contribute

1. Fork this repo and create a branch: `git checkout -b ma-recette` or `fix/...`
2. Make your change — one recipe, one translation or one fix per pull request when possible
3. Check that `data/recipes.json` stays valid JSON
4. Open a pull request and describe what you changed and why

## Adding a recipe

Add an entry to `data/recipes.json` with:

- `id` — unique, keep the existing numbering style
- `title` — French title, `titleAr` — Arabic title when you can
- `category` — one of the existing 14 categories
- `ingredients` — name + measure for each, `ingredientsAr` when you can
- `steps` — numbered steps in French, `stepsAr` when you can
- `baseServings` and `nutritionPerPortion` when known
- `wilaya` — for Algerian recipes, the wilaya name

Rules: no pork, real dishes only, real quantities and steps. Do not invent a recipe you have not verified.

## Translating

Arabic translations are verified line by line. If you translate a recipe, translate the title, ingredients and steps together, and say so in your pull request.

## Reporting a bug

Open an issue with: what you did, what you expected, what happened, and your browser / phone if relevant.

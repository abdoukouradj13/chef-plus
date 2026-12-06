# Chef+ 🍳

**Free, trilingual cooking app — French, English and Arabic.**

Chef+ helps home cooks find, cook and save recipes in their own language and food culture, with a dedicated focus on Algerian cuisine.

> 🇫🇷 Français • 🇬🇧 English • 🇩🇿 العربية — with RTL support for Arabic.

## What is in this repo?

- **453 verified recipes** in `data/recipes.json` (also available as CSV in `data/recipes.csv` and Markdown in `docs/recipes.md`)
- **14 categories**: accompaniments, desserts, salads, soups, main dishes, couscous, breads, juices, vegetarian, fish, meat, cakes, fruit salads and more
- **54 Algerian recipes from 33 wilayas**, selectable by wilaya
- **No pork** — all recipes are halal
- **Objective-based categories**: diabetes-friendly, athletes, weight loss, weight gain
- **Estimated nutrition per portion**: kcal, protein, carbs, fat, fiber, sugar, sodium
- **A working static web app** (`index.html` + `app.js` + `styles.css`) — search, filter by category, open a recipe, switch French / Arabic, save favourites locally. No build step, no server needed.

## Who is it for?

Home cooks in Algeria, the Maghreb and the diaspora who need accessible recipes in French and Arabic, with local dishes by region — not just translated Western recipes.

There are very few high-quality cooking apps designed for North African users in French and Arabic, with halal recipes, regional Algerian dishes and practical features for everyday cooks. Chef+ fills that gap.

## Try it locally

No installation needed:

```bash
# from this folder, serve the static files
python3 -m http.server 8000
# then open http://localhost:8000
```

Or simply open `index.html` in a browser. The app loads `data/recipes.json` (serving over HTTP is recommended so `fetch` works).

## Project structure

```
chef-plus/
├── index.html          # Web app entry point
├── styles.css          # Orange Chef+ theme, light / dark aware
├── app.js              # Search, filters, recipe detail, favourites, FR/AR
├── data/
│   ├── recipes.json    # 453 recipes — the full catalogue (source of truth)
│   └── recipes.csv     # Same catalogue as a spreadsheet
├── docs/
│   └── recipes.md      # Catalogue in readable Markdown
├── CONTRIBUTING.md
└── LICENSE             # MIT
```

### Recipe data format

Each recipe in `data/recipes.json` has:

```json
{
  "id": "53529",
  "title": "Almojábanas, petits pains au fromage colombiens",
  "titleOriginal": "Almojábanas (Colombian Cheese Bread)",
  "titleAr": "ألموخباناس، خبز الجبن الكولومبي الصغير",
  "category": "Accompagnements",
  "country": null,
  "area": null,
  "wilaya": null,
  "goals": ["sportif", "prise-de-poids"],
  "baseServings": 4,
  "nutritionPerPortion": { "kcal": 803, "protein": 33.9, "carbs": 84, "fat": 36, "fiber": 4.7, "sugar": 5.2, "sodium": 650 },
  "ingredients": [{ "name": "Farine de maïs", "measure": "1 1/4 tasse" }],
  "ingredientsAr": [{ "name": "دقيق الذرة", "measure": "1 1/4 كوب" }],
  "steps": ["Préchauffez le four à 400 °F.", "..."],
  "stepsAr": ["سخّنوا الفرن مسبقاً إلى 400 درجة فهرنهايت.", "..."],
  "imageKey": "recettes/53529.jpg",
  "youtube": null
}
```

## Roadmap

- [ ] Complete the Arabic translation of every recipe, verified line by line
- [ ] User accounts and syncing favourites across devices
- [ ] Payment options for a premium version
- [ ] Voice assistant and microphone search (French / Arabic)
- [ ] More Algerian recipes, covering all 58 wilayas
- [ ] Step-by-step cooking mode with timers

## Contributing

Contributions are welcome — especially new Algerian recipes, Arabic translations and bug fixes. See [CONTRIBUTING.md](CONTRIBUTING.md).

Please do not add pork recipes, and keep recipe data verifiable: a real dish, real quantities, real steps.

## License

MIT — see [LICENSE](LICENSE). You are free to use, copy and adapt the code and data, with attribution.

## Author

Maintained by **Abdessamed Kouradj** — solo maintainer: code, recipe catalogue, translations and design.

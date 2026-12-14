# EcoLoop: Kichik amallar. Cheksiz taʼsir.

Interactive startup presentation website for **EcoLoop**, an environmental technology idea that connects people, recycling businesses and communities through waste scanning, recycling guidance and EcoPoints rewards.

Language: Uzbek. Author: **Sayfiddinova Umidabonu**.

> **Prototype notice:** the waste "AI detection" is a front-end **demo simulation**. No real AI model is connected. Statistics, leaderboard users, challenges and collection points are illustrative sample data.

## Features

- Cinematic intro with particles and animated transition
- Sections: Problem, Solution, How it works, Live demo, Impact dashboard, Community, Business model, Roadmap, Call to action
- Interactive demo: image upload or sample category, recycling instructions, EcoPoints simulation (updates dashboard and leaderboard)
- **Presentation Mode** (6 scenes): button "▶ Taqdimot" in the menu or "Taqdimotni boshlash" on the intro
  - `←` / `→` (or PageUp/PageDown): previous / next scene
  - `Esc`: exit; ⛶ button: fullscreen
- Responsive layout, mobile menu, light/dark color scheme support, reduced-motion support

## Project structure

```
ecoloop-website/
├── index.html
├── css/style.css
├── js/main.js
├── assets/
│   ├── favicon.svg
│   └── images/            (7 optimized JPG images)
├── .github/workflows/pages.yml
├── .nojekyll
├── .gitignore
├── package.json
└── README.md
```

No build step and no dependencies. Only Google Fonts are loaded from the internet (the site still works offline with fallback fonts).

## Run locally

Option 1: open `index.html` directly in a browser (double-click).

Option 2 (recommended), start a local server from the project folder:

```bash
# Python
python3 -m http.server 3000
# or Node.js
npm start
```

Then open <http://localhost:3000>.

## Deploy to GitHub Pages

1. Create a new repository on GitHub (for example `ecoloop-website`).
2. Upload the project files, or from the project folder run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: EcoLoop website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/ecoloop-website.git
   git push -u origin main
   ```
3. On GitHub open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The included workflow (`.github/workflows/pages.yml`) deploys on every push to `main`.
5. After the workflow finishes (see the **Actions** tab) the site is available at
   `https://<your-username>.github.io/ecoloop-website/`.

Alternative without Actions: **Settings → Pages → Deploy from a branch → `main` / `(root)`**. All paths are relative, so the site works under a repository sub-path.

## Connecting a real AI model (next step)

The demo logic is in `js/main.js` (function `run`). To make it real:

1. Create a small backend endpoint that receives the image and calls a vision/classification model (for example the Claude API with image input).
2. Keep the API key **only on the server**, never in front-end code.
3. Replace the simulated result in `run()` with a `fetch()` call to that endpoint and render the returned category.
4. Add a real database of collection points and verified-drop-off logic for EcoPoints.

## Replacing placeholders

Contact details and social links in the footer are placeholders. Edit them in `index.html`.

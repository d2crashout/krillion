# Krillion — Daily Deep Dive

Krillion is a self-contained daily answer-finding game. Each day, solve one prompt by finding seven accepted answers ranked from rarest to most familiar.

## Run locally

Open `index.html` directly, or serve this directory with any static web server. There is no package manager, build step, API, or backend.

## Deploy with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main`. The included workflow publishes the static site automatically.
4. Your site will appear at `https://d2crashout.github.io/krillion/` after the workflow completes.

## Customize

Edit the `puzzles` array near the top of `game.js`. Each puzzle has a prompt and seven answers. Add accepted alternate spellings in each answer's `aliases` array. The daily puzzle rotates through the array by date.

Progress and stats are stored in browser local storage. Clearing browser storage resets them.

## Tech

Plain HTML, CSS, and JavaScript. No external runtime dependencies (Google Fonts are optional; system fallbacks are included).

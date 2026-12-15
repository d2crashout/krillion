# Krillion — Independent Daily Dive

A GitHub Pages-friendly, browser-only rare-answer trivia game inspired by the broad gameplay idea of daily ocean-diving trivia. It is an independent fan-made project, not affiliated with krillion.io.

## Play
Open the deployed GitHub Pages URL or open `index.html` locally. No build step, server, database, API key, or account is required.

## Gameplay
- Seven open-ended prompts per dive
- 25 seconds per prompt
- One answer per prompt, with pass and timeout
- Six sample rarity tiers: Plankton (10), Too Clever (15), Schooler (30), Rare (60), Deep Cut (85), One in a Krillion (100)
- Each point adds 10 metres to your depth
- Results, shareable score line, practice mode, and local logbook

## Important limitations
This Pages edition uses a small, hand-authored sample answer bank and fixed sample tiers. It does not connect to the original game's live answer judging, crowd rarity data, account system, multiplayer, archive, or official prompt bank. A correct answer absent from the sample bank may not be accepted. Daily sets rotate from the included sample pack.

All interface code and CSS scenery in this repository are independently written. The game does not use the original site's code, pixel art, fonts, or prompt bank.

## Deploy
The included GitHub Actions workflow publishes the repository root to GitHub Pages on pushes to `main`. In repository Settings → Pages, choose **GitHub Actions** as the source.

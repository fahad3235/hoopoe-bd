# Hoopoe BD — হুদহুদ / মোহনচূড়া Field Guide

Offline, bilingual (EN/বাংলা) field guide to the common hoopoe (*Upupa epops*) in Bangladesh — the cinnamon bird with the fan crest, resident here, whose first confirmed nest was documented at Satchari National Park in 2016.

**Live:** https://fahad3235.github.io/hoopoe-bd/ · Factory run #672 · 2026-12-18

## Problem

The hoopoe is unmistakable once known, yet often confused with kingfishers, woodpeckers, bee-eaters and mynas — and its Bangladesh breeding story (unconfirmed for decades, first nest only in 2016) is little known. This app puts sourced facts, look-alike comparisons and a personal sighting log in one offline page, in English and বাংলা.

## Features

- **Guide** — 7 source-labelled facts (IUCN Red List assessment 2020; Hasan, Ahmed & Al-Razi, *Journal of Threatened Taxa* 2019), including the 6 May 2016 Satchari nest, diet, cavity nesting and the global Least-Concern-but-decreasing status.
- **Compare** — hoopoe vs 5 look-alikes (woodpeckers, kingfishers, bee-eaters, common myna, doyel) with the one trait that separates each.
- **Places & threats** — 10 searchable/filterable cards: Satchari, lawns, orchards, walls/nest boxes, cavity loss, insect decline, hunting, and 3 actions.
- **ID helper** — 6 clue cards; pick the bird each clue describes, instant feedback.
- **Size check** — enter an estimated length; get a plain-language size class (typical hoopoe 25–32 cm, labelled typical).
- **Sighting log** — date/place/kind/count with validation (place required, no future dates, count 1–50), stored only in your browser.
- **Quiz & data** — 8 bilingual questions with best score; validated JSON export/import; typed-`DELETE` erase.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, 390px mobile layout, zero network requests.

## Stack

Vanilla HTML/CSS/JS. No build step, no dependencies, no tracking. `js/core.js` holds data + pure logic (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/hoopoe-bd.git
cd hoopoe-bd
# open index.html directly, or:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 30 unit checks
node tests/smoke.mjs      # 28 headless-Chrome smoke checks @1280px + @390px (needs a local Chromium headless shell)
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Environment

No environment variables, no secrets, no API keys.

## Deployment

Static site — GitHub Pages from `main` / root. Any static host works.

## Limitations

- Facts are a sourced snapshot checked 2026-12-18, not a live survey; Bangladesh distribution detail beyond the cited sources is intentionally not invented.
- Typical size ranges are labelled typical and vary by subspecies/individual.
- The sighting log is local-only (browser `localStorage`); export JSON to back it up.
- No photos or audio — identification is by described traits and clues.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). MIT-style reuse welcome; facts remain credited to their sources above.

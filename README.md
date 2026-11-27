# Angka Indonesia — Indonesia in Numbers

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/adhiejoey/makefun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/adhiejoey/makefun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for **Indonesia** — original, working, and fully
offline. Every figure is real, sourced and dated: population, GDP, inflation,
unemployment, poverty, life expectancy, literacy, provinces and more, drawn
from the World Bank, BPS (Statistics Indonesia), the CIA World Factbook, the
UN and UNDP, and checked on 27 November 2026.

## What it is

- **Overview** — headline figures at a glance (285.7 million people, $1.45
  trillion GDP, 5.11% growth in 2025) plus a population trend chart.
- **Population** — population by year 2015–2025 with a year-range selector and
  bar/line toggle, age-structure donut, and island distribution.
- **Economy** — GDP total / per capita / growth chart with a metric selector
  and bar/line toggle, GDP-by-sector donut, employment shares, and
  inflation / unemployment / poverty trends.
- **Health & Education** — life expectancy, mortality, literacy, enrolment
  (primary 100.0%, secondary 98.8%, tertiary 44.9%) and society indicators.
- **Regions** — the 20 largest provinces (2020 census) with an island filter,
  live search, and sorting; Jakarta's urban area, nearly 42 million people.
- **Sources** — every source named, with a method note explaining how to read
  each figure (including where two publishers disagree, e.g. poverty lines).

Every page is reached by a link in the top navigation; every control does
what it says — nothing is empty, broken or a placeholder.

## How it works

The site is plain static files under `app/` — no build step, no network
requests, no tracking, no cookies. Charts are drawn in code on `<canvas>`
(`app/charts.js`); the data is baked into `app/data.js` with its source and
year on every figure. It works on desktop and on a phone (responsive layout,
390 px wide and up).

```
app/
  index.html   — page shell, navigation, footer
  style.css    — original green / terracotta / gold design, system fonts only
  data.js      — all figures, each with source and year
  charts.js    — canvas bar, line, donut and share-bar charts (no library)
  main.js      — hash router, pages, and every working control
```

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's vendored
`vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

`1-overview.png` (cover), `2-economy.png`, `3-regions.png`,
`4-population-phone.png` — real renders of the site in headless Chromium.

## License

MIT — see [LICENSE](LICENSE).

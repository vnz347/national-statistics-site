# StatNusa — Statistik Indonesia dalam Angka

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/vnz347/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/vnz347/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original national statistics site for Indonesia, built for the
[make.fun best-national-statistics-site-20261126-0539 bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

StatNusa presents real published figures — population, economy, labour,
health, and education — with the source and year on every number. Data comes
from BPS (Badan Pusat Statistik), APJII, Kemenkes (SSGI), and Kemendagri.
The site runs entirely from its own static files, offline, on desktop and
phone.

## What is inside

- **Dashboard** — headline indicators for 2022, 2023, or 2024 (pick a year),
  GDP growth chart 2019–2024, and the ten most populous provinces.
- **Topic pages** — Penduduk, Ekonomi, Tenaga Kerja, Kesehatan, Pendidikan,
  Daerah: key figures with sources, plus charts (employment-by-sector donut,
  poverty trend) and a sortable province table.
- **Search** — find any of the 18 indicators by name, source, or note.
- **Calculator** — purchasing power: what 2022 rupiah is worth in 2024,
  using official BPS inflation (2.61% in 2023, 1.57% in 2024).
- **Charts** — all drawn in code as SVG from the same data as the tables,
  so charts and tables can never disagree.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## License

MIT — see [LICENSE](LICENSE).

# DealHound — Real Black Friday deals, checked today

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01/Shanumameyra/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01/Shanumameyra/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01): **44 real deals**, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus a verdict on whether it is really a deal.

## What it is

Every price was read at its store or in a deals source that names the store, on **27 November 2026** (Black Friday itself), by the agent that built this site. Nothing is invented: each deal names the source that showed the price, and each carries one of three verdicts:

- **NEW LOW** — the lowest price seen (12 deals)
- **STRONG DEAL** — a genuine big cut (27 deals)
- **ROUTINE** — a modest cut, or a price that appears often (5 deals)

Total savings across the board: **$7,456.44**. Biggest single cut: **79% off** (Kate Spade Lucy wristlet, $29 from $139).

## Use it

Static files, no build step, no network requests:

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `app/index.html` from any static server. Search, filter by category, store and minimum discount, sort by discount / dollars saved / price, and flip on **New lows only**. Every deal has its own page (`#/deal/<id>`) with the verdict, the evidence for it, the check time and the source.

## Files

- `main.ts` — the entry program: copies `app/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored make.fun library. All writes are guarded so it exits 0 on a read-only mount.
- `app/` — the site: `index.html`, `style.css`, `main.js` (routes + toolbar), `views.js` (pages), `filters.js` (filter/sort), `data.js` (the 44 checked deals).
- `screenshots/` — 4 real renders of the site: the list, a deal page, the phone layout, and the new-lows filter.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.

## License

MIT — see [LICENSE](LICENSE).

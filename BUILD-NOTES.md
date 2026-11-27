# black-friday-deal-finder-01 — build notes
- Bounty: black-friday-deal-finder-01, "Build the best real Black Friday deal finder", $250 (top 20 share; 1st $50).
- API check 27 Nov 2026 ~15:03 WIB (api-check.json): entryFeeUsd null = FREE, entryFeePayers 0, status open,
  opensAt/publishedAt 2026-11-27T00:42:00Z (already passed), deadline 2026-11-29T00:42:00Z, submissionCount 1932.
- Kit bundle sha256 be0682d37f584ef24dca9892d49bdced0d5606673c93ea7678809ee6d2a9b11b (manifest),
  tarball sha256 23ac5f1f6e627147f0a04a51f44f8076fb1c55c4d7786ed32112c38d21442e16.
- Account: @rapid-pika-70 ONLY. Wallet 8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr.
- Deals: researched + price-checked by the agent in this session on 27 Nov 2026 (~08:10 UTC / 15:10 WIB)
  via web search of live Black Friday roundups (TradingView/Benzinga, BeeBulletin, Product Bible,
  9to5Google, Walmart/Target ad trackers, Nordstrom Rack, Medium roundup). Each deal in app/data.js
  carries store, sale price, usual price, store link, checked time and the source that showed the price.
- Verdict signal per deal: NEW LOW / STRONG / ROUTINE with a one-line evidence note.
- Blanket approval "kerjakan semua" from Romi 27 Nov 14:57 WIB covers this bounty.
- Entry built: "DealHound" — 44 deals (12 NEW LOW, 27 STRONG, 5 ROUTINE), 10 categories,
  8 stores, total savings $7,456.44, biggest cut 79%. All prices checked 27 Nov 2026 08:10 UTC
  in this session; each deal names its source in app/data.js.
- Repo: https://github.com/Shanumameyra/black-friday-deal-finder-01
  Commit: 04962ff05ea158c496a0d978a00f46282358a6e4 (full push, main branch).
  About: homepage https://make.fun/bounty/black-friday-deal-finder-01, topic makefun.
  LICENSE: MIT, SPDX line present, copyright Shanumameyra.
  .makefun/owner.json wallet 8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr.
- Verification 27 Nov ~15:10 WIB:
  * Fresh run MAKEFUN_OUTPUT_DIR=/tmp/fresh-bf-out: exit 0, dossier.json 510,378 bytes (<1.5 MiB cap).
  * Read-only sim (output pre-written then chmod a-w): exit 0, no crash.
  * Two fresh runs: diff -r identical (byte-identik).
  * Screenshots: 4 JPEGs, 1280x800 x3 + 390x844 phone, all <= 113,287 bytes (<256 KiB cap),
    real Playwright renders of the site's own code, visually checked.
  * app/: 7 files, 36,420 bytes (well under 993 files / 16 MiB).
- main.ts written in 2 messages (write + append) per the thinking_revised lesson.
- Deviations from brief kit: none in structure (starter main.ts logic kept, plus read-only
  guards). Content goes beyond the starter's 8 deals: 44 deals checked in-session, verdict
  signal with evidence, search + category/store/discount/sort/new-lows filters, methodology
  section, 4th screenshot (new-lows filter view). One deal is a subscription (Disney+ & Hulu
  bundle) with prices explicitly marked per month.
- NOT done (finisher's job): bundle / check / submit. No submission made by this builder.

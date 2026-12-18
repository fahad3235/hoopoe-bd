# Test results — hoopoe-bd (factory run #672, 2026-12-18)

- Unit: `node tests/run-tests.js` → **30/30 passed** (7 bilingual sourced facts, Satchari 6 May 2016 fact, IUCN LC/decreasing, 6 birds/1 target, 10 topics, EN+BN search, kind filter, 6 clues, 8-question quiz perfect/zero, size classes, log validation incl. future-date and count range, Bengali digits).
- Smoke: `node tests/smoke.mjs` (headless Chrome, raw CDP, file://) → **28/28 passed** at 1280px and 390px: title, 7 tabs, 7 fact cards, no horizontal overflow, compare=6 with *Upupa epops*, 10 topics, search "satchari"=1, size check, empty log rejected, log add, 24 quiz radio options, বাংলা toggle, 0 page errors, 0 network requests.
- No repair cycles needed.

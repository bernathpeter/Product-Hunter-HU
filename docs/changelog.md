# Changelog

## v1.2.0 – Több kutatási mód + Tier 3 cap (2026-02-25)

### Új funkciók
- `/discover` skill: Chrome-alapú piaci rés felfedezés (fordított megközelítés — Temu böngészés + HU gap check)
- `discoveryMethod` mező a `candidates.jsonl`-ben és a `products` DB táblában (`discovery_method` oszlop)
- Tier 3 cap: LLM becslésű adatok automatikusan alacsonyabb huGap pontot kapnak a pontozásban

### Javítások
- `pipeline-import.js`: `notes` mező felhasználása a confidence meghatározásához
- `full_gap` + LLM estimated → max 50 pont (korábban 95)
- `partial_gap` + LLM estimated → max 40 pont (korábban 65)
- huGap reasoning tartalmazza a `[Tier 3 cap aktív]` jelölést ha releváns

### Architektúra
- Pipeline elejére két alternatív belépési pont: `/ideas` (LLM, Tier 3) és `/discover` (Chrome, Tier 1)
- Minden felfedezési mód ugyanabba a `candidates.jsonl`-be ír, `discoveryMethod` mezővel jelölve a forrást
- Jövőben bővíthető: `amazon-trends`, `tiktok-viral`, `google-trends-gap`, stb.

### Tanulságok
- 5 termék validálása bizonyította: LLM becslés átlagosan ~500%-kal alulbecsli a versenyt
- A `full_gap` besorolás LLM becsléssel katasztrofálisan hamis lehet (pl. c-072: 1 vs 15+ webshop)

## v1.1.0 – 2026-02-24
- Pipeline rendszer: 7 fázisos skill-alapú termékkeresési pipeline
- `.claude/rules/` – 3 szabályfájl (output contract, STOP-lista, source policy)
- `.claude/skills/` – 7 skill (ideas, trends, keywords, market-scan, score, validate, report)
- `src/pipeline/pipeline-import.js` – bridge script (CSV/JSONL → DB → scoring)
- `evidence/` és `reports/` mappa pipeline artefaktoknak
- `npm run pipeline` és `npm run pipeline-import` scriptek
- CLAUDE.md frissítve a pipeline dokumentációval

## v1.0.0 – 2026-02-21
- Projekt struktúra felépítése
- Scoring Engine implementálása
- Demo adatok (8-10 termék)
- Dashboard megépítése (sötét téma, magyar nyelv)

# Changelog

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

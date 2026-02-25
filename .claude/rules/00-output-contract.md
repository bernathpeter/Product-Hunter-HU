# Pipeline Bemenet/Kimenet Szerződés

## Fázisok és artefaktok

| # | Skill | Olvas | Ír |
|---|-------|-------|----|
| 1a | `/ideas` | – (tudás-alapú) | `data/candidates.jsonl`, `reports/ideas.md` |
| 1b | `/discover` | – (Chrome böngészés) | `data/candidates.jsonl` (append), `data/market_scan.csv` (append), `evidence/screenshots/`, `reports/discover.md` |
| 2 | `/trends` | `data/candidates.jsonl` | `data/trends.csv`, `evidence/trends_exports/*.csv`, `reports/trends.md` |
| 3 | `/keywords` | `data/trends.csv` | `data/keywords.csv`, `reports/keywords.md` |
| 4 | `/market-scan` | `data/keywords.csv` | `data/market_scan.csv`, `evidence/screenshots/*.png`, `reports/market_scan.md` |
| 5 | `/score` | mind a 4 data fájl | SQLite DB update, `data/scorecard.csv`, `reports/shortlist.md` |
| 6 | `/validate` | `reports/shortlist.md`, `data/scorecard.csv` | `reports/validation_plan.md` |
| 7 | `/report` | `reports/shortlist.md`, `reports/validation_plan.md` | `reports/decision_memo.md` |

## Nevezési konvenciók

- **Fájlnevek**: kebab-case (kötőjeles), kisbetűs — pl. `market_scan.csv`, `decision_memo.md`
- **Screenshot elnevezés**: `{ÉÉÉÉ-HH-NN}_{terméknév-kebab}_{platform}.png`
  - Példa: `2026-02-24_magneses-lebego-virazcserep_emag.png`
- **Trends export**: `{ÉÉÉÉ-HH-NN}_{keyword-kebab}_trends.csv`
- **candidate_id formátum**: `c-001`, `c-002`, ... (sorszámozott, 3 jegyű, zero-padded)

## Artefakt szabályok

- Egy skill CSAK a saját kimeneti fájljait írja — más skill fájljait NEM módosítja
- Ha egy bemeneti fájl nem létezik, a skill hibaüzenettel leáll (nem hoz létre üres fájlt)
- Minden `reports/*.md` fájl tartalmaz fejlécet: dátum, fázis neve, bemeneti fájlok listája
- A `data/` könyvtár CSV fájljai UTF-8 BOM nélkül, vesszővel elválasztva
- JSONL: soronként 1 JSON objektum, UTF-8

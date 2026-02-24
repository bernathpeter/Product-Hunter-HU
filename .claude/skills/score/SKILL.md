---
name: score
description: "Pontozás bridge – pipeline adatok importálása és ScoringEngine futtatás"
---

# /score – Pontozás (bridge skill)

## Cél
A 4 pipeline fázis adatainak összefűzése, importálása az SQLite adatbázisba, pontozás a meglévő `ScoringEngine`-nel, majd dashboard frissítés.

## Bemenet
- `data/candidates.jsonl` — termékjelöltek
- `data/trends.csv` — trend adatok
- `data/keywords.csv` — keyword volumen
- `data/market_scan.csv` — piaci scan

## Kimenet
- SQLite DB update (`runs`, `products`, `scores` táblák)
- `data/scorecard.csv` — összesített pontszámok CSV
- `reports/shortlist.md` — TOP termékek listája (GO + MAYBE)
- Frissített `output/dashboard.html`

## scorecard.csv oszlopok
```
candidate_id,product_db_id,name,total_score,rating,margin,huGap,trendGlobal,huSocialSaturation,temuAvailability,viralPotential,sourcing,returnRisk,legal
```

## Workflow

1. **Futtatás**: `node src/pipeline/pipeline-import.js`
   - A script beolvassa a 4 adatfájlt
   - `candidate_id` alapján join-olja az adatokat
   - Új `run` rekordot hoz létre (`source: 'pipeline-v2'`)
   - `ScoringEngine.scoreProduct()` hívás minden termékre, közös DB kapcsolattal
   - Exportálja a `data/scorecard.csv`-t
   - Kiírja a `reports/shortlist.md`-t

2. **Dashboard frissítés**: `npm run dashboard`
   - A `generate-dashboard.js` újra lefut az új DB adatokkal

3. **Ellenőrzés**: Nyisd meg a dashboardot (`npm run open`) és ellenőrizd

## Fontos szabályok

- A `pipeline-import.js` KÖZÖS DB kapcsolatot ad a ScoringEngine-nek (SQLITE_BUSY elkerülése!)
- Ha bármelyik bemeneti fájl hiányzik, a script hibaüzenettel leáll
- A pontszámokat a pipeline adatokból kell levezetni (nem kézzel megadni)
- A `shortlist.md` riport tartalmazza: GO termékek, MAYBE termékek, SKIP szám, kategória eloszlás

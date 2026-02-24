---
name: trends
description: "Google Trends ellenőrzés – trend adatok gyűjtése a jelöltekhez"
---

# /trends – Google Trends ellenőrzés

## Cél
A `candidates.jsonl` jelöltjeihez Google Trends adatok gyűjtése Chrome böngészőn keresztül.

## Bemenet
- `data/candidates.jsonl` — terméklista (csak `stopReason: null` jelöltek)

## Kimenet
- `data/trends.csv` — trend adatok CSV
- `evidence/trends_exports/*.csv` — eredeti Google Trends CSV exportok
- `reports/trends.md` — összefoglaló riport

## trends.csv oszlopok
```
candidate_id,name,keyword_hu,keyword_en,trend_score_12m,trend_direction,seasonal,peak_month,interest_geo_hu,evidence_file,notes
```

- `trend_score_12m`: 0-100, Google Trends relatív érték (12 hónapos átlag)
- `trend_direction`: `rising`, `stable`, `declining`
- `seasonal`: `true` / `false`
- `peak_month`: 1-12 (ha szezonális)
- `interest_geo_hu`: 0-100, magyar régió érdeklődés
- `evidence_file`: a trends_exports CSV fájlnév

## Workflow

1. **Beolvasás**: `data/candidates.jsonl` betöltése, szűrés `stopReason: null`-ra
2. **Keyword meghatározás**: Minden jelölthöz magyar és angol keresőszó
3. **Chrome böngésző**: Navigálj a Google Trends oldalra (`trends.google.com`)
4. **Keresés és export**: Minden keyword-re:
   - Keresés a magyar régióra (`HU`), 12 hónapos időszak
   - Screenshot a trend görbéről
   - CSV export letöltése → `evidence/trends_exports/`
   - Adatok kiolvasása és CSV sorba írása
5. **Trend irány meghatározás**:
   - `rising`: utolsó 3 hónap > előző 3 hónap átlaga (>15%)
   - `declining`: utolsó 3 hónap < előző 3 hónap átlaga (>15%)
   - `stable`: egyébként
6. **CSV mentés**: `data/trends.csv`
7. **Riport**: `reports/trends.md` összefoglaló

## Fontos szabályok

- Chrome böngészőt használ (mcp__claude-in-chrome__ tools)
- Scraping TILOS – csak a Google Trends UI-t navigálja kézzel
- Minden CSV exportot megőrzi evidence-ként
- Ha egy keyword-re nincs elég adat: `trend_score_12m: 0`, `notes: "insufficient data"`
- Maximum 30 jelöltet dolgoz fel egyszerre (böngésző terhelés miatt)

---
name: market-scan
description: "Magyar piaci scan – versenytárs és gap elemzés Chrome böngészővel"
---

# /market-scan – Magyar piaci scan

## Cél
Magyar piaci versenytárs- és gap-elemzés a jelöltekhez, Chrome böngészőben.

## Bemenet
- `data/keywords.csv` — keyword adatokkal rendelkező jelöltek

## Kimenet
- `data/market_scan.csv` — piaci scan adatok
- `evidence/screenshots/*.png` — árbizonyítékok
- `reports/market_scan.md` — összefoglaló riport

## market_scan.csv oszlopok
```
candidate_id,name,emag_price_huf,alza_price_huf,temu_price_huf,hu_webshop_count,hu_ad_count,gap_assessment,evidence_screenshot,notes
```

- `emag_price_huf`: eMAG.hu ár Ft-ban (0 ha nincs)
- `alza_price_huf`: Alza.hu ár Ft-ban (0 ha nincs)
- `temu_price_huf`: Temu ár Ft-ban (0 ha nincs)
- `hu_webshop_count`: hány magyar webshopban kapható (Google keresés alapján)
- `hu_ad_count`: hány magyar hirdetés fut (Google keresés "Hirdetés" szekció)
- `gap_assessment`: `full_gap` / `partial_gap` / `no_gap`
- `evidence_screenshot`: screenshot fájlnév(ek), pontosvesszővel elválasztva

## Gap assessment szabályok

- **`full_gap`**: 0 magyar webshopban kapható, 0 hirdetés
- **`partial_gap`**: 1-2 webshopban kapható VAGY csak alap verzió létezik (a mi verziónk különbözik)
- **`no_gap`**: 3+ webshopban kapható hasonló áron, aktív hirdetésekkel

## Workflow

1. **Beolvasás**: `data/keywords.csv` betöltése
2. **Platformonkénti keresés** (Chrome böngészőben):
   - **eMAG.hu**: keresés a magyar keyword-re, ár + screenshot
   - **Alza.hu**: keresés, ár + screenshot
   - **Temu**: keresés (ha elérhető), ár + screenshot
   - **Google `site:` keresés**: `"{keyword}" site:.hu` — webshop szám becslés
   - **Google Ads szám**: Google keresés → "Hirdetés" szekció számlálás
3. **Screenshot készítés**: Minden árnál screenshot (`evidence/screenshots/`)
   - Elnevezés: `{ÉÉÉÉ-HH-NN}_{terméknév-kebab}_{platform}.png`
4. **Gap assessment**: A fenti szabályok alapján besorolás
5. **CSV mentés**: `data/market_scan.csv`
6. **Riport**: `reports/market_scan.md`

## Fontos szabályok

- Scraping TILOS – csak böngészőben kézi navigáció és screenshot
- `.claude/rules/20-source-policy.md` betartása
- Minden ár mellé screenshot evidence kötelező
- Ha egy platform nem elérhető (pl. Temu blokkolva): `0` ár, `notes`-ban jelölés
- Maximum 20 jelöltet dolgoz fel egyszerre

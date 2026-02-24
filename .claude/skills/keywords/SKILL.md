---
name: keywords
description: "Keyword volumen lekérdezés – magyar keresési volumen a jelöltekhez"
---

# /keywords – Keyword volumen

## Cél
Magyar nyelvű keresési volumen adatok gyűjtése a trend-szűrt jelöltekhez.

## Bemenet
- `data/trends.csv` — trend adatokkal rendelkező jelöltek

## Kimenet
- `data/keywords.csv` — keyword volumen adatok
- `reports/keywords.md` — összefoglaló riport

## keywords.csv oszlopok
```
candidate_id,name,keyword_hu,monthly_volume_hu,competition,suggested_bid_huf,intent,related_keywords,notes
```

- `monthly_volume_hu`: havi keresési volumen (Google Ads KP vagy becslés)
- `competition`: `low`, `medium`, `high`
- `suggested_bid_huf`: javasolt CPC Ft-ban (ha elérhető)
- `intent`: `commercial`, `informational`, `navigational`
- `related_keywords`: kapcsolódó keresőszavak (pontosvesszővel elválasztva)

## Workflow

1. **Beolvasás**: `data/trends.csv` betöltése
2. **Elsődleges forrás – Google Ads Keyword Planner** (ha elérhető):
   - Chrome-ban navigálj a Keyword Planner-hez
   - Magyar régió, magyar nyelv beállítás
   - Keyword-ök lekérdezése, adatok kiolvasása
3. **Fallback – Google Autocomplete**:
   - Ha a Keyword Planner nem elérhető (nincs fiók/hozzáférés)
   - Google keresőbe írva a keyword-öt → autocomplete javaslatok száma
   - Becslés az autocomplete alapján: sok javaslat = magas volumen
4. **Intent meghatározás**:
   - `commercial`: vásárlási szándékú ("vásárlás", "ár", "rendelés")
   - `informational`: információkeresés ("hogyan", "mi az", "vélemény")
   - `navigational`: márka/bolt keresés
5. **CSV mentés**: `data/keywords.csv`
6. **Riport**: `reports/keywords.md`

## Fontos szabályok

- Chrome böngészőt használ a Keyword Planner vagy Google kereséshez
- Ha nincs Google Ads fiók, a Fallback módszert alkalmazza
- Fallback esetén `notes: "autocomplete estimate"` jelölés
- A `related_keywords` max 5 keyword, pontosvesszővel elválasztva

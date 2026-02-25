---
name: discover
description: "Chrome-alapú piaci rés felfedezés – Temu böngészés + magyar gap check (Tier 1)"
---

# /discover – Chrome-alapú gap felfedezés

## Cél
Fordított megközelítés: nem termékeket generálunk, hanem **piaci réseket keresünk** Chrome böngészővel. Temu trending termékek közül kiválasztjuk azokat, amelyek a magyar piacon hiányoznak.

## Bemenet
Nincs kötelező bemenet – böngésző-alapú felfedezés.

Opcionális: `data/candidates.jsonl` (ha létezik, a candidate_id sorszámozást folytatja, és duplikáció-ellenőrzést végez).

## Kimenet
- `data/candidates.jsonl` — **APPEND** (hozzáfűzés, nem felülírás!)
- `data/market_scan.csv` — **APPEND** (Tier 1 adattal)
- `evidence/screenshots/` — screenshot bizonyítékok
- `reports/discover.md` — összefoglaló riport

## candidates.jsonl mezők
```json
{
  "id": "c-084",
  "name": "Termék neve magyarul",
  "nameOriginal": "Product Name English",
  "category": "Kategória",
  "description": "Rövid leírás (2-3 mondat)",
  "estimatedPriceUsd": { "min": 5, "max": 10 },
  "estimatedSellingPriceHuf": 8900,
  "sourcePlatform": "Temu",
  "sourceUrl": null,
  "tags": ["tag1", "tag2"],
  "stopReason": null,
  "confidence": "high",
  "discoveryMethod": "chrome-gap",
  "addedAt": "2026-02-25"
}
```

## market_scan.csv sor (APPEND)
```csv
candidate_id,name,emag_price_huf,alza_price_huf,temu_price_huf,hu_webshop_count,hu_ad_count,gap_assessment,evidence_screenshot,notes
c-084,"Termék neve",0,0,3500,0,0,full_gap,"2026-02-25_termek-neve_temu.png","Chrome verified"
```

**FONTOS:** A `notes` mező `"Chrome verified"` legyen (NEM "LLM estimated")! Ez befolyásolja a Tier 3 cap pontozást.

## Workflow

### 1. Előkészítés
- Olvasd be a `data/candidates.jsonl`-t (ha létezik) — a legutolsó `candidate_id`-t jegyezd meg a sorszámozáshoz
- Olvasd be a `data/market_scan.csv`-t (ha létezik) — APPEND módhoz

### 2. Temu böngészés (Chrome)
- Navigálj a Temu oldalára
- Böngészd a trending/bestseller kategóriákat:
  - Home & Garden
  - Electronics & Gadgets
  - Kitchen
  - Pet Supplies
  - Health & Fitness
  - stb.
- Keress érdekes termékeket az alábbi kritériumok alapján:
  - WOW-faktor (vizuálisan vonzó, meglepő)
  - Árrés potenciál (Temu ár vs. várható magyar eladási ár)
  - Nem triviális (nem egy sima telefontok)
- Jegyezd meg a Temu HUF árat + készíts screenshotot

### 3. Magyar piac ellenőrzés (Chrome)
Minden érdekes Temu terméknél:
- **Google keresés**: `"{terméknév}" site:.hu` vagy `"{terméknév}" vásárlás`
- **eMAG keresés**: keress rá az eMAG-on
- **Alza keresés**: keress rá az Alzá-n
- Értékeld:
  - **0-2 magyar találat** → `full_gap` jelölt! Tovább a jelölt létrehozáshoz.
  - **3-5 magyar találat** → `partial_gap` — csak ha az árrés kiemelkedő
  - **5+ magyar találat** → SKIP, ne hozz létre jelöltet

### 4. Jelölt létrehozás
Minden gap jelölthöz:
- **candidates.jsonl APPEND**: Egy sor hozzáfűzése a fájl végéhez
  - `discoveryMethod: "chrome-gap"`
  - `confidence: "high"` (Tier 1 adat, Chrome-mal ellenőrizve)
- **market_scan.csv APPEND**: Egy sor hozzáfűzése
  - `notes: "Chrome verified"`
  - Valós Temu ár, valós webshop szám, valós gap assessment
- **Screenshot mentése**: `evidence/screenshots/` könyvtárba

### 5. Riport
Készíts `reports/discover.md` összefoglalót:
- Dátum, böngészett kategóriák
- Megvizsgált termékek száma
- Talált gap jelöltek száma
- Minden gap jelölt: név, Temu ár, magyar webshop szám, gap típus

## Fontos szabályok

- **Chrome böngészőt használ** (mcp__claude-in-chrome__ tools)
- **Scraping TILOS** — kézi navigáció + screenshot + kézi adatkiírás (ld. `.claude/rules/20-source-policy.md`)
- **Egyszerre max 10-15 terméket vizsgál** (context window korlát)
- A `candidate_id` **folytatja** a meglévő sorszámozást
- Ha egy termék **már benne van** a `candidates.jsonl`-ben (hasonló név alapján), **NEM duplikálja**
- A `data/` fájlokhoz **APPEND** módban ír (nem felülír!)
- A STOP-lista szabályok itt is érvényesek (`.claude/rules/10-stoplist.md`)

## Példa session

```
1. Temu → "Home & Garden" → "Solar Mushroom Garden Lights" → 2800 Ft
2. Google: "napelemes gomba kerti lámpa" site:.hu → 0 magyar találat
3. eMAG: "gomba kerti lámpa" → 0 találat
4. → full_gap! → c-084 létrehozva, screenshot mentve
5. Temu → "Pet Automatic Feeder" → 12500 Ft
6. Google: "automata kisállat etető" → 8+ magyar webshop
7. → no_gap, SKIP
```

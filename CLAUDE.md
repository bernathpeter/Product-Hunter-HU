# Product Hunter HU

Magyar piaci termékkeresési és értékelési rendszer. Trendi külföldi termékeket keres, pontozza a magyar piaci potenciáljukat, és interaktív dashboardon jeleníti meg az eredményeket.

## Projekt struktúra

```
Product_hunter/
├── .claude/
│   ├── rules/                 # Pipeline szabályok
│   │   ├── 00-output-contract.md   # Bemenet/kimenet szerződés
│   │   ├── 10-stoplist.md          # STOP kategóriák (automatikus kizárás)
│   │   └── 20-source-policy.md     # Forrás és evidence politika
│   └── skills/                # Pipeline fázisok
│       ├── ideas/SKILL.md         # /ideas – Ötletlista generálás (Tier 3)
│       ├── discover/SKILL.md      # /discover – Chrome-alapú gap felfedezés (Tier 1)
│       ├── trends/SKILL.md        # /trends – Google Trends ellenőrzés
│       ├── keywords/SKILL.md      # /keywords – Keyword volumen
│       ├── market-scan/SKILL.md   # /market-scan – Magyar piaci scan
│       ├── score/SKILL.md         # /score – Pontozás (bridge)
│       ├── validate/SKILL.md      # /validate – Validációs csomag
│       └── report/SKILL.md        # /report – Döntési memo
├── config/
│   ├── scoring.json       # 9 pontozási kritérium (súlyok, leírások)
│   ├── settings.json      # Általános beállítások (árfolyam, küszöbök, dashboard konfig)
│   └── sources.json       # Adatforrások
├── data/
│   ├── init-db.js         # SQLite séma + scoring_criteria betöltés
│   ├── product-hunter.db  # SQLite adatbázis (generált, NE commitold!)
│   ├── candidates.jsonl   # Pipeline: termékjelöltek (generált)
│   ├── trends.csv         # Pipeline: trend adatok (generált)
│   ├── keywords.csv       # Pipeline: keyword volumen (generált)
│   ├── market_scan.csv    # Pipeline: piaci scan (generált)
│   ├── scorecard.csv      # Pipeline: összesített pontszámok (generált)
│   └── demo/
│       └── seed-demo.js   # 10 realisztikus demo termék betöltése
├── src/
│   ├── scoring/
│   │   └── scorer.js      # ScoringEngine osztály – súlyozott pontszámítás + DB mentés
│   ├── dashboard/
│   │   └── generate-dashboard.js  # Statikus HTML dashboard generálás (React + Tailwind)
│   ├── pipeline/
│   │   └── pipeline-import.js     # Bridge script: pipeline fájlok → DB + scoring
│   └── research/          # v2: élő keresés modulok (jelenleg üres vázak)
│       ├── scraper.js
│       ├── hu-market-check.js
│       └── sources/       # amazon.js, aliexpress.js, google-trends.js, tiktok.js
├── evidence/
│   ├── trends_exports/    # Google Trends CSV exportok
│   └── screenshots/       # Ár- és piaci bizonyítékok
├── reports/               # Pipeline riportok (generált)
├── output/
│   └── dashboard.html     # Generált dashboard (NE commitold!)
├── docs/
│   ├── scoring-guide.md
│   ├── deep-research-report.md
│   └── changelog.md
├── prompts/
│   ├── research-prompt.md
│   └── scoring-prompt.md
└── package.json
```

## Technológiák

- **Runtime**: Node.js (CommonJS – `require()`)
- **Adatbázis**: SQLite (better-sqlite3)
- **Frontend**: React 18 + Tailwind CSS + Babel standalone (egyetlen HTML fájl, CDN-ről)
- **Nyelv**: Magyar UI, magyar kommentek

## npm scriptek

| Parancs | Leírás |
|---------|--------|
| `npm run build` | Teljes újraépítés: init-db → seed → dashboard |
| `npm run init-db` | Csak adatbázis újraépítés |
| `npm run seed` | Csak demo adatok betöltése |
| `npm run dashboard` | Csak dashboard HTML újragenerálás |
| `npm run open` | Dashboard megnyitása böngészőben |
| `npm run pipeline-import` | Pipeline adatok importálása DB-be |
| `npm run pipeline` | Pipeline import + dashboard frissítés |

## Pipeline (Skills)

Felfedezés (választható belépési pont):
```
/ideas    → LLM-alapú ötletgenerálás (Tier 3)
/discover → Chrome-alapú piaci rés felfedezés (Tier 1)
```

Értékelés (közös pipeline):
```
/trends → /keywords → /market-scan → /score → /validate → /report
```

| # | Skill | Leírás | Chrome? |
|---|-------|--------|---------|
| 1a | `/ideas` | 50-150 termékjelölt generálás (LLM, Tier 3) | Nem |
| 1b | `/discover` | Chrome-alapú gap felfedezés (Tier 1) | Igen |
| 2 | `/trends` | Google Trends adatok | Igen |
| 3 | `/keywords` | Keyword volumen | Igen |
| 4 | `/market-scan` | Magyar piaci scan | Igen |
| 5 | `/score` | Pontozás + DB import | Nem |
| 6 | `/validate` | Top termékek validációs terv | Nem |
| 7 | `/report` | Döntési memo | Nem |

**Bridge script**: `src/pipeline/pipeline-import.js` – összefűzi a 4 adatfájlt, importálja DB-be, ScoringEngine-nel pontoz. Tier 3 cap: LLM becslésű adatok automatikusan alacsonyabb huGap pontot kapnak.

### Pipeline adatfájlok

- `data/candidates.jsonl` — JSONL, soronként 1 termékjelölt
- `data/trends.csv` — Google Trends adatok
- `data/keywords.csv` — Keyword volumen
- `data/market_scan.csv` — Piaci scan (árak, gap assessment)
- `data/scorecard.csv` — Összesített pontszámok (kimenet)

### Pipeline szabályok (`.claude/rules/`)

- `00-output-contract.md` — Melyik skill mit olvas és ír
- `10-stoplist.md` — Automatikus kizárási kategóriák (jogi, logisztikai, compliance, piaci)
- `20-source-policy.md` — Scraping tilalom, evidence követelmények, forrás megbízhatóság

## Adatbázis séma

**4 tábla:**
- `runs` – Futtatások (id, created_at, status, source, product_count, notes)
- `products` – Termékek (összes adat: név, ár, árrés, versenytárs info, discovery_method, stb.)
- `scores` – Pontozások (product_id + criterion_key + score + reasoning)
- `scoring_criteria` – Kritériumok definíciója (config/scoring.json-ból töltődik)

## Pontozási rendszer (Scoring)

9 kritérium, súlyozott összpontszám (0-100):

| # | Kritérium | Súly | Inverz? |
|---|-----------|------|---------|
| 1 | Árrés potenciál | 25% | Nem |
| 2 | Magyar piaci HIÁNY | 20% | Nem |
| 3 | Trend-erősség (globális) | 15% | Nem |
| 4 | Social media telítettség HU | 10% | Igen |
| 5 | Temu/direkt rendelhetőség | 10% | Igen |
| 6 | Virális potenciál | 10% | Nem |
| 7 | Beszerzési egyszerűség | 5% | Nem |
| 8 | Visszaküldési kockázat | 3% | Nem |
| 9 | Jogi korlátok | 2% | Nem |

**Besorolás:** GO (80+) | MAYBE (60-79) | SKIP (<60)

## Kódolási konvenciók

- **JavaScript**: `const`/`let` (soha `var`), 2 szóköz indent, single quotes
- **SQL**: Nagybetűs kulcsszavak (`SELECT`, `INSERT`, `UPDATE`)
- CommonJS modul rendszer (`require` / `module.exports`)
- A `ScoringEngine` elfogad külső DB kapcsolatot a konstruktorában (közös tranzakciókhoz)

## Ismert gotcha-k

- **Babel standalone + unicode**: `\u{1F3AF}` szintaxis NEM működik inline Babel módban – közvetlen emoji karaktereket használj a JSX template-ben
- **SQLite BUSY**: Két külön DB kapcsolat tranzakcióban → `SQLITE_BUSY` hiba. Megoldás: közös DB kapcsolat átadása
- **formatDate + ISO**: Az SQLite `CURRENT_TIMESTAMP` és a `new Date().toISOString()` különböző formátumú – mindkettőt kezelni kell

## Fejlesztés

```bash
# Teljes build (DB + seed + dashboard)
npm run build

# Dashboard megnyitása
npm run open

# Csak dashboard újragenerálás (ha a kód változott, de az adatok nem)
npm run dashboard

# Pipeline futtatás (import + dashboard)
npm run pipeline
```

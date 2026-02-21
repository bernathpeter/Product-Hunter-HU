# Product Hunter HU – Projekt Specifikáció (Claude Code)

## 🎯 Projekt célja

Építs egy automatizált "winning product" kereső rendszert, amely:
1. **Kutat** – trendi, vonzó termékeket keres a nemzetközi piacon
2. **Értékel** – pontozza a termékek magyar piaci potenciálját (részletes scoring rendszer alapján)
3. **Megjelenít** – interaktív web dashboard-on mutatja az eredményeket

A fő koncepció: **külföldön már bizonyított, de Magyarországon még kiaknázatlan termékek** megtalálása, amelyeket egytermékes landing page-en értékesítünk tovább a magyar vásárlóknak.

---

## 📁 Projekt könyvtárstruktúra

```
product-hunter-hu/
│
├── PRODUCT-HUNTER-HU.md          # Ez a specifikáció (mindig tartsd naprakészen!)
├── README.md                      # Projekt leírás, használati útmutató
│
├── config/
│   ├── scoring.json               # Pontozási kritériumok, súlyok (könnyen módosítható!)
│   ├── sources.json               # Kutatási források listája, szintjei (tier 1/2/3) és keresési lekérdezések
│   └── settings.json              # Általános beállítások (top N termék, pénznem, stb.)
│
├── data/
│   ├── product-hunter.db          # SQLite adatbázis (minden adat itt él!)
│   ├── images/                    # Letöltött termékképek (run_id/product_id.jpg)
│   │   └── run_1/
│   │       ├── product_1.jpg
│   │       ├── product_2.jpg
│   │       └── ...
│   └── demo/
│       └── seed-demo.js           # Demo adatok betöltő script (v1 fázisban ezt futtatjuk)
│
├── src/
│   ├── research/
│   │   ├── scraper.js             # Források pásztázása (v2: élő keresés)
│   │   ├── hu-market-check.js     # Magyar piaci ellenőrzés (Alza, eMAG, Temu, stb.)
│   │   └── sources/
│   │       ├── amazon.js          # Amazon Best Sellers forrás
│   │       ├── aliexpress.js      # AliExpress trending forrás
│   │       ├── google-trends.js   # Google Trends forrás
│   │       └── tiktok.js          # TikTok trending forrás
│   │
│   ├── scoring/
│   │   └── scorer.js              # Pontozási logika (scoring.json alapján)
│   │
│   └── dashboard/
│       ├── dashboard.jsx          # Fő dashboard komponens (React)
│       ├── components/            # Újrahasználható UI komponensek
│       │   ├── ProductCard.jsx
│       │   ├── ScoreBar.jsx
│       │   ├── FilterBar.jsx
│       │   └── DetailView.jsx
│       └── styles/                # Ha szükséges, egyedi CSS
│
├── output/
│   └── dashboard.html             # A generált, böngészőben megnyitható dashboard
│
├── prompts/
│   ├── research-prompt.md         # Claude Code prompt az élő kutatáshoz (v2)
│   └── scoring-prompt.md          # Claude Code prompt a pontozáshoz
│
└── docs/
    ├── scoring-guide.md           # Pontozási kritériumok részletes leírása
    └── changelog.md               # Változásnapló
```

### Miért ez a struktúra?

- **`config/`** – A pontozási súlyok és források külön JSON-ben vannak, így bármikor módosíthatod anélkül, hogy a kódhoz nyúlnál
- **`data/runs/`** – Minden futtatás mentődik timestamp-pel, így visszanézheted korábbi eredményeket
- **`src/research/sources/`** – Minden forrás külön fájlban, könnyen bővíthető új forrásokkal
- **`src/dashboard/components/`** – A dashboard komponensekre bontva, könnyebb karbantartás
- **`prompts/`** – A Claude Code promptok is verziókezelve, a projektben élnek
- **`output/`** – Ide generálódik a végleges HTML, amit böngészőben megnyitsz

### Fontos szabályok a Claude Code számára
1. **Soha ne írj bele közvetlenül a `config/` fájlokba** anélkül, hogy megkérdeznéd a felhasználót
2. **Minden futtatás eredményét mentsd** az SQLite adatbázisba (`data/product-hunter.db`)
3. **A `output/dashboard.html`** mindig a legutolsó futtatás eredményét tükrözze, de korábbi futtatások is visszanézhetők legyenek
4. **Ha új forrást adsz hozzá**, hozz létre külön fájlt a `src/research/sources/` mappában

---

## 🗄️ SQLite Adatbázis Séma

Az összes adat egyetlen SQLite adatbázisban él: `data/product-hunter.db`

### Táblák

#### `runs` – Futtatások
Minden egyes kutatási futtatás egy rekord.
```sql
CREATE TABLE runs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT CHECK(status IN ('running', 'completed', 'failed')) DEFAULT 'running',
    source TEXT,                    -- 'demo' | 'live' | 'manual'
    product_count INTEGER DEFAULT 0,
    notes TEXT                      -- opcionális megjegyzés a futtatáshoz
);
```

#### `products` – Termékek
Minden megtalált és értékelt termék.
```sql
CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    run_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    name_original TEXT,             -- eredeti (angol) név
    category TEXT,
    description TEXT,
    image_url TEXT,                  -- eredeti forrás URL (backup)
    image_local TEXT,               -- lokális elérési út (data/images/run_X/product_Y.jpg)
    
    -- Beszerzés
    sourcing_price_min REAL,        -- minimum beszerzési ár (USD)
    sourcing_price_max REAL,        -- maximum beszerzési ár (USD)
    sourcing_currency TEXT DEFAULT 'USD',
    shipping_cost REAL,
    sourcing_url TEXT,              -- közvetlen beszerzési link
    sourcing_platform TEXT,         -- 'Alibaba' | 'AliExpress' | '1688' | stb.
    moq INTEGER,                    -- minimum order quantity
    shipping_days TEXT,             -- pl. '15-25 nap'
    
    -- Eladás
    recommended_price_huf INTEGER,  -- ajánlott eladási ár Ft-ban
    margin_percent REAL,            -- becsült árrés %
    
    -- Szöveges elemzés
    why_good TEXT,                  -- miért jó a magyar piacra
    risks TEXT,                     -- kockázatok
    
    -- Versenytárs elemzés
    competitors_hu_webshops TEXT,   -- magyar webshopok helyzete
    competitors_temu TEXT,          -- Temu elérhetőség
    competitors_hu_ads TEXT,        -- magyar hirdetések helyzete
    
    -- Számított értékek
    total_score REAL,               -- súlyozott összpontszám (0-100)
    rating TEXT CHECK(rating IN ('GO', 'MAYBE', 'SKIP')),
    
    tags TEXT,                      -- vesszővel elválasztott címkék
    source_refs TEXT,               -- honnan származik a termék (pl. 'amazon_us,tiktok_article')
    source_url TEXT,                -- az eredeti forrás URL ahol megtalálta
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (run_id) REFERENCES runs(id)
);
```

#### `scores` – Pontozás részletezése
Minden termék minden kritériumhoz külön pontszám.
```sql
CREATE TABLE scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    criterion_key TEXT NOT NULL,     -- 'margin', 'huGap', 'trendGlobal', stb.
    score INTEGER CHECK(score >= 0 AND score <= 100),
    reasoning TEXT,                  -- rövid szöveges indoklás az adott pontszámhoz
    
    FOREIGN KEY (product_id) REFERENCES products(id),
    UNIQUE(product_id, criterion_key)
);
```

#### `scoring_criteria` – Pontozási kritériumok (referencia tábla)
A pontozási rendszer konfigurációja, az adatbázisból olvasva.
```sql
CREATE TABLE scoring_criteria (
    key TEXT PRIMARY KEY,            -- 'margin', 'huGap', stb.
    label TEXT NOT NULL,             -- 'Árrés potenciál'
    weight INTEGER NOT NULL,         -- súly (pl. 25)
    icon TEXT,                       -- emoji ikon
    description TEXT,                -- rövid leírás
    is_inverse BOOLEAN DEFAULT 0,    -- 1 = inverz mutató (kevesebb = jobb)
    sort_order INTEGER               -- megjelenítési sorrend
);
```

### Indexek (gyorsabb lekérdezésekhez)
```sql
CREATE INDEX idx_products_run_id ON products(run_id);
CREATE INDEX idx_products_total_score ON products(total_score DESC);
CREATE INDEX idx_products_rating ON products(rating);
CREATE INDEX idx_scores_product_id ON scores(product_id);
```

### Hasznos lekérdezések

```sql
-- Legutolsó futtatás top 5 terméke
SELECT p.* FROM products p
JOIN runs r ON p.run_id = r.id
WHERE r.status = 'completed'
ORDER BY r.created_at DESC, p.total_score DESC
LIMIT 5;

-- Egy termék összes pontszáma részletezve
SELECT s.criterion_key, sc.label, sc.weight, s.score, s.reasoning
FROM scores s
JOIN scoring_criteria sc ON s.criterion_key = sc.key
WHERE s.product_id = ?
ORDER BY sc.sort_order;

-- Összes futtatás összesítése
SELECT r.id, r.created_at, r.source, r.product_count,
       COUNT(CASE WHEN p.rating = 'GO' THEN 1 END) as go_count,
       COUNT(CASE WHEN p.rating = 'MAYBE' THEN 1 END) as maybe_count,
       COUNT(CASE WHEN p.rating = 'SKIP' THEN 1 END) as skip_count
FROM runs r
LEFT JOIN products p ON p.run_id = r.id
GROUP BY r.id
ORDER BY r.created_at DESC;

-- Egy termék megjelent-e korábban is (deduplikáció)
SELECT p.name, r.created_at, p.total_score, p.rating
FROM products p
JOIN runs r ON p.run_id = r.id
WHERE p.name LIKE '%terméknév%'
ORDER BY r.created_at DESC;
```

### Adatbázis kezelési szabályok a Claude Code számára
1. **Minden futtatás elején** hozz létre egy új rekordot a `runs` táblában (`status = 'running'`)
2. **Futtatás végén** frissítsd a `runs` rekordot (`status = 'completed'`, `product_count` kitöltve)
3. **A dashboard** mindig az adatbázisból olvasson, ne JSON fájlokból
4. **Ne törölj adatot** – a korábbi futtatások mindig maradjanak meg
5. **Demo adatok betöltése** is a `runs` táblán keresztül történjen (`source = 'demo'`)

---

## 📐 Architektúra

A rendszer 3 modulból áll:

```
[1. Research Engine] → [2. Scoring Engine] → [3. Dashboard]
     (kutatás)           (pontozás)          (megjelenítés)
```

### Technikai megvalósítás
- A rendszer **egy Claude Code projekt**, amit ad-hoc indítok
- Az eredmény egy **önálló, interaktív HTML/React dashboard** fájl
- Első fázisban **demo/szimulált adatokkal** dolgozunk, később élő web kereséssel

---

## 1. MODUL – Research Engine (Kutatás)

### Források (priorizált, megbízhatóság szerint)

#### 🟢 1. szint – Közvetlen források (megbízható, közvetlenül pásztázható)
Ezekről közvetlenül gyűjt termékadatokat:
- **Amazon Best Sellers / Movers & Shakers** (US, DE, UK) – publikus listák, web fetch
- **Alibaba / 1688.com** – trending termékek, beszerzési árak
- **Kickstarter / Indiegogo** – frissen leszállított, sikeres projektek
- **Google Trends** – felkapott keresési témák, termékkategóriák
- **Árgép.hu / Árukereső.hu** – magyar piaci ellenőrzéshez (van-e már itthon)
- **Alza.hu, eMAG.hu** – magyar webshop keresés a konkurencia felméréshez

#### 🟡 2. szint – Közvetett források (trend cikkek, összefoglalók)
Ezekből trend-összefoglaló cikkeken keresztül gyűjt:
- **TikTok trendek** → keresés: "TikTok trending products [aktuális hónap/év]", "TikTok made me buy it best products"
- **Social media trendek** → keresés: "viral products [év]", "most popular products on social media"
- **Dropshipping/e-commerce blogok** → keresés: "winning products [hónap] [év]", "best dropshipping products"
- **YouTube trend videók** → keresés: "trending products to sell [év]"
- **Reddit** → r/shutupandtakemymoney, r/BuyItForLife, r/gadgets trendek

#### 🔴 3. szint – Korlátozott források (próbálkozik, de nem garantált)
Ezeket megpróbálja elérni, de ha nem sikerül, nem blokkolja a futtatást:
- **AliExpress trending** – dinamikus oldal, változó elérhetőség
- **Etsy trending** – időnként elérhető
- **Temu.com** – erős bot-védelem, elsősorban magyar piaci ellenőrzésre (van-e a termék)
- **Meta Ad Library** – Facebook/Instagram hirdetések keresése (korlátozott)

### Forráskezelési szabályok a Claude Code számára
1. **Mindig az 1. szintű forrásokkal kezdj** – ezek a legmegbízhatóbbak
2. **A 2. szintű forrásokból legalább 3-5 trend cikket olvass el** minden futtatásnál
3. **A 3. szintű forrásokat próbáld meg**, de ha nem érhető el, lépj tovább hiba nélkül
4. **Minden terméknél jelöld meg**, melyik forrásból származik (traceability)
5. **Ha egy forrás 3 egymást követő futtatásnál nem elérhető**, jelezd a felhasználónak
6. **Deduplikáció**: ha ugyanaz a termék több forrásból is előjön, az erősíti a pontszámot (trend-erősség)

### Képkezelési szabályok
1. **Minden termékhez tölts le legalább 1 képet** a forrás oldalról (Amazon, Alibaba stb.)
2. **Mentsd a képet** a `data/images/run_{run_id}/` mappába, fájlnév: `product_{product_id}.jpg`
3. **Az adatbázisban tárold mindkét útvonalat**: `image_url` (eredeti URL backup) + `image_local` (lokális path)
4. **A dashboard a lokális képet használja** (`image_local`), ha az elérhető; ha nem, fallback az `image_url`-re
5. **Ha nem sikerül képet letölteni**, használj egy placeholder ikont a kategória alapján (pl. 🏠 lakásdeko, 💪 fitness, 🔧 gadget stb.)
6. **Képformátum**: JPG vagy PNG, max 500x500px méret (tárhelyet spórolva)
7. **Demo fázisban**: használj placeholder képeket vagy publikus, jogdíjmentes stock fotókat (pl. Unsplash)

### Kutatási logika
1. Gyűjts össze **30-50 jelölt terméket** a forrásokból (széles háló)
2. Mindegyikre futtasd le a Scoring Engine-t
3. Rangsorold pontszám szerint
4. **Dinamikus eredmény**: minden 🟢 GO (80+) és 🟡 MAYBE (60-79) termék bekerül – darabszámtól függetlenül
5. A 🔴 SKIP (<60) termékek is megmaradnak az adatbázisban és megjelennek a dashboard-on, de halványan/összecsukva

### Futtatási gyakoriság
- **Heti 1x** (ajánlott: hétfő reggel, az előző hét trendjei alapján)
- Ad-hoc futtatás bármikor indítható
- Minden futtatás az SQLite-ban megmarad, visszanézhető

### Magyar piaci ellenőrzés (KRITIKUS!)
Minden jelölt termékre vizsgáld meg:
- **Magyar webshopok** (🟢 megbízható): Keresés az Alza.hu, eMAG.hu, Árgép.hu, Árukereső.hu oldalakon
- **Temu.com** (🔴 korlátozott): Elérhető-e magyar szállítással – próbáld meg, de ha nem sikerül, Google keresés: "site:temu.com [terméknév]"
- **Facebook/Instagram hirdetések** (🔴 korlátozott): Meta Ad Library keresés, vagy Google keresés: "[terméknév] hirdetés" / "[terméknév] rendelés"
- **Google keresés** (🟢 megbízható): "[terméknév] vásárlás" / "[terméknév] rendelés" – magyar találatok száma és jellege
- **Ha egy ellenőrzés nem sikerül**, azt jelöld "nem ellenőrzött"-ként a pontszámnál, és az adott kritériumra adj közepesen óvatos (50-es) pontszámot

---

## 2. MODUL – Scoring Engine (Pontozás)

### Pontozási kritériumok (összesen 100 pont)

| # | Kritérium | Súly | Pontszám skála | Leírás |
|---|-----------|------|----------------|--------|
| 1 | **Árrés potenciál** | 25% | 0-100 | `(eladási_ár - beszerzési_ár - szállítás - vám) / eladási_ár × 100`. Cél: min. 60% árrés |
| 2 | **Magyar piaci HIÁNY** | 20% | 0-100 | 100 = sehol nem kapható HU-ban, 0 = mindenhol elérhető. Magyar webshopok, Árgép.hu ellenőrzés alapján |
| 3 | **Trend-erősség (globális)** | 15% | 0-100 | Google Trends, Amazon ranking, social media engagement alapján. Növekvő trend = magasabb pont |
| 4 | **Social média telítettség HU** | 10% | 0-100 | 100 = senki nem hirdeti magyarul, 0 = rengeteg magyar hirdetés fut. INVERZ mutató! |
| 5 | **Temu/direkt rendelhetőség** | 10% | 0-100 | 100 = nem rendelhető Temu-ról/AliExpress-ről HU-ba közvetlenül, 0 = egyszerűen elérhető. INVERZ mutató! |
| 6 | **Virális potenciál** | 10% | 0-100 | Mennyire "mutatós", videó-barát, WOW-faktorral bíró a termék. Fontos a FB/Insta/TikTok hirdethetőség |
| 7 | **Beszerzési egyszerűség** | 5% | 0-100 | Alibaba/nagyker elérhetőség, alacsony MOQ, EU raktár elérhetőség |
| 8 | **Visszaküldési kockázat** | 3% | 0-100 | 100 = minimális visszaküldés (pl. dekoráció), 0 = magas kockázat (pl. ruházat, méretfüggő) |
| 9 | **Jogi korlátok** | 2% | 0-100 | 100 = semmilyen speciális engedély nem kell, 0 = CE, NTAK, orvostechnikai stb. szükséges |

### Súlyozott összpontszám számítása
```
összpont = Σ (kritérium_pont × kritérium_súly / 100)
```

### Besorolás
- **80-100 pont**: 🟢 GO – Erős jelölt, érdemes foglalkozni vele
- **60-79 pont**: 🟡 MAYBE – Van potenciál, de vannak kockázatok
- **0-59 pont**: 🔴 SKIP – Nem éri meg a befektetést

---

## 3. MODUL – Dashboard (Megjelenítés)

### Elvárások
- **Interaktív web dashboard** (React/HTML)
- **Böngészőben fut**, önálló fájlként
- Modern, letisztult design (NE legyen generic AI-os kinézet!)
- Magyar nyelvű felület

### Dashboard elemek

#### Fejléc
- "Product Hunter HU" logó/cím
- Futtatás dátuma + futtatás-választó (korábbi futtatások visszanézése)
- Összesítő: "X termék elemezve | Y 🟢 GO | Z 🟡 MAYBE | W 🔴 SKIP"

#### Termékkártyák (fő nézet)
A termékek pontszám szerint csökkenő sorrendben jelennek meg.

**Megjelenítési szabályok:**
- 🟢 **GO (80+ pont)**: Teljes kártya, kiemelve, de részletek **CSUKVA** (kattintásra nyílik)
- 🟡 **MAYBE (60-79 pont)**: Teljes kártya, normál megjelenés, részletek **CSUKVA**
- 🔴 **SKIP (<60 pont)**: Halványított kártya (opacity ~50%), részletek **CSUKVA**, a lista alján csoportosítva "Nem ajánlott" szekció alatt

**UI szabályok (KRITIKUS):**
- **Minden kártya részletei alapértelmezetten CSUKVA** – a felhasználó kattintással nyitja ki
- **A kártyák magassága egymástól FÜGGETLEN** – ha egy kártyát kinyitok, a mellette lévő NE nőjön meg üresen. Technikai megoldás: `align-items: flex-start` a grid/flex containeren, vagy CSS grid `grid-auto-rows: auto` beállítással

Minden termékkártya tartalmazza:
- **Termék neve** (magyar és eredeti)
- **Termékkép** (ha elérhető)
- **Kategória** badge
- **Összpontszám** nagy számmal + színes jelzés (🟢🟡🔴)
- **Beszerzési ár** (USD/EUR)
- **Ajánlott eladási ár** (HUF) – a magyar piacra kalkulálva
- **Becsült árrés %**
- **Beszerzési link** (közvetlen kattintható link)
- **"Részletek" gomb** → kinyitja a részletes nézetet

#### Részletes nézet (kártyán belül kinyíló)
- **Pontozás bontása**: Minden 9 kritérium külön-külön, progress bar-ral
- **Miért jó ez a termék?** – 2-3 mondatos szöveges indoklás
- **Magyar piaci helyzet**: 
  - Hol kapható már? (webshop lista)
  - Temu/AliExpress elérhetőség
  - Magyar hirdetések száma (becsült)
- **Versenytárs elemzés**: Ki árulja, milyen áron
- **Kockázatok**: Mi lehet probléma (szállítás, méret, jogi, stb.)
- **Beszerzési adatok**: Platform, MOQ, szállítási idő, link

#### Szűrés és rendezés
- Rendezés: pontszám, árrés, ár szerint
- Szűrés: besorolás (GO/MAYBE/SKIP), kategória

#### Heti összefoglaló panel (dashboard tetején)
A futtatás legfontosabb megállapításai 30 másodperc alatt áttekinthetően:
- Hány új termék lett elemezve
- Legjobb találat kiemelve (legmagasabb pontszám)
- Legmagasabb árrésű termék
- Trendfigyelés: milyen kategóriák domináltak ezen a héten
- Ha egy termék korábban is felbukkant (duplikáció jelzés)

---

## 📊 Demo adatok (első fázis)

Az első verzióhoz generálj **5 db realisztikus demo terméket**. Fontos, hogy ezek:
- Valószerű, létező termékkategóriák legyenek
- Az árak reálisak legyenek (beszerzés USD + eladás HUF)
- A pontszámok logikusan tükrözzék a termék jellemzőit
- Legyen köztük: 2-3 🟢 GO, 1-2 🟡 MAYBE, 0-1 🔴 SKIP
- Változatos kategóriák (ne mind ugyanaz legyen)

### Demo termék sablon
```json
{
  "id": 1,
  "name": "Termék neve",
  "nameOriginal": "Product Name (English)",
  "category": "Kategória",
  "image": "placeholder URL vagy leírás",
  "sourcingPrice": { "min": 8, "max": 12, "currency": "USD" },
  "shippingCost": { "amount": 3, "currency": "USD" },
  "recommendedPriceHUF": 14900,
  "marginPercent": 72,
  "sourcingUrl": "https://alibaba.com/...",
  "sourcingPlatform": "Alibaba",
  "moq": 20,
  "shippingDays": "15-25 nap",
  "description": "Rövid termékleírás magyarul",
  "whyGood": "Miért jó ez a magyar piacra - 2-3 mondat",
  "risks": "Lehetséges kockázatok",
  "scores": {
    "margin": 88,
    "huGap": 82,
    "trendGlobal": 90,
    "huSocialSaturation": 75,
    "temuAvailability": 70,
    "viralPotential": 95,
    "sourcing": 85,
    "returnRisk": 80,
    "legal": 95
  },
  "competitors": {
    "huWebshops": "Alap verzió 4-5 webshopban, 5900-8900 Ft",
    "temu": "Alap verzió elérhető, 2. gen NINCS",
    "huAds": "3-4 magyar hirdetés (csak alap verzió)"
  },
  "tags": ["TikTok trend", "Lakásdeko", "Alacsony MOQ"]
}
```

---

## 🎨 Design irányelvek

### Stílus
- **Sötét téma** (dark mode) elsődlegesen – profi, dashboard jellegű
- Tiszta tipográfia, jó olvashatóság
- Színkódolás: zöld (GO), sárga (MAYBE), piros (SKIP)
- Kártyás elrendezés, reszponzív
- Animált progress bar-ok a pontszámoknál
- Magyar nyelv mindenhol

### NE legyen
- Lila gradiens fehér alapon (tipikus AI design)
- Túl sok kerekítés/árnyék
- Generic ikonok
- Angol szöveg (minden magyarul!)

---

## 🔧 Technikai követelmények

- Egyetlen HTML vagy JSX fájl (artifact-ként megjelenítendő)
- Tailwind CSS használata styling-ra
- React (hooks-szal, useState, useMemo)
- Nincs külső dependency (shadcn/ui komponensek használhatók ha elérhetők)
- Mobilon is használható (reszponzív)
- Nincs localStorage/sessionStorage (memóriában tartjuk az állapotot)

---

## 🚀 Későbbi fejlesztések (v2+)

Ezek most NEM kellenek, de a struktúra legyen felkészítve rájuk:
1. **Élő web keresés** – a demo adatok helyett valós kutatás
2. **Termék archiválás** – korábbi futtatások eredményeinek tárolása
3. **Landing page generátor** – egy gombnyomásra generáljon landing page-t a kiválasztott termékhez
4. **Hirdetési szöveg generátor** – FB/Insta/TikTok hirdetési copy a termékhez
5. **Ár-kalkulátor** – részletes költségszámítás (vám, szállítás, ÁFA, payment gateway díj, hirdetési költség)

---

## 📝 Összefoglalás

Építs egy **Product Hunter HU** dashboardot, amely:
1. Demo adatokkal 5 terméket jelenít meg
2. Minden terméket 9 kritérium alapján pontoz (100 pontos skála)
3. Interaktív, szűrhető, rendezhető kártya nézetet biztosít
4. Részletes nézetet ad minden termékhez (pontozás bontása, versenytárs elemzés, beszerzési link)
5. Modern, sötét témás, magyar nyelvű dashboard
6. Egyetlen fájlként fut böngészőben

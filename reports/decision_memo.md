# Döntési Memo – Pipeline v2, Run 7

**Dátum:** 2026-02-25
**Fázis:** /report (7. pipeline fázis)
**Bemenet:** `reports/shortlist.md` (Run 7), `reports/validation_plan.md`, `data/scorecard.csv`

---

## 1. Pipeline futás összefoglaló

| Mutató | Érték |
|--------|-------|
| Induló jelöltek | 83 (candidates.jsonl) |
| Aktív (STOP-lista után) | 74 |
| GO (80+) | **0** |
| MAYBE (60-79) | **20** |
| SKIP (<60) | **54** |
| Átlagos pontszám | 56.9 |
| Legmagasabb pontszám | 62.2 (3 termék holtverseny) |

### Változások Run 6 → Run 7

A Run 7-ben a top 3 PIVOT termék **web-ellenőrzésen** esett át (Tier 2 kutatás). Mindhárom termék rosszabb adatokat mutat a valóságban:

| Termék | Run 6 pont | Run 7 pont | huGap változás | Státusz |
|--------|-----------|-----------|----------------|---------|
| c-072 LCD rajztábla | 63.7 | **46.7** | 95→20 (full_gap→no_gap) | MAYBE→**SKIP** |
| c-036 UV fogkefetartó | 63.2 | **52.2** | 65→20 (partial→no_gap) | MAYBE→**SKIP** |
| c-006 Növényszenzor | 63.0 | **57.0** | 65→35 (6 webshop) | MAYBE→**SKIP** |

**MAYBE lista: 23 → 20** (3 kiesett a top-ból)

---

## 2. Korábbi PIVOT termékek — Run 7 validáció

### c-072 Digitális LCD rajztábla gyerekeknek 12" — `NO-GO`

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | 46.7/100 | SKIP (drámai esés) |
| Árrés | 80 (~65%+) | — |
| Magyar piaci gap | **no_gap (15+ webshop)** | Katasztrofális |
| Trend irány | 0 (nincs adat) | Negatív |
| Fő kockázat | Túltelített + Temu verseny | Kezelhetetlen |

**Döntés: `NO-GO`**

**Indoklás:** Az LLM becslés `full_gap`-ot (95 pont) adott — a valóságban **15+ magyar webshop** árulja az LCD rajztáblát. Az Alza 12 terméket tart a kategóriában (1 040 – 15 990 Ft). A Pepita.hu-n **170+ digitális rajztábla** érhető el, 690 Ft-tól. A Temu-n 1 288 – 2 696 Ft-ért kapható ingyenes szállítással. A magyar webshop árak (990 – 5 500 Ft) alig magasabbak a Temu árnál, az árrés minimális. Ez a pipeline eddigi legnagyobb LLM becslési hibája: a `full_gap` besorolás teljesen hamis volt.

### c-036 Okos fogkefetartó UV sterilizálóval — `NO-GO`

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | 52.2/100 | SKIP |
| Árrés | 80 (~65%+) | — |
| Magyar piaci gap | **no_gap (15+ webshop)** | Katasztrofális |
| Trend irány | stable (35) | Semleges |
| Fő kockázat | Dr. SONIC és InnovaGoods domináns | Kezelhetetlen |

**Döntés: `NO-GO`**

**Indoklás:** A piacon **erős márkák** dominálnak: Dr. SONIC (dedikált webshop, eMAG jelenlét) és InnovaGoods (Alza). 15+ magyar webshop árulja. A Temu-n 4 715 – 8 685 Ft-ért elérhető. Az LLM becslés 2 webshopot becsült — a valóság 15+. A márkaverseny miatt egy noname termékkel belépni irreális.

### c-006 Okos növényszenzor talajnedvesség-mérő — `NO-GO`

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | 57.0/100 | SKIP |
| Árrés | 80 (~65%+) | — |
| Magyar piaci gap | partial_gap (5-7 webshop) | Gyenge |
| Trend irány | stable (35) | Mérsékelt |
| Fő kockázat | Analóg mérők elterjedtek, okos verzió drága | Nehezen kezelhető |

**Döntés: `NO-GO`**

**Indoklás:** Az LLM becslés 2 webshopot jelzett, a valóságban 5-7 webshop árulj hasonló terméket. Az „okos" (WiFi/app) verzió ritka, de az alap analóg talajnedvesség-mérők elterjedtek (Praktiker, OBI, kertészeti boltok 1 500 – 3 000 Ft). A CES 2026 Senso trend pozitív, de a magyar piac reagálása lassú. A fragmentált piac és az alacsony kereslet nem indokolja a belépést.

---

## 3. Új top termékek (Run 7) — értékelés

### Fontos megjegyzés

Az új top 3 mindegyike **Tier 3 (LLM becslés)** adatokkal rendelkezik. A Run 6 → Run 7 tapasztalat alapján ezek bármelyike zuhanhat SKIP-be web-ellenőrzés után — ahogy mind az 5 korábbi top termék tette.

### 3.1 Napelemes szökőkút úszó kerti tóba (c-005) — 62.2 pont

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | 62.2/100 | MAYBE |
| Árrés | 80 (~65%+) | Kiváló |
| Magyar piaci gap | 50 (no_gap, 3 webshop) | Közepes |
| Trend irány | 40 (stable) | Mérsékelt |
| Szezonalitás | Tavaszi/nyári szezon közeledik | Pozitív |

**Értékelés:** Már most `no_gap` besorolással 3 webshop — web-ellenőrzés valószínűleg még többet talál. A tavaszi szezon pozitív, de ez egy széles kategória. **Alacsony esély** a GO-ra.

### 3.2 Elektromos akkus olló kartonhoz (c-065) — 62.2 pont

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | 62.2/100 | MAYBE |
| Árrés | 80 (~65%+) | Kiváló |
| Magyar piaci gap | 65 (partial_gap, 2 webshop) | Jó |
| Trend irány | 30 (stable) | Alacsony |
| Szezonalitás | Nincs | Semleges |

**Értékelés:** Niche termék, LLM becslés 2 webshop. A korábbi tapasztalat alapján ez valószínűleg 5-10+ lesz a valóságban. **Közepes esély** a MAYBE maradásra, de alacsony trend.

### 3.3 Asztali LED növénynevelő lámpa (c-083) — 62.2 pont

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | 62.2/100 | MAYBE |
| Árrés | 80 (~65%+) | Kiváló |
| Magyar piaci gap | 65 (partial_gap, 2 webshop) | Jó |
| Trend irány | 30 (stable) | Alacsony |
| Szezonalitás | Beltéri — egész évben | Semleges |

**Értékelés:** A növénynevelő lámpák piaca létezik (Ikea, kertészeti boltok). LLM becslés szerint 2 webshop — valószínűleg több. **Közepes esély** a MAYBE maradásra.

---

## 4. Összefoglaló döntési tábla

| # | Termék | Run 6 | Run 7 | Döntés | Következő lépés |
|---|--------|-------|-------|--------|-----------------|
| 1 | c-072 LCD rajztábla | 63.7 | **46.7** | **NO-GO** | Archiválás |
| 2 | c-036 UV fogkefetartó | 63.2 | **52.2** | **NO-GO** | Archiválás |
| 3 | c-006 Növényszenzor | 63.0 | **57.0** | **NO-GO** | Archiválás |
| 4 | c-069 LED hátizsák | — | 54.2 | **NO-GO** | Archiválás (Run 6) |
| 5 | c-076 Montessori board | — | 59.2 | **NO-GO** | Archiválás (Run 6) |
| 6 | c-044 Szemmasszírozó | — | 58.5 | **NO-GO** | Archiválás (Run 6) |

**6 NO-GO döntés 2 futás alatt.** 0 GO termék. A jelenlegi 83 jelöltes lista kimerült.

---

## 5. Kritikus pipeline tanulságok

### A Tier 3 (LLM becslés) probléma számokban

| Termék | LLM becslés webshop | Valós webshop | Eltérés |
|--------|---------------------|---------------|---------|
| c-069 LED hátizsák | 5 | 10-12 | **+100-140%** |
| c-076 Montessori board | 2 | 8+ | **+300%** |
| c-072 LCD rajztábla | 1 | 15+ | **+1400%** |
| c-036 UV fogkefetartó | 2 | 15+ | **+650%** |
| c-006 Növényszenzor | 2 | 5-7 | **+150-250%** |

**Átlagos eltérés: ~500%** — az LLM becslés szisztematikusan és drasztikusan alulbecsli a magyar webshop versenyt.

### Következtetés

Az LLM (Tier 3) adatokra épülő pipeline **nem megbízható** a magyar piaci gap meghatározásához. Minden egyes validált termék rosszabbnak bizonyult a becslésnél. A 20 MAYBE termékből **19 LLM becslésre épül** — ezek nagy valószínűséggel hasonlóan zuhannának.

### Mi működött jól

1. **huGap finomítás (Run 6):** A webshop szám figyelembevétele reálisabb képet ad
2. **Web-ellenőrzés:** Bár nem Tier 1 (Chrome), a Tier 2 (web) ellenőrzés is hatékonyan szűr
3. **Pipeline struktúra:** A skill-alapú fázisok jól működnek, az adatáramlás tiszta
4. **Gyors iteráció:** Run 6 → Run 7 egy session-ben, azonnal reagálva az eredményekre

### Mi NEM működött

1. **Tier 3 adatminőség:** Az LLM becslés használhatatlan a `huGap` meghatározásához
2. **full_gap hamis pozitív:** A c-072 `full_gap` besorolása (95 pont!) katasztrofálisan hamis volt
3. **Arány:** 83 jelöltből 0 GO — a jelöltgenerálás nem célzott eléggé

---

## 6. Következő lépések

### Azonnali prioritás

1. **A jelenlegi 83 jelöltes lista lezárása** — nincs GO termék, további ellenőrzés nem indokolt

2. **Pipeline módosítás a következő futásra:**
   - **Tier 3 cap bevezetése:** Ha az adat LLM becslés, a `huGap` maximum 40 legyen (nem 65)
   - **Automatikus confidence flag:** `market_scan.csv` `notes`-ban "LLM estimated" → pipeline-import.js automatikusan csökkentse a huGap-et
   - **Korai Chrome-ellenőrzés:** Az `/ideas` után, MIELŐTT a teljes pipeline lefutna, a top 10 jelöltre web-ellenőrzés

3. **Új pipeline futás (Run 8):**
   - `/ideas` skill-lel 50-100 **új** jelölt generálása
   - Fókusz: szűkebb niche-ek, ahol kevesebb a verseny
   - Kerülni: széles kategóriákat (pl. "LCD rajztábla", "fogkefetartó") — ezek mindig telítettek
   - Több **újdonság/innováció** típusú termék (ami még nem terjedt el)

### Stratégiai javaslat

A pipeline logikája működik, de az adatminőség kritikus. Két opció:

**A) Gyors iteráció:** Új `/ideas` futás + korai web-ellenőrzés a top 10-re + csak a túlélők mennek végig a teljes pipeline-on. Előny: gyors. Hátrány: sok kör lehet.

**B) Fordított megközelítés:** Először a magyar piaci rések keresése (Google keresés, Temu böngészés), és UTÁNA jelöltek generálása a talált résekre. Előny: megbízhatóbb. Hátrány: lassabb, Chrome-igényes.

---

## 7. Kockázati értékelés

| Kockázat | Valószínűség | Hatás | Kezelés |
|----------|-------------|-------|---------|
| Az új MAYBE lista is SKIP-re esik | Nagyon magas (80%+) | Teljes újrakezdés | Tier 3 cap + korai ellenőrzés |
| Nincs GO termék 3 pipeline futás után | Magas | Időveszteség | Fordított megközelítés (B opció) |
| A pipeline módosítások nem elegendők | Közepes | Strukturális probléma | Adat-forrás diverzifikálás |
| Szezonális ablak elmúlik (tavasz) | Alacsony-közepes | Kerti/szabadtéri termékek kiesnek | Gyors döntés szükséges |

---

*Generálva: 2026-02-25 | Pipeline v2 Run 7 | Web-ellenőrzés eredményeivel*

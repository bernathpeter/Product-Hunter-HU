# Döntési Memo – Product Hunter HU Pipeline v2

**Dátum:** 2026-02-24
**Pipeline verzió:** v2 (Run ID: 4)
**Döntéshozó:** Felhasználó
**Készítette:** Product Hunter pipeline `/report` fázis

---

## 1. Pipeline összefoglaló

| Mutató | Érték |
|--------|-------|
| Kiindulási jelöltek | 83 (ebből 9 STOP-listás) |
| Aktív jelöltek | 74 |
| Pipeline fázisok | /ideas → /trends → /keywords → /market-scan → /score → /validate |
| Futtatások száma | 4 (utolsó: frissített piaci adatokkal) |
| Chrome-ból kutatott termékek | 4 (c-069, c-076, c-047, c-044) + korábbi 5 |
| Adatminőség | Tier 2 (web keresés, részben közvetlen WebFetch adatok) |

### Eredmények

| Besorolás | Darab | Arány |
|-----------|-------|-------|
| GO (80+) | **0** | 0% |
| MAYBE (60-79) | **35** | 47% |
| SKIP (<60) | **39** | 53% |

**Átlagos pontszám:** ~59 pont
**Legmagasabb pontszám:** 67.7 (c-069 LED hátizsák)
**Legalacsonyabb MAYBE:** 60.2 (több termék)

---

## 2. Kutatott termékek – Döntési mátrix

A pipeline 4 legjobb MAYBE termékét kutatás alapján értékeltük. Az alábbiakban a végső döntés mindegyikre.

---

### 2.1 c-069 – LED kijelzős hátizsák programozható

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | **67.7**/100 | Legmagasabb MAYBE |
| Árrés | ~65% (beszerzés $20-35, eladás 29 900 Ft) | Kiváló |
| Magyar piaci gap | `partial_gap` – 5 webshop, Alza-n nincs | Közepes lehetőség |
| Trend irány | `rising` (TikTok virális) | Jó időzítés |
| Versenytárs árak | OXE.hu: 30 999 Ft, KemVilag: 59 900 Ft | Mi: versenyképes |
| Google hirdetés | ~0 aktív | Alacsony CPC várható |
| Temu kockázat | ~8 000-20 000 Ft | Közepes |
| Fő kockázat | Powerbank nem tartozék; szept. csúcsszezon, most gyengébb | Kezelhető |

**Döntés: `GO` – Indulhat a validációs teszt**

**Indoklás:**
1. A legmagasabb pontszámú termék (67.7) a teljes pipeline-ból
2. Niche termék: 5 webshop árulja, de az Alza-n és a legtöbb nagy boltban NINCS
3. A 29 900 Ft-os ár a legolcsóbb a magyar piacon (OXE: 30 999 Ft, prémium: 59 900 Ft)
4. Magas virális potenciál: TikTok/Instagram tartalomnak ideális (WOW faktor)
5. Nincs aktív Google hirdetés erre a niche-re – olcsón lehet hirdetni
6. Az árrés (~65%) lehetővé teszi akár 24 900 Ft-os bevezetési árat is

**Kockázatkezelés:**
- Powerbank: ajánljuk mellé kiegészítőként (cross-sell lehetőség)
- Szezonalitás: TikTok-on a virális tartalom szezon-független, az iskolakezdési kampányt szeptemberben erősítjük
- Temu: a magyar garancia, gyors szállítás és ügyfélszolgálat a mi differenciálónk

---

### 2.2 c-076 – Montessori busy board fa

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | **65.2**/100 | 2. legmagasabb MAYBE |
| Árrés | ~61% (beszerzés $8-15, eladás 11 900 Ft) | Jó |
| Magyar piaci gap | `partial_gap` – 8+ webshop, de fa szegmens kevésbé telített | Mérsékelt lehetőség |
| Trend irány | `rising` (Montessori trend emelkedő) | Jó időzítés |
| Versenytárs árak | Pepita: 2 990-69 910 Ft (29 termék), Sofistar: 7 500 Ft | Erős verseny |
| Google hirdetés | ~2 aktív (Kidzly, Sofistar) | Közepes CPC |
| Temu kockázat | ~2 000-6 000 Ft | Alacsony (szülők nem rendelnek onnan) |
| Fő kockázat | Pepita.hu 29 termékes kínálattal erős versenytárs | Kezelhető, de figyelendő |

**Döntés: `PIVOT` – Jó termék, de pozicionálás szükséges**

**Indoklás:**
1. A Montessori busy board kategória **erősebben telített** mint amire számítottunk (8+ webshop, Pepita-n 29 termék)
2. A korábbi LLM becslés (`hu_webshop_count: 2`) **alulbecsülte** a versenyt
3. A Pepita.hu, Kidzly.hu és Sofistar.hu aktívan hirdetik, közvetlenül versenyben lennénk
4. VISZONT: a **fa minőségi szegmens** (12 000+ Ft) kevésbé telített, és szülők hajlandóak többet fizetni minőségért

**Pivot javaslat:**
- **Prémium pozicionálás**: 11 900 Ft helyett **14 900 Ft**, hangsúlyozva a „valódi fa + CE jelölés + nem toxikus festék"
- **Differenciálás**: egyedi design (pl. magyar motívumok, személyre szabható névgravírozás)
- **Bundle**: busy board + Montessori kártyák csomag = magasabb kosárérték
- **Célzás**: ne a Pepita.hu-val versenyezz árban, hanem az „ajándékozási szegmensben" (születésnap, karácsony, keresztelő)

---

### 2.3 c-044 – Hűtő-melegítő szemmasszírozó

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | **64.5**/100 | 4. legmagasabb MAYBE |
| Árrés | ~61% (beszerzés $10-20, eladás 16 900 Ft) | Jó |
| Magyar piaci gap | `partial_gap` – 8 webshop szemmasszírozó, de hűtő+melegítő ritka | Közepes lehetőség |
| Trend irány | `rising` (wellness, home spa trend) | Jó |
| Versenytárs árak | Árukereső: 5 990-109 990 Ft (10 termék) | Széles ártartomány |
| Google hirdetés | ~2 aktív | Közepes CPC |
| Temu kockázat | ~4 500-10 000 Ft (hűtő+melegítő is elérhető) | Közepes-Magas |
| Fő kockázat | Temu-n közvetlenül elérhető a hűtő+melegítő kombó olcsón | Nehezebben kezelhető |

**Döntés: `NO-GO` – Nem éri meg tesztelni most**

**Indoklás:**
1. A szemmasszírozó kategória **létezik** a magyar piacon (Árukereső-n 10 termék, 8 webshop)
2. A specifikus hűtő+melegítő kombó ugyan ritka magyar boltokban, DE a **Temu-n elérhető** ~4 500-10 000 Ft-ért
3. A mi 16 900 Ft-os árazásunk **nehezen indokolható** a Temu ~7 000 Ft-os opció mellett — a szemmasszírozó nem olyan „bizalmi termék" mint egy gyerekjáték
4. Az árrés (61%) a legalacsonyabb a kutatott termékek között
5. Jobb termékek vannak a pipeline-ban (LED hátizsák, Montessori board)

---

### 2.4 c-047 – Akupresszúrás lábmasszírozó szőnyeg

| Szempont | Adat | Értékelés |
|----------|------|-----------|
| Összpontszám | **52.0**/100 | SKIP |
| Árrés | ~61% | Jó, de irreleváns |
| Magyar piaci gap | `no_gap` – 10+ webshop | Nincs lehetőség |
| Trend irány | `stable` | Nem növekszik |
| Versenytárs árak | eMAG, Alza, Decathlon, GymBeam, inSPORTline... | Telített |
| Temu kockázat | ~2 000-5 000 Ft | Magas |
| Fő kockázat | 10+ webshop, beleértve nagy láncokat (Decathlon, GymBeam) | Nem kezelhető |

**Döntés: `NO-GO` – Rendkívül telített piac**

**Indoklás:**
1. 10+ magyar webshop árulja, beleértve a Decathlon-t és GymBeam-et
2. Az LLM becslés `partial_gap`-ot adott, de a valós kutatás **`no_gap`**-ot mutatott — ez a pipeline legnagyobb tanulsága
3. Az eMAG-on és Alza-n is saját kategóriája van
4. A 8 900 Ft-os eladási árunk NEM versenyképes a 2 500-7 360 Ft-os piaci árakkal
5. Nincs differenciálási lehetőség — a termék commodity (tömegcikk)

---

## 3. Végső döntési összefoglaló

| # | Termék | Pontszám | Döntés | Teszt büdzsé |
|---|--------|----------|--------|-------------|
| 1 | **LED kijelzős hátizsák** (c-069) | 67.7 | **GO** | 70-112 000 Ft |
| 2 | **Montessori busy board fa** (c-076) | 65.2 | **PIVOT** | 42-70 000 Ft (ha pivotálunk) |
| 3 | Hűtő-melegítő szemmasszírozó (c-044) | 64.5 | NO-GO | – |
| 4 | Akupresszúrás lábmasszírozó szőnyeg (c-047) | 52.0 | NO-GO | – |

---

## 4. Következő lépések (GO termék: c-069 LED hátizsák)

### 4.1 Beszerzés – 1. hét

| Lépés | Részletek | Határidő |
|-------|-----------|----------|
| Alibaba minta rendelés | 2-3 szállítótól minta kérés, $20-35/db | Február 28. |
| Minőség ellenőrzés | LED kijelző fényerő, app működés, vízállóság teszt | Mintaérkezés +2 nap |
| Powerbank beszerzés | 10 000 mAh USB powerbank cross-sell terméknek | Mintával együtt |

### 4.2 Landing page – 2. hét

| Lépés | Részletek | Határidő |
|-------|-----------|----------|
| Domain + hosting | ledtaska.hu vagy hasonló .hu domain | Március 3. |
| Landing page design | A `validation_plan.md` koncepció alapján | Március 7. |
| Termékfotó + videó | Minta megérkezése után, 15 sec TikTok-stílusú videó | Március 10. |
| Árazás beállítás | Bevezetési: 24 900 Ft, Normál: 29 900 Ft | Március 7. |

### 4.3 Hirdetés indítás – 3. hét

| Lépés | Részletek | Határidő |
|-------|-----------|----------|
| TikTok Business fiók | Kreatív feltöltés, célcsoport beállítás | Március 10. |
| Instagram Reels hirdetés | Másodlagos csatorna | Március 10. |
| A/B teszt indítás | A: termékfókuszú vs B: lifestyle videó | Március 11. |
| Napi büdzsé | 5 000 – 8 000 Ft/nap | 14 napig |

### 4.4 Mérés – 3-4. hét (14 napos teszt)

| KPI | Cél | STOP ha |
|-----|-----|---------|
| Landing page látogatók | 500-800 | < 300 |
| Konverziós ráta | 2.5-4% | < 1% |
| CPC | 80-150 Ft | > 250 Ft |
| ROAS | 3.0x | < 2.0x |
| Kosárba tett / vásárlás | 40-60% | < 30% |

**Összesített teszt büdzsé:** 70 000 – 112 000 Ft (14 nap)

**Döntési pont:** Március 25. — Go/Stop a teszt eredményei alapján

---

## 5. Pipeline tanulságok

### Mi működött jól

1. **A 7 fázisos pipeline struktúra** hatékonyan szűrte le a 83 jelöltet → 35 MAYBE-re
2. **A STOP-lista szűrés** már az elején kizárt 9 problémás terméket (jogi, logisztikai)
3. **A ScoringEngine** konzisztens, reprodukálható pontszámokat adott 9 kritérium mentén
4. **A Chrome/web kutatás** drámaian pontosabb, mint az LLM becslés (lásd c-047 eset)

### Mi javítandó

1. **LLM becslés vs. valós adat**: A 69 LLM-becsült `market_scan` sorból a c-047 esetében a gap assessment **teljesen hibás** volt (`partial_gap` → `no_gap`). A jövőben **több terméket kell Chrome-ból kutatni**, legalább a top 10 MAYBE-t.

2. **A scoring nem frissül automatikusan**: A `market_scan.csv` frissítése után újra kellett futtatni a pipeline-import.js-t. A c-069 és c-076 pontszámai nem változtak az elvártnak megfelelően, mert a scoring deriváció a régi CSV struktúrát használja. **Javítandó: a scoring deriváció vegye figyelembe a `hu_webshop_count` és a `notes` mezőket is.**

3. **Temu árak ellenőrzése nehéz**: A Temu blokkolja a WebFetch-et és a keresési eredményekben nem mutatja az árakat. A Chrome böngészős kutatás (ha elérhető) sokkal jobb forrás.

4. **eMAG árak kiolvasása**: Az eMAG.hu 511/403 hibát adott WebFetch-re. Ez csak Chrome böngészővel oldható meg.

### Adat-minőségi észrevételek

| Adat | Megbízhatóság | Megjegyzés |
|------|--------------|------------|
| OXE.hu ár (30 999 Ft) | Tier 1 | Közvetlen WebFetch |
| KemVilag.hu ár (59 900 Ft) | Tier 1 | Közvetlen WebFetch |
| Pepita.hu 29 matatófal | Tier 1 | Közvetlen WebFetch |
| Sofistar.hu ár (7 500 Ft) | Tier 1 | Közvetlen WebFetch |
| Árukereső szemmasszírozó árak | Tier 1 | Közvetlen WebFetch |
| eMAG termék létezés | Tier 2 | Google keresés → eMAG link |
| Alza termék hiány | Tier 2 | Google keresés, nincs találat |
| Temu árak | Tier 3 | USD becslés → HUF konverzió |
| LLM-becsült market_scan (69 sor) | Tier 3 | A c-047 eset bizonyítja a korlátokat |

---

## 6. Összefoglalás

A Product Hunter HU pipeline v2 első teljes futtatása **83 jelöltből 1 tesztelhető terméket** azonosított:

**c-069 – LED kijelzős hátizsák programozható** → GO

- 67.7 pont, partial_gap, 5 webshop, Alza-n nincs, 29 900 Ft versenyképes ár
- TikTok virális potenciál, ~65% árrés, alacsony CPC várható
- 14 napos teszt: 70-112 000 Ft büdzsé, ROAS cél: 3.0x
- Döntési pont: 2026. március 25.

A **Montessori busy board (c-076)** pivot-tal (prémium pozicionálás, egyedi design) szintén tesztelhető, de másodlagos prioritás.

A pipeline legnagyobb tanulsága: **az LLM-becsült piaci adatok nem megbízhatóak** — a c-047 esete bizonyította, hogy a valós Chrome/web kutatás nélkülözhetetlen a döntéshozáshoz. A következő futásnál a top 10 MAYBE-t mindenképp kutatni kell.

# Claude Code Prompt – Product Hunter HU

## Használat
Az alábbi promptot másold be a Claude Code-ba. Feltételezi, hogy a `PRODUCT-HUNTER-HU.md` fájl a projektmappában van.

---

## PROMPT (ezt másold be):

```
Olvasd el a PRODUCT-HUNTER-HU.md fájlt – ez a teljes projekt specifikáció.

Feladat: Építsd meg a "Product Hunter HU" interaktív dashboard-ot az alábbi lépésekben:

### 1. lépés: Demo adatok létrehozása
Generálj 5 db realisztikus demo terméket a specifikáció sablonja alapján. A termékek legyenek:
- Valószerű, trendi termékkategóriákból (pl. smart home gadget, beauty tool, fitness kiegészítő, lakásdeko, konyhai eszköz)
- Változatos pontszámokkal (2-3 GO, 1-2 MAYBE, max 1 SKIP)
- Reális árakkal (beszerzés $5-50 USD, eladás 5.000-50.000 HUF)
- Minden pontozási kritériumhoz legyen logikus, indokolt érték

### 2. lépés: Scoring Engine implementálása
- 9 kritérium, súlyozott összpontszám
- Besorolás: 🟢 GO (80+) | 🟡 MAYBE (60-79) | 🔴 SKIP (<60)
- A kritériumok súlyai a spec-ben vannak

### 3. lépés: Dashboard megépítése
Egyetlen futtatható fájl (HTML+React vagy JSX artifact), amely tartalmazza:
- Fejléc összesítővel
- Szűrhető/rendezhető termékkártyák
- Kinyitható részletes nézet (pontszám bontás, versenytárs elemzés, beszerzési link)
- Sötét téma, magyar nyelv, reszponzív design
- Tailwind CSS, React hooks

### Fontos szempontok:
- A KONKURENCIA MINIMALIZÁLÁSA a kulcs: a magyar piaci hiány és a Temu/direkt rendelhetőség nehézsége kiemelt szempont
- Minden termékhez legyen közvetlen beszerzési link és ajánlott eladási ár HUF-ban
- Az árrés számításnál vedd figyelembe: beszerzési ár + szállítás + (vám ha releváns)
- A design legyen profi, NE generic AI-os (kerüld a lila gradienst, Inter fontot, túlzott kerekítéseket)

Kezdd el az építést!
```

---

## KÉSŐBBI PROMPT (v2 – élő keresés):

```
Frissítsd a Product Hunter HU rendszert élő kereséssel:

1. Keress trendi termékeket az alábbi forrásokon:
   - Amazon Best Sellers (US, DE)
   - AliExpress trending
   - Google Trends felkapott termékek
   - TikTok trending products

2. Minden talált termékre végezd el a magyar piaci ellenőrzést:
   - Keresd meg az Alza.hu, eMAG.hu, Árgép.hu oldalakon
   - Ellenőrizd a Temu.com-on magyar szállítással
   - Keress magyar nyelvű Facebook/Instagram hirdetéseket
   - Google keresés: "[terméknév] vásárlás" magyar találatok

3. Pontozd a specifikáció alapján (9 kritérium, súlyozott)
4. A TOP 5-öt jelenítsd meg a dashboard-on
5. Generáld újra a dashboard HTML-t a friss adatokkal
```

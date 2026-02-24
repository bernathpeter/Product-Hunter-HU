---
name: report
description: "Döntési memo – Go/No-go/Pivot döntés és következő lépések"
---

# /report – Döntési memo

## Cél
Végső döntési dokumentum a pipeline eredményei alapján: Go/No-go/Pivot döntés minden top termékre.

## Bemenet
- `reports/shortlist.md` — top termékek listája
- `reports/validation_plan.md` — validációs terv

## Kimenet
- `reports/decision_memo.md` — döntési memo

## Workflow

1. **Összefoglalás**: Pipeline futás statisztikái
   - Hány jelölt indult, hány maradt a végére
   - GO / MAYBE / SKIP eloszlás
   - Átlagos pontszám

2. **Termékenként döntés** (top 1-3):

   ### Döntési mátrix
   | Szempont | Adat | Értékelés |
   |----------|------|-----------|
   | Összpontszám | X/100 | GO/MAYBE |
   | Árrés | X% | Elfogadható/Kiváló |
   | Magyar piaci gap | full/partial/no | Lehetőség szintje |
   | Trend irány | rising/stable/declining | Időzítés |
   | Fő kockázat | szöveg | Kezelhetőség |

   ### Döntés: `GO` / `NO-GO` / `PIVOT`
   - **GO**: Indulhat a validációs teszt a `validation_plan.md` alapján
   - **NO-GO**: Túl nagy kockázat, nem éri meg tesztelni. Indoklás.
   - **PIVOT**: Az ötlet jó, de más formában/pozicionálással. Javaslat.

3. **Következő lépések** (ha van GO termék):
   - Beszerzés: első minta rendelés adatai
   - Landing page: elkészítési határidő
   - Hirdetés: indítási dátum és büdzsé
   - Mérés: 14 napos teszt KPI-k

4. **Pipeline tanulságok**:
   - Mi működött jól ebben a futásban
   - Mi javítandó a következő futásra
   - Adat-minőségi észrevételek

5. **Riport generálás**: `reports/decision_memo.md`

## Fontos szabályok

- NEM használ böngészőt – szöveges dokumentum generálás
- Magyar nyelvű, üzleti döntéshozóknak szóló stílus
- Tényeken alapuló döntések – hivatkozás a pontozási adatokra
- A memo önmagában is érthető (nem kell más fájlt olvasni a megértéséhez)

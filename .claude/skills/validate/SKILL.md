---
name: validate
description: "Validációs csomag – top GO termékekhez landing page koncepció és hirdetés brief"
---

# /validate – Validációs csomag

## Cél
A top 1-3 GO besorolású termékhez validációs terv készítése: landing page koncepció, hirdetés brief, KPI terv.

## Bemenet
- `reports/shortlist.md` — top termékek listája
- `data/scorecard.csv` — pontszámok

## Kimenet
- `reports/validation_plan.md` — validációs terv dokumentum

## Workflow

1. **Top termékek kiválasztása**:
   - `scorecard.csv`-ből a GO besorolású termékek (max 3)
   - Ha nincs GO: a legjobb 2 MAYBE

2. **Minden kiválasztott termékhez**:

   ### a) Landing page koncepció
   - Headline javaslat (magyarul, max 10 szó)
   - Alheadline (USP megfogalmazás)
   - 3 fő értékpont (bullet point)
   - CTA szöveg
   - Árazási javaslat (bevezetési ár, normál ár)
   - Vizuális koncepció (milyen képek/videó kellenek)

   ### b) Hirdetés brief
   - Platform javaslat: Facebook/Instagram/TikTok/Google
   - Célcsoport leírás (demográfia, érdeklődés)
   - 3 hirdetés hook javaslat (magyar, figyelemfelkeltő első mondatok)
   - Ajánlott napi büdzsé (Ft)
   - A/B teszt javaslat

   ### c) KPI terv
   - Célszámok 14 napos tesztre:
     - Landing page látogatók
     - Konverziós ráta cél
     - CPC (cost per click) cél Ft-ban
     - CPM (cost per 1000 impression) cél
     - ROAS cél
   - Döntési küszöb: mikor GO és mikor STOP a teszt alapján

3. **Riport generálás**: `reports/validation_plan.md`

## Fontos szabályok

- NEM használ böngészőt – szöveges dokumentum generálás
- Magyar nyelvű tartalom (hirdetés szövegek, landing page)
- Reális KPI célokat adjon (magyar piac sajátosságai)
- Az árazás figyelembe veszi a scorecard árrés adatait

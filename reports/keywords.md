# Keywords Riport – Keresési volumen elemzés

**Dátum:** 2026-02-24
**Fázis:** /keywords (3. pipeline fázis)
**Bemeneti fájl:** `data/trends.csv`
**Kimeneti fájl:** `data/keywords.csv`

---

## Összefoglaló

| Mutató | Érték |
|--------|-------|
| **Feldolgozott jelöltek** | 74 |
| **Chrome verified (Google Ads KP)** | 5 (valós Keyword Planner adat) |
| **LLM estimated** | 69 (tudás-alapú becslés) |

## Chrome-ból lekérdezett keyword adatok (Google Ads Keyword Planner)

| # | ID | Név | Keyword HU | Havi volumen | Verseny | CPC (Ft) | Háromhavi | YoY |
|---|----|-----|------------|-------------|---------|----------|-----------|-----|
| 1 | c-042 | Mini masszázspisztoly | masszázspisztoly | 8 100 | Magas | 57–216 | +124% | -33% |
| 2 | c-030 | Mini gofri sütő | gofri sütő | 2 400 | Magas | 13–66 | +21% | -19% |
| 3 | c-013 | Mini címkenyomtató | címkenyomtató | 590 | Magas | 94–362 | -33% | -33% |
| 4 | c-007 | 3D Hold lámpa | hold lámpa | 480 | Magas | 74–221 | +83% | -12% |
| 5 | c-074 | Csillag projektor | csillag projektor | 390 | Magas | 42–182 | +171% | -19% |

### Fontos észrevételek a Chrome adatokból

1. **masszázspisztoly** kimagaslóan a legerősebb keyword: 8100 keresés/hó. A +124% háromhavi növekedés arra utal, hogy épp tavaszi fitness szezon kezdődik (újévi fogadalmak → februári végrehajtás). A -33% YoY csökkenés azt jelzi, hogy tavaly még erősebb volt – a piac érettebbé válik.

2. **gofri sütő** a második legerősebb (2400/hó), meglepően magas februárban is. A +21% háromhavi növekedés összhangban van a trends adattal (szezonális, de télen is van kereslet). Nagyon alacsony CPC (13-66 Ft) – olcsó hirdetni.

3. **címkenyomtató** közepes volumenű (590/hó), de a CPC a legmagasabb (94-362 Ft). Ez arra utal, hogy kevés de értékes vásárló keresi → B2B/prosumer szegmens. A -33% háromhavi csökkenés aggodalomra adhat okot.

4. **hold lámpa** és **csillag projektor** alacsony volumenű (390-480/hó), de erősen növekvő háromhavi trendek (+83% és +171%). Ez friss érdeklődést jelez – valószínűleg TikTok/social media által generált kereslet.

5. Mind az 5 keyword **Magas** versenyű – ez azt jelenti, hogy sok hirdető célozza ezeket a kulcsszavakat Google Ads-ben.

## Top 10 keyword volumen szerint (teljes 74 jelölt)

| # | ID | Név | Keyword HU | Havi volumen | Verseny | Forrás |
|---|----|-----|------------|-------------|---------|--------|
| 1 | c-045 | EMS nyakmasszírozó | ems nyakmasszírozó | ~10 000 | high | Becslés |
| 2 | c-042 | Mini masszázspisztoly | masszázspisztoly | 8 100 | high | **KP** |
| 3 | c-026 | Okos kisállat etető | kisállat etető kamerával | ~7 200 | high | Becslés |
| 4 | c-022 | Automata macskajáték | macskajáték lézerrel | ~6 480 | high | Becslés |
| 5 | c-027 | Macska ablakülés | macska ablakülés | ~6 480 | high | Becslés |
| 6 | c-023 | Kutyamancs-mosó | kutyamancs-mosó pohár | ~5 040 | high | Becslés |
| 7 | c-024 | Kutya nyalószőnyeg | kutya nyalószőnyeg | ~5 040 | high | Becslés |
| 8 | c-025 | Kutya vízipalack | kutya vízipalack | ~5 040 | high | Becslés |
| 9 | c-059 | LED autós ambient | autós belső ambient | ~4 800 | high | Becslés |
| 10 | c-021 | Mini GPS macska | gps nyomkövető macska | ~4 400 | high | Becslés |

### Észrevétel

A **kisállat kategória** (Kisállat) dominálja a Top 10-et (6 db a 10-ből). Ez összhangban van a magyar piac trendjével: a háziállat-tartás növekszik, a tulajdonosok egyre többet költenek kiegészítőkre. Ez a pipeline score fázisában kiemelt figyelmet érdemel.

## Verseny eloszlás

| Verseny | Darab | Arány |
|---------|-------|-------|
| high | 29 | 39% |
| medium | 38 | 51% |
| low | 7 | 10% |

## Intent eloszlás

| Intent | Darab | Arány |
|--------|-------|-------|
| commercial | 74 | 100% |
| informational | 0 | 0% |

Minden jelölt kereskedelmi szándékú (commercial intent), ami logikus: a termékneveket keresik, nem információt róluk.

## Volumen szegmensek

| Szegmens | Havi volumen | Darab | Arány |
|----------|-------------|-------|-------|
| Magas | 3000+ | 18 | 24% |
| Közepes | 1000–2999 | 30 | 41% |
| Alacsony | 200–999 | 20 | 27% |
| Nagyon alacsony | <200 | 6 | 8% |

## Módszertani megjegyzés

- A 74 jelöltből **5-öt** Google Ads Keyword Planner-ben ellenőriztünk valós adatokkal
- A maradék **69** jelölt tudás-alapú becslést kapott:
  - Alap volumen = `trend_score * 80`
  - Kategória szorzók (kisállat ×1.8, konyha ×2.0, egészség ×2.5, stb.)
  - Szezonális korrekció (off-season ×0.4, shoulder ×0.7)
- A becslések **Tier 3** adatnak minősülnek a `.claude/rules/20-source-policy.md` szerint
- A CPC becslések a Chrome-ból kapott valós CPC tartományok alapján kalibráltak

## Következő lépés

Futtasd a `/market-scan` skill-t a `data/keywords.csv` alapján, a magyar piaci versenytárs-elemzéshez.

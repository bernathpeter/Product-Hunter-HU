# Trends Riport – Google Trends ellenőrzés

**Dátum:** 2026-02-24
**Fázis:** /trends (2. pipeline fázis)
**Bemeneti fájl:** `data/candidates.jsonl`
**Kimeneti fájl:** `data/trends.csv`

---

## Összefoglaló

| Mutató | Érték |
|--------|-------|
| **Feldolgozott jelöltek** | 74 (aktív) |
| **Chrome verified** | 5 (valós Google Trends adat) |
| **LLM estimated** | 69 (tudás-alapú becslés) |

## Chrome-ból lekérdezett termékek (Top 5)

| # | ID | Név | Keyword HU | Trend 12m | Irány | Szezonális | HU érdeklődés | Megjegyzés |
|---|----|-----|------------|-----------|-------|------------|---------------|------------|
| 1 | c-042 | Mini masszázspisztoly | masszázspisztoly | 35 | stable | Igen (Dec) | 28 | Folyamatos kereslet, karácsonyi csúcs |
| 2 | c-013 | Mini címkenyomtató | címkenyomtató | 15 | stable | Nem | 15 | Szórványos spike-ok, alacsony alap |
| 3 | c-030 | Mini gofri sütő | gofri sütő | 10 | stable | Igen (Nov) | 35 | Erős szezonalitás, nyáron nulla |
| 4 | c-007 | 3D Hold lámpa lebegő | hold lámpa | 3 | rising | Nem | 100 | Hatalmas spike Feb 2026, alacsony alap |
| 5 | c-074 | Csillag projektor | csillag projektor | 2 | rising | Nem | 100 | Egyetlen spike Feb 15, nagyon alacsony |

### Fontos észrevételek a Chrome adatokból

1. **masszázspisztoly** a legerősebb: folyamatos kereslet egész évben (avg 35), karácsonyi csúccsal (Dec=100). Ez a legstabilabb keyword az 5-ből.

2. **hold lámpa** és **csillag projektor** mutatnak "rising" trendet, de ez egyetlen hét spike-ja – nagyon alacsony alap volumen. A magyar piac kicsi ezekre a kulcsszavakra. Az angol verziók ("moon lamp", "star projector") valószínűleg erősebbek.

3. **gofri sütő** klasszikus karácsonyi ajándék termék – most (február) alacsony szezon, de Oct-Jan között erős kereslet.

4. **címkenyomtató** szórványos, de konzisztens: időnként felugrik (Jun, Aug), ami arra utal, hogy kampányok/viral tartalom időszakosan generál keresletet.

## Trend irány eloszlás (teljes 74 jelölt)

| Irány | Darab | Arány |
|-------|-------|-------|
| rising | 17 | 23% |
| stable | 55 | 74% |
| declining | 2 | 3% |

## Szezonalitás

| Szezonális | Darab | Jellemző csúcs hónapok |
|------------|-------|------------------------|
| Igen | 30 | May (kert), Nov-Dec (ajándék), Jan (fitness) |
| Nem | 44 | Egész éves kereslet |

## Evidence fájlok

| Fájlnév | Keyword | Forrás |
|---------|---------|--------|
| `2026-02-24_hold-lampa_trends.csv` | hold lámpa | Google Trends CSV export |
| `2026-02-24_hold-lampa_trends_v2.csv` | hold lámpa | Google Trends CSV export (2. letöltés) |
| `2026-02-24_masszazspisztoly_trends.csv` | masszázspisztoly | Google Trends CSV export |
| `2026-02-24_gofri-suto_trends.csv` | gofri sütő | Google Trends CSV export |
| `2026-02-24_csillag-projektor_trends.csv` | csillag projektor | Google Trends CSV export |

## Módszertani megjegyzés

- A 74 jelöltből 5-öt Chrome böngészőben ellenőriztünk valós Google Trends adatokkal
- A maradék 69 jelölt **tudás-alapú becslést** kapott (LLM estimated jelöléssel)
- A becslések kategória-alapú heurisztikát használnak (szezonalitás, termék típus, trend trendek)
- A becslések Tier 3 adatnak minősülnek a `.claude/rules/20-source-policy.md` szerint

## Következő lépés

Futtasd a `/keywords` skill-t a `data/trends.csv` alapján, a keresési volumen lekérdezéshez.

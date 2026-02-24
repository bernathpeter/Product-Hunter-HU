# Ideas Riport – Termékjelölt ötletlista

**Dátum:** 2026-02-24
**Fázis:** /ideas (1. pipeline fázis)
**Bemeneti fájlok:** nincs (tudás-alapú generálás)
**Kimeneti fájl:** `data/candidates.jsonl`

---

## Összefoglaló

| Mutató | Érték |
|--------|-------|
| **Összes jelölt** | 83 |
| **Aktív jelölt** (stopReason: null) | 74 |
| **STOP-listás** | 9 |
| **Kategóriák száma** | 12 |

## STOP-listás jelöltek

| ID | Név | STOP ok |
|----|-----|---------|
| c-004 | Összecsukható kerti komposztáló 300L | stop:logistics (túlméret) |
| c-046 | Hordozható ultrahangos nebulizátor | stop:legal (orvostechnikai) |
| c-048 | Ellenállásos edzőszalag szett | stop:market (túltelített, 5+ webshop) |
| c-056 | Mágneses telefontartó szellőzőrácsra | stop:market (túltelített, 5+ webshop) |
| c-071 | Fűthető talpbetét USB töltős | stop:market (szezonon kívüli + telített) |
| c-077 | Vérnyomásmérő okosóra | stop:legal (orvostechnikai) |
| c-078 | E-cigaretta szájrész csomag | stop:legal (dohánytermék/nikotintartalmú) |
| c-079 | Tűzijáték készlet kültéri | stop:logistics (veszélyes áru ADR) |
| c-080 | Összecsukható elektromos roller | stop:logistics (lítium akku >100Wh, túlméret) |

## Kategória eloszlás

| Kategória | Összes | Aktív | STOP |
|-----------|--------|-------|------|
| Kert & Szabadtér | 8 | 6 | 2 |
| Lakásdekor | 7 | 7 | 0 |
| Gadget | 9 | 8 | 1 |
| Kisállat | 7 | 7 | 0 |
| Konyha | 8 | 8 | 0 |
| Fürdőszoba | 6 | 6 | 0 |
| Egészség & Fitness | 9 | 6 | 3 |
| Iroda & Tech | 7 | 7 | 0 |
| Autós kiegészítő | 6 | 5 | 1 |
| Szerszám & DIY | 5 | 5 | 0 |
| Divat kiegészítő | 5 | 4 | 1 |
| Gyerek & Baba | 6 | 6 | 0 |

## Top 10 legígéretesebb jelölt (szubjektív rangsor)

| # | ID | Név | Kategória | Indoklás |
|---|----|-----|-----------|----------|
| 1 | c-007 | 3D Hold lámpa mágneses lebegő | Lakásdekor | Extrém WOW-faktor, TikTok virális, ajándék piac, magyar piacon ritka |
| 2 | c-013 | Mini hordozható címkenyomtató | Gadget | Széles célcsoport (szervezés, kézműves, iroda), magas árrés, alacsony verseny HU-ban |
| 3 | c-042 | Mini masszázspisztoly hordozható | Egészség & Fitness | Fitness trend erős, zseb méret = differenciátor, jó árrés |
| 4 | c-030 | Mini gofri sütő figurás formákkal | Konyha | Gyerekbarát + ajándék, virális potenciál (TikTok sütés), szezonális ajándék |
| 5 | c-074 | Csillagos ég projektor | Gyerek & Baba | WOW-faktor, ajándék piac, folyamatos kereslet, Bluetooth extra |
| 6 | c-036 | Okos fogkefetartó UV sterilizáló | Fürdőszoba | Higiénia trend, innovatív kombináció, magyar piacon szinte nincs |
| 7 | c-062 | Lézeres szintező öntapadós | Szerszám & DIY | Széles célcsoport (barkácsol, képet akaszt), olcsó beszerzés, jó árrés |
| 8 | c-016 | Bluetooth nyomkövető kártya | Gadget | Find My ökoszisztéma, praktikus, magas kereslet, alacsony beszerzési ár |
| 9 | c-067 | UV színváltós napszemüveg | Divat kiegészítő | TikTok trend, nyári szezon (most kell indulni), alacsony költség |
| 10 | c-076 | Montessori busy board fa | Gyerek & Baba | Montessori trend erős, ajándék piac, prémium pozicionálás lehetséges |

## Szezonalitási megjegyzés

Jelenlegi dátum: **2026. február 24.** – tavaszi/nyári szezon előkészítéshez ideális időpont.

Szezonális jelöltek, amiket MOST érdemes elindítani:
- **Tavaszi/nyári**: c-001 (kerti fáklya), c-003 (szúnyogcsapda), c-005 (szökőkút), c-017 (kézlegyező), c-067 (napszemüveg)
- **Egész éves**: c-007 (Hold lámpa), c-013 (címkenyomtató), c-042 (masszázspisztoly), c-074 (projektor)
- **Ajándék szezon** (karácsonyra előre): c-030 (gofri sütő), c-073 (3D toll), c-076 (busy board)

## Következő lépés

Futtasd a `/trends` skill-t a `data/candidates.jsonl` alapján, hogy Google Trends adatokkal szűkítsük a listát.

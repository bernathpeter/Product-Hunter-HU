# Forrás és Evidence Politika

## Scraping tilalom

Az alábbi platformokról TILOS automatikus adatgyűjtés (scraping):
- **Jófogás**: ÁSZF kifejezetten tiltja
- **eMAG.hu**: robots.txt korlátozás
- **Alza.hu**: robots.txt korlátozás
- **Temu**: API/scraping tilalom

**Megengedett módszer**: Chrome böngészőben kézi navigáció + screenshot + kézi adatkiírás.

## Evidence követelmény

### Kötelező screenshot
- Minden árhoz screenshot kötelező (`evidence/screenshots/`)
- Screenshot elnevezés: `{ÉÉÉÉ-HH-NN}_{terméknév-kebab}_{platform}.png`
- Az árat, a termék nevét és a platformot is tartalmaznia kell a screenshotnak

### Google Trends export
- CSV export kötelező (`evidence/trends_exports/`)
- A CSV-t közvetlenül a Google Trends UI-ból kell exportálni
- Elnevezés: `{ÉÉÉÉ-HH-NN}_{keyword-kebab}_trends.csv`

## Forrás megbízhatóság

### Tier 1 – Közvetlen adat (elsődleges forrás)
- Google Trends CSV export
- Google Ads Keyword Planner adatok
- Webshop termékoldalak (screenshot-tal dokumentálva)
- Hivatalos nagykereskedő árajánlatok

### Tier 2 – Közvetett adat (másodlagos forrás)
- Google keresési eredmények száma
- Google Autocomplete javaslatok
- Social media poszt szám (Facebook, TikTok)
- Piackutatási cikkek, blogok

### Tier 3 – Becsült adat (harmadlagos forrás)
- Saját becslés piaci tapasztalat alapján
- ChatGPT/Claude által generált piaci elemzés
- Hallomás, fórum hozzászólások

**Szabály**: Ha egy kritikus döntés (GO/SKIP besorolás) kizárólag Tier 3 adatokra épül, az jelölendő: `confidence: 'low'`.

## Adat frissesség

| Adat típus | Maximális életkor | Frissítés szükséges |
|------------|-------------------|---------------------|
| Google Trends | 7 nap | Új CSV export |
| Webshop árak | 14 nap | Új screenshot |
| Keyword volumen | 30 nap | Új lekérdezés |
| Versenytárs elemzés | 30 nap | Újra ellenőrzés |
| Beszerzési árak | 30 nap | Újra lekérdezés |

## Adatkezelés

- Személyes adatokat NEM gyűjtünk (GDPR)
- Versenytárs webshopok URL-jeit NEM tároljuk publikus riportban
- Árak és piaci adatok kizárólag kutatási célra használhatók

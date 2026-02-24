# STOP Lista – Automatikus kizárási kategóriák

Ha egy termék az alábbi kategóriák bármelyikébe esik, azonnal SKIP besorolást kap és `stopReason` mezőben jelöljük az okot.

## 1. Jogi kizárások (`stop:legal`)

- Orvostechnikai eszköz (MDR szabályozás alá esik)
- Gyógyszer, gyógyhatású készítmény
- Veszélyes vegyi anyag (REACH regisztráció köteles)
- Márka utánzat, hamisítvány, szerzői jogot sértő termék
- Fegyver, fegyvernek minősülő eszköz
- Dohánytermék, nikotintartalmú termék

## 2. Logisztikai kizárások (`stop:logistics`)

- 30 kg feletti egységsúly (szállítási költség aránytalanul magas)
- Veszélyes áru (ADR/IATA besorolás: lítium akkumulátor >100Wh, spray, tűzijáték)
- Hűtött/fagyasztott lánc szükséges
- Túlméret: bármelyik él > 120 cm

## 3. Compliance kizárások (`stop:compliance`)

- GPSR (General Product Safety Regulation) megfelelés nem biztosítható
- CE tanúsítás költsége meghaladja a termék 6 havi várható árrését
- 18+ korhatáros termék (webshop korhatár-ellenőrzés szükséges)
- REACH / WEEE / RoHS regisztráció szükséges de a gyártó nem biztosítja

## 4. Piaci kizárások (`stop:market`)

- Túltelített piac: 5+ magyar webshop azonos terméket árulja hasonló áron
- Szezonon kívüli szezonális termék (pl. karácsony márciusban) — kivéve ha előrendelés célú
- Temu-n közvetlenül rendelhető, alacsony áron, magyar szállítással

## Alkalmazás

- Az `/ideas` fázisban MINDEN jelölt átmegy a STOP-lista szűrőn
- Ha kizárt: `stopReason` mező kitöltése, `confidence: 0`
- Ha határeset: `stopReason: null`, de a `risks` mezőben jelezni kell
- A STOP-lista indoklás mindig magyarul, röviden

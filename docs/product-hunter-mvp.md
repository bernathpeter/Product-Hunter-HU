# 🚀 Product Hunter -- Fázisokra bontott rendszer (MVP)

## 🎯 Cél

Egy manuálisan indított, fázisokra bontott rendszer, amely:

-   Trend adatokat gyűjt
-   Termékjelölteket generál
-   Alap piaci validációt végez
-   Landing-page kompatibilitás + repeat purchase alapján pontoz
-   Shortlistet készít

Minden fázis JSON-be ment. A következő fázis az előző JSON-t használja.

------------------------------------------------------------------------

# 🧱 Rendszer architektúra -- Egyszerű verzió

\[1\] Trend gyűjtés\
↓\
trends.json\
↓\
\[2\] Termékjelölt generálás\
↓\
candidates.json\
↓\
\[3\] Gyors piaci validáció\
↓\
validated.json\
↓\
\[4\] LP + Repeat scoring\
↓\
shortlist.json

A fázisokat manuálisan indítod Claude Code-ban.

------------------------------------------------------------------------

# 🔹 FÁZIS 1 -- Trend adatgyűjtés

## Mit csinál?

-   Termékek gyűjtése
-   Niche problémák gyűjtése
-   Gyorsan növekvő kategóriák gyűjtése

Nem elemez túl -- csak gyűjt.

## Használt eszközök

-   Google Trends (pytrends)
-   Reddit API
-   Product Hunt RSS
-   Exploding Topics
-   Amazon Best Sellers (opcionális)

Agent: Trend Scout Agent

Output: trends.json

------------------------------------------------------------------------

# 🔹 FÁZIS 2 -- Termékjelölt generálás

Trendből konkrét termékötlet generálása.

Agent: Idea Generator Agent

Output: candidates.json

------------------------------------------------------------------------

# 🔹 FÁZIS 3 -- Gyors Piaci Validáció

Vizsgálja:

-   Kereslet
-   Verseny
-   Telítettség

Agent: Market Checker Agent

Output: validated.json

------------------------------------------------------------------------

# 🔹 FÁZIS 4 -- Landing + Repeat Scoring

Vizsgálja:

-   Landing kompatibilitás
-   Upsell lehetőség
-   Repeat purchase potenciál
-   Magyar kereslet
-   Verseny

Agent: Profit Filter Agent

Output: shortlist.json

------------------------------------------------------------------------

# 🔹 FÁZIS 5 -- Shortlist

Csak a 7.5 feletti pontszámú termékek maradnak.

Claude feladata:

-   Top 5 lista
-   Rövid indoklás
-   Célcsoport
-   Landing hook

------------------------------------------------------------------------

# 🧠 Miért jó ez a rendszer?

-   Manuális indítás
-   Átlátható
-   Nincs AI API költség
-   Ingyenes adatforrások
-   Landing-first logika
-   Repeat optimalizált
-   3--5 nap alatt összerakható

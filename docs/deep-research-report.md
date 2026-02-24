# Kézzel indított, fájl‑alapú „product hunter” MVP Claude Code‑ban magyar piacra

## Executive summary

Ez a vázlat egy **napok alatt beüzemelhető** (nem hetek), **kézzel indított**, fájl‑alapú „product hunter” MVP-t ír le, amelyben minden fázis külön kezelhető, és a fázisok között az átadás **artefaktokkal** (JSON/CSV/Markdown + screenshotok) történik. A cél nem a tökéletes automatizáció, hanem egy **gyors, reprodukálható pipeline**, amely 50–150 jelöltből 48–72 órás validációra eljut **top 1–3** ötletig.

A Claude Code ehhez jó illeszkedés, mert: (1) projektmemóriával (`CLAUDE.md`, `.claude/rules`) standardizálható a viselkedés, (2) a **skills** rendszerrel minden fázis kézzel indítható **/skill-name** parancsként, (3) a **Chrome-integrációval** (beta) valós böngészési műveletek végezhetők, látható böngészőablakban. citeturn7view0turn7view1turn0search1  

**Hiányzó bemenetek (a kérés szerint “nincs megadva”):** költségkeret: **nincs megadva**; induló csatorna (webshop vs piactér): **nincs megadva**; preferált kategóriák: **nincs megadva**.

## Tervezési elvek és fázis-flow

A rendszer két alapelve:  
1) **Szigorú artefakt‑fegyelem**: minden fázis olvas *előző* fájlokat, és ír *új* fájlokat (nem „emlékezetből” dolgozik).  
2) **Minimál eszközök**: ahol nincs stabil/hivatalos API, ott **Chrome‑os kézi export + evidence** (screenshot/link/CSV), és csak később jöhet a programozott integráció.

A Claude Code skills (SKILL.md) lényege, hogy reusable workflow‑kat csomagolsz, és a Claude **automatikusan vagy kézzel** (`/skill-name`) használja őket; a régi `.claude/commands` jellegű slash parancsok is a skills mintába olvadtak. citeturn7view1turn2search0  

### Fázisok áttekintése (mermaid)

```mermaid
flowchart TD
  A[Ötletlista: 50–150 jelölt] --> B[Trend check: Google Trends]
  B --> C[Keyword check: Keyword Planner / Ads API]
  C --> D[Market scan: HU piacterek + ár/USP mintavétel]
  D --> E[Scorecard: gyors rangsor + STOP zászlók]
  E --> F[Validation pack: landing + kreatív + KPI terv]
  F --> G[Report: Go / No-go / Pivot memo]
```

**Megjegyzés (vizuálok):** a Google Trends példa‑grafikonokat később érdemes beilleszteni: CSV export → lokális Python plot → `reports/charts/*.png`. A Trends export és hivatkozás funkciót a Google hivatalosan dokumentálja. citeturn1search3  

## Projekt repo struktúra és minimál Claude Code setup

### Ajánlott repo-struktúra (MVP)

```text
product-hunter/
  CLAUDE.md
  .claude/
    CLAUDE.md                  # opcionális: project memory itt (ha így preferálod)
    rules/
      00-output-contract.md     # input/output fájlszerződés, naming convention
      10-stoplist.md            # “STOP” kategóriák (logisztika/jog/claim)
      20-source-policy.md       # scraping kerülése + evidence kötelező
    skills/
      ideas/SKILL.md
      trends/SKILL.md
      keywords/SKILL.md
      market_scan/SKILL.md
      score/SKILL.md
      validate/SKILL.md
      report/SKILL.md
  data/
    candidates.jsonl
    trends.csv
    keywords.csv
    market_scan.csv
    scorecard.csv
  evidence/
    trends_exports/
    screenshots/
    links/
  reports/
    ideas.md
    trends.md
    keywords.md
    market_scan.md
    shortlist.md
    validation_plan.md
    decision_memo.md
  scripts/
    plot_trends.py
    normalize_csv.py
  landing/
    index.html                  # vagy csak link a builderhez
  sqlite/
    hunter.db                   # opcionális (ha kell), vagy maradjon JSON/CSV
```

### Minimál setup lépések Claude Code-ban (nem prompt, csak lépések)

1) **Repo létrehozása + Git init** (biztonsági visszagörgetéshez ez már MVP-ben is hasznos).  
2) **Projektmemória beállítása**: `CLAUDE.md` vagy `.claude/CLAUDE.md` – a Claude Code hierarchiát és a `.claude/rules/*.md` moduláris szabályokat hivatalosan kezeli. citeturn7view0  
3) **Skills mappák létrehozása**: minden fázisnak egy skill, amely leírja: cél, input fájlok, output fájlok, és a bizonyíték‑követelmény. A skills dokumentáció szerint a `SKILL.md` hozza létre a skill-t, amely `/skill-name` paranccsal futtatható. citeturn7view1  
4) **Chrome mód (ha kell adatgyűjtéshez)**: a Claude Code CLI támogatja a böngésző‑automatizálást a Claude in Chrome extensionnel; a műveletek látható böngészőablakban futnak, megosztott login állapottal. citeturn0search1turn1search5  
5) **(Opcionális) MCP korlátozás**: MVP-ben javasolt default „minimál MCP”, és allowlist/denylist alapú kontroll, amit a Claude Code MCP dokumentáció támogat. citeturn7view3  
6) **Kimeneti szerződés**: `.claude/rules/00-output-contract.md` rögzítse: minden fázis írjon `data/*` + `reports/*`, és ha böngészés történik, `evidence/*` is kötelező.

A Claude Code CLI parancsok és a `claude mcp` konfiguráció a CLI reference-ben szerepel. citeturn7view2  

## Fázisonkénti minimál implementációs terv és artefaktok

Az alábbi táblában minden fázisnál: cél, minimál input, output (JSON/CSV/MD), javasolt ingyenes eszköz/API, opcionális MCP, és mikor indokolt a Chrome.

### Minimal fázis-terv (MVP táblázat)

| Fázis | Cél | Minimál input | Output (kötelező) | Ingyenes eszköz/API | Opcionális MCP | Chrome mikor kell |
|---|---|---|---|---|---|---|
| Idea generation | 50–150 jelölt gyors előállítása + seed HU kulcsszavak | `.claude/rules/*` | `data/candidates.jsonl` + `reports/ideas.md` | nincs kötelező külső eszköz | nem kell | nem |
| Trend check | szezon/hype/stabil jel azonosítása | `candidates.jsonl` | `data/trends.csv` + `evidence/trends_exports/*` + `reports/trends.md` | Google Trends (UI export) citeturn1search3turn0search3 | nem kell | **igen**, ha export/screenshot kell |
| Keyword check | “harder” keresleti jel + intent klaszterek | `trends.csv` (shortlist) | `data/keywords.csv` + `reports/keywords.md` | Keyword Planner (UI), opcionálisan Ads API citeturn5search2turn2search2 | nem kell | **igen**, ha UI-ból exportálsz |
| Market scan | ár/USP/verseny gyors mintavétel HU piactereken | shortlist + seed kifejezések | `data/market_scan.csv` + `evidence/screenshots/*` + `reports/market_scan.md` | eMAG publikus listing + kézi böngészés; Jófogás/Vatera kézi mintavétel citeturn4search1turn3view1turn4search2 | nem kell | **igen**, mert “evidence pack” kell |
| Scoring | top 10/3 rangsor + STOP zászlók | trends + keywords + market scan | `data/scorecard.csv` + `reports/shortlist.md` | lokális Python/SQLite | nem kell | nem |
| Validation | 48–72h tesztcsomag landing+ads, min KPI | shortlist | `reports/validation_plan.md` + `landing/*` + `creatives/*` | landing builder (Carrd/Unbounce vagy statikus HTML) | nem kell | opcionális (builder UI miatt) |
| Report | Go/No-go/Pivot memo + következő lépések | validációs eredmények (te beírod) | `reports/decision_memo.md` | lokális | nem kell | nem |

**Két fontos gyakorlati pont:**
- A Google Trends adat **relatív és normalizált** (0–100), ezért trend‑szűrésre jó, abszolút keresleti döntésre önmagában nem. citeturn0search3turn1search3  
- A Keyword Planner használatánál előfordul, hogy a részletes volumen‑adatokhoz állapot‑/fiókbeállítás (pl. számlázási információ) kell; ezt a Google Ads Help is jelzi. citeturn5search2turn2search2  

## Ingyenes külső API-k és eszközök listája, limitjeik és HU-specifikus buktatók

Az MVP célhoz a legtöbb esetben elég a **UI export + CSV**, de ha később automatizálnád, ezek a leggyakoribb (ingyenesen induló) API-k.

### API/Tool lista (gyors primer jegyzetekkel)

- **Google Trends (UI export)**: CSV export és hivatkozás/idézés hivatalosan támogatott; MVP-ben ez a legstabilabb, mert nincs elsődleges publikus “Trends API”. citeturn1search3turn1search0  
- **Pytrends (nem hivatalos)**: gyors lehet, de gyakori a **429 (rate limiting)** nagyobb batch-eknél; MVP-ben csak óvatosan, kis listára, vagy inkább UI export. citeturn2search1turn2search9  
- **Google Ads API (Keyword Planning)**: automatizált kulcsszóötletek és historikus metrikák; a quota/limits oldalak szerint az API többféle kvótát kezel (napi és request‑típus), és a Basic access fejlesztői tokenhez pl. **15 000 művelet/nap** tartozhat. citeturn2search2turn2search10turn2search20  
- **YouTube Data API**: default **10 000 quota unit/nap**; kvóta bővítéshez compliance audit szükséges. MVP-ben érdemes kevés lekérdezést futtatni és cache-elni. citeturn0search3turn0search7  
- **Reddit Data API**: hivatalos Reddit tájékoztatás szerint free tierben **100 query/perc OAuth client id‑nként**; OAuth nélküli forgalom korlátozottabb. citeturn4search8turn4search4  
- **eMAG Marketplace API**: elsősorban **eladói integrációra** (termékek/offerek feltöltése, rendelések kezelése), nem versenytárs‑felderítésre; MVP-ben a publikus listingek kézi mintavétele + evidence gyorsabb. citeturn4search1turn4search13  
- **Jófogás / Vatera**: MVP-ben **kézi mintavétel** (link + screenshot + ársáv) ajánlott. A Jófogás felhasználási feltételei a weboldal és adatbázis felhasználását “nem kereskedelmi jellegű magáncélokra” korlátozzák, ezért a gépi scrapinget érdemes kerülni. citeturn3view1  

**HU‑specifikus caveat (piaci):** a magyar e‑kereskedelmi versenyben a globális szereplők és az importnyomás erős, ezért a pipeline-ban már korán számolni kell az árverseny és a szolgáltatási differenciálás (szállítás, bizalom) szükségességével. citeturn5search3turn5search11  

## Minimál tech stack és operációs workflow

### Minimál tech stack (MVP)

- Claude Code (fő “orkesztrátor”): fájl‑műveletek, parancsfuttatás, skills, opcionálisan Chrome. citeturn2search8turn7view1turn0search1  
- Git (verziókövetés, visszagörgetés).  
- Lokális Python script(ek) (CSV normalizálás, egyszerű plotting).  
- Tárolás: **JSONL/CSV** (alapértelmezett) + opcionális SQLite (`sqlite/hunter.db`).  
- Landing: statikus HTML `landing/index.html` vagy egy egyszerű builder (Carrd/Unbounce jelleg), a validáció gyorsasága miatt.

### Működési modell: kézi indítás + artefakt átadás

A javasolt operáció:  
- Te indítod a fázist: `/ideas`, `/trends`, `/keywords`…  
- A skill **mindig** ugyanazt teszi: (1) beolvassa az előző fázis fájljait, (2) új fájlokat ír a megadott helyre, (3) létrehoz/kitölt egy rövid `reports/*.md` összefoglalót.  
- Böngészős fázisoknál a skill a `evidence/` alá teszi a CSV exportot / screenshotokat, hogy később auditálható legyen.

Ehhez kulcs a Claude Code memória‑rendszere és `.claude/rules` szabályok használata, ami a hivatalos memória dokumentációban szerepel. citeturn7view0  

**Későbbi gyorsítás (opcionális):** használhatsz hooks-ot bizonyos “automatizmusokra” (például minden `data/*.csv` után futtass schema-validátort), de MVP-ben ez nem kötelező. A Claude Code hooks koncepcióját és konfigurációját a docs részletezi. citeturn6search1turn6search3  

## Biztonság és megfelelőségi minimum

### MCP és „least privilege” alap

MVP-ben javasolt:  
- MCP minimálra fogása (ha egyáltalán), és ha bővíted, akkor **allowlist/denylist** alapú kontroll. A Claude Code MCP dokumentáció explicit beszél a managed configról és a allowlist/denylist opciókról. citeturn7view3  

### Scraping kerülése, evidence mappa fegyelem

- A “rapid” megoldás itt nem a scraping, hanem a **kézi mintavétel** + screenshot/link/CSV evidence.  
- Jófogás esetében különösen indokolt az óvatosság: a felhasználási feltételek a weboldal és adatbázis használatát csak nem kereskedelmi jellegű magáncélokra engedik; ezért a programozott tömeges letöltés kockázatos. citeturn3view1  

### Rövid jogi/adó jelölők a scorecardban (nem tanácsadás)

- Fogyasztói online értékesítésnél a tájékoztatási és elállási kereteket a 45/2014. kormányrendelet részletezi; ezért a product hunterben érdemes egy „consumer compliance” STOP/figyelmeztető flag. citeturn5search2  
- Fizikai termékeknél EU szinten az általános termékbiztonsági rendelet (EU 2023/988, GPSR) alkalmazása 2024.12.13-tól releváns; ezt egy „GPSR/CE‑gyanús” kockázati jelzőként érdemes a pipeline elejére tenni. citeturn8view0  
- Adózási/pénzügyi oldalon (például alanyi adómentesség értékhatár) a NAV hivatalos tájékoztatói az irányadók; MVP-ben elég egy “adó státusz: nincs megadva” címke + későbbi döntési lépés. citeturn5search1  

## Első napos checklist az MVP beindításához

Az alábbi lista célja, hogy **1 nap alatt** eljuss oda, hogy az első “/ideas → /trends” futás már artefaktokat termel.

1) Repo létrehozása (Git init), mappa‑struktúra felvétele (`data/`, `evidence/`, `reports/`, `.claude/skills/`, `.claude/rules/`).  
2) `CLAUDE.md` és `.claude/rules/*.md` megírása: output‑szerződés, stoplista, forráshigiénia. citeturn7view0  
3) 7 skill váz létrehozása (`ideas`, `trends`, `keywords`, `market_scan`, `score`, `validate`, `report`) – mindegyikben rögzítve: input fájlok, output fájlok, evidence elvárás. citeturn7view1  
4) Chrome integráció ellenőrzése (ha Trends/Planner böngészést kérsz): extension telepítése és `--chrome` mód kipróbálása egy non‑kritikus oldallal. citeturn0search1turn0search14  
5) `data/schemas.md` vagy hasonló: `candidates.jsonl` és `scorecard.csv` mezők rögzítése (stabil feldolgozáshoz).  
6) „Dry run”: `/ideas` futtatás → ellenőrzés, hogy `data/candidates.jsonl` és `reports/ideas.md` létrejött‑e.  
7) Trends próba: 5 jelöltön kézi export → `evidence/trends_exports/` + `data/trends.csv` + `reports/trends.md`. citeturn1search3turn0search3  
8) (Későbbi vizuál) `scripts/plot_trends.py` placeholder: a következő iterációban 4 HU kulcsszóra Trends grafikonok (CSV-ből) a reportba.

**Következő, kért vizuál lépés (később):** a Google Trends példa‑grafikonokat a kiválasztott 4 HU kulcsszóra (például „mosóparfüm”, „autóillatosító”, „aroma diffúzor”, „vágódeszka”) exportálod, és a repo‑ban a plot script képeket generál a `reports/charts/` alá. A CSV exportot a Google Trends help dokumentálja. citeturn1search3
const Database = require('better-sqlite3');
const path = require('path');
const ScoringEngine = require('../../src/scoring/scorer');

const DB_PATH = path.join(__dirname, '..', 'product-hunter.db');
const db = new Database(DB_PATH);
db.pragma('foreign_keys = ON');

// --- 10 realisztikus demo termék ---
const demoProducts = [
    {
        name: 'Napelemes kerti szúnyogriasztó lámpa',
        nameOriginal: 'Solar Mosquito Killer Garden Lamp',
        category: 'Kert & Szabadtér',
        description: 'UV fénnyel működő, napelemes szúnyogriasztó kerti lámpa. Vízálló, töltés nélkül működik. Kétfunkciós: világít és riaszt.',
        imageUrl: '',
        sourcingPriceMin: 4.5,
        sourcingPriceMax: 7.0,
        shippingCost: 2.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Solar-Mosquito-Killer-Lamp_1600456789.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '15-25 nap',
        recommendedPriceHuf: 8900,
        marginPercent: 72,
        whyGood: 'Nyári szezonális termék, magas kereslet. Napelemes = zöld marketing szög. Magyarországon kevés hasonló, profi megjelenésű termék érhető el. Ajándéknak is kiváló.',
        risks: 'Szezonális (márc-szept). Télen eladás minimális. UV LED élettartam kérdéses olcsóbb gyártóknál.',
        competitorsHuWebshops: 'Hasonló napelemes lámpák 3-4 webshopban, de riasztó funkcióval alig. Árak: 4900-7900 Ft (alap verzió).',
        competitorsTemu: 'Alap napelemes lámpa elérhető Temu-n ~2500 Ft, de szúnyogriasztó kombi NINCS.',
        competitorsHuAds: '1-2 magyar hirdetés (csak alap napelemes lámpa, riasztó nélkül).',
        tags: 'Szezonális,Kert,Napelemes,Alacsony MOQ',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://amazon.com/dp/example1',
        scores: {
            margin: { score: 85, reasoning: 'Beszerzés ~$6 + $2.5 szállítás ≈ 3300 Ft. Eladás: 8900 Ft. Árrés ~63%.' },
            huGap: { score: 88, reasoning: 'Napelemes + szúnyogriasztó kombináció szinte nem létezik a magyar piacon.' },
            trendGlobal: { score: 78, reasoning: 'Amazon US Best Seller a "Patio" kategóriában. Google Trends stabil, szezonális csúcs nyáron.' },
            huSocialSaturation: { score: 85, reasoning: 'Magyarul szinte nincs hirdetés erre a kombi termékre.' },
            temuAvailability: { score: 80, reasoning: 'Temu-n nincs ilyen kombináció, csak alap napelemes lámpa.' },
            viralPotential: { score: 70, reasoning: 'Működés közben videózható (UV fény + szúnyogok), de nem extrém WOW-faktor.' },
            sourcing: { score: 90, reasoning: 'Alibaba-n sok gyártó, MOQ 10 db, EU raktár is elérhető.' },
            returnRisk: { score: 85, reasoning: 'Kültéri dekor/funkcionális termék, méret nem releváns. Minimális visszaküldés.' },
            legal: { score: 75, reasoning: 'CE jelölés szükséges (elektromos termék), de UV LED alacsony kockázatú.' }
        }
    },
    {
        name: 'Mágneses lebegő virágcserép',
        nameOriginal: 'Magnetic Levitating Plant Pot',
        category: 'Lakásdekor',
        description: 'Elektromágneses technológiával lebegő virágcserép. LED világítással, 360°-ban forog. Művirághoz vagy kis pozsgáshoz.',
        imageUrl: '',
        sourcingPriceMin: 12,
        sourcingPriceMax: 18,
        shippingCost: 4,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Magnetic-Levitation-Flower-Pot_1600567890.html',
        sourcingPlatform: 'Alibaba',
        moq: 5,
        shippingDays: '20-30 nap',
        recommendedPriceHuf: 19900,
        marginPercent: 68,
        whyGood: 'Extrém WOW-faktor, TikTok-on milliós nézettségek. Ajándéknak tökéletes. Magyar piacon alig elérhető, csak 1-2 import webshopban drágán.',
        risks: 'Törékeny, szállítás közben sérülhet. A lebegtetés beállítása trükkös lehet, magas customer support igény.',
        competitorsHuWebshops: 'Alza.hu-n nincs. 1-2 kisebb webshopban 24900-34900 Ft áron.',
        competitorsTemu: 'Temu-n elérhető ~8000-12000 Ft, de a magyar vásárlók nagy része nem rendel Temu-ról.',
        competitorsHuAds: '0-1 magyar hirdetés, szinte szűz piac.',
        tags: 'TikTok trend,Lakásdekor,WOW-faktor,Ajándék',
        sourceRefs: 'tiktok_article,amazon_us',
        sourceUrl: 'https://tiktok.com/trending/levitating-pot',
        scores: {
            margin: { score: 78, reasoning: 'Beszerzés ~$15 + $4 szállítás ≈ 7400 Ft. Eladás: 19900 Ft. Árrés ~63%.' },
            huGap: { score: 90, reasoning: 'Magyar webshopokban szinte nem kapható, 1-2 drága import.' },
            trendGlobal: { score: 92, reasoning: 'TikTok-on 50M+ megtekintés, Amazon US top 100 dekor.' },
            huSocialSaturation: { score: 92, reasoning: 'Nulla magyar hirdetés, teljesen szűz piac.' },
            temuAvailability: { score: 45, reasoning: 'Temu-n elérhető, de a legtöbb magyar vásárló nem használja.' },
            viralPotential: { score: 98, reasoning: 'Lebegő virágcserép = instant WOW, tökéletes videó anyag.' },
            sourcing: { score: 80, reasoning: 'MOQ 5 db, több Alibaba gyártó. Törékeny, csomagolás fontos.' },
            returnRisk: { score: 60, reasoning: 'Törékeny, ha nem működik a lebegtetés, visszaküldik.' },
            legal: { score: 70, reasoning: 'CE jelölés kell (elektromágneses eszköz).' }
        }
    },
    {
        name: 'Smart mini projektor kulcstartó',
        nameOriginal: 'Mini LED Projector Keychain',
        category: 'Gadget',
        description: 'Zseb méretű LED projektor, ami bármilyen képet/logót vetít. Egyedi ajándék, reklámeszköz, party kellék.',
        imageUrl: '',
        sourcingPriceMin: 2.5,
        sourcingPriceMax: 4.0,
        shippingCost: 1.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Custom-Logo-LED-Projector-Keychain_1600345678.html',
        sourcingPlatform: 'AliExpress',
        moq: 50,
        shippingDays: '15-20 nap',
        recommendedPriceHuf: 4900,
        marginPercent: 75,
        whyGood: 'Rendkívül alacsony beszerzési ár, magas árrés. Egyedi logóval céges ajándéknak is. Impulzusvásárlás jellegű termék.',
        risks: 'Alacsony perceived value, ha nem jól pozicionálod. Elemcsere szükséges.',
        competitorsHuWebshops: 'Nem kapható magyar webshopban ilyen formában.',
        competitorsTemu: 'Temu-n hasonló ~800-1200 Ft, de nem egyedi logóval.',
        competitorsHuAds: 'Nincs magyar hirdetés.',
        tags: 'Gadget,Alacsony költség,Impulzusvásárlás,Céges ajándék',
        sourceRefs: 'aliexpress_trending',
        sourceUrl: 'https://aliexpress.com/item/example3.html',
        scores: {
            margin: { score: 92, reasoning: 'Beszerzés ~$3 + $1.5 ≈ 1750 Ft. Eladás: 4900 Ft. Árrés ~64%.' },
            huGap: { score: 95, reasoning: 'Magyar piacon egyáltalán nem kapható.' },
            trendGlobal: { score: 60, reasoning: 'Stabil kereslet, de nem top trendi. Party/ajándék szegmens.' },
            huSocialSaturation: { score: 95, reasoning: 'Nulla magyar jelenlét.' },
            temuAvailability: { score: 55, reasoning: 'Alap verzió elérhető Temu-n, de egyedi logós nem.' },
            viralPotential: { score: 65, reasoning: 'Jó videó anyag (sötétben vetít), de nem extrém.' },
            sourcing: { score: 85, reasoning: 'Rengeteg gyártó, alacsony ár. MOQ 50 db kezelhető.' },
            returnRisk: { score: 90, reasoning: 'Olcsó, kis méretű, ritkán küldik vissza.' },
            legal: { score: 90, reasoning: 'Nincs különösebb engedélyezési igény, CE elegendő.' }
        }
    },
    {
        name: 'Automata kutyaitató szökőkút',
        nameOriginal: 'Automatic Pet Water Fountain',
        category: 'Kisállat',
        description: '2.5L-es automata szűrős ivókút kutyáknak és macskáknak. Csendes motor, szénszűrő, BPA-mentes anyag.',
        imageUrl: '',
        sourcingPriceMin: 7,
        sourcingPriceMax: 11,
        shippingCost: 3.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Pet-Water-Fountain-2-5L_1600678901.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 12900,
        marginPercent: 65,
        whyGood: 'Kisállat piac folyamatosan nő Magyarországon. Egészségtudatos gazdik célcsoport. Szűrőbetét = visszatérő vásárlás (upsell).',
        risks: 'Magyar piacon már léteznek hasonlók. Ár-verseny erős. Szállítás közben szivároghat.',
        competitorsHuWebshops: 'Több webshopban elérhető (Zooplus, FressPnapf): 8900-16900 Ft. Elég telített.',
        competitorsTemu: 'Temu-n több változat elérhető 4000-7000 Ft áron.',
        competitorsHuAds: '8-10 magyar hirdetés fut folyamatosan.',
        tags: 'Kisállat,Egészség,Visszatérő vásárlás',
        sourceRefs: 'amazon_us,google_trends',
        sourceUrl: 'https://amazon.com/dp/example4',
        scores: {
            margin: { score: 65, reasoning: 'Beszerzés ~$9 + $3.5 ≈ 4875 Ft. Eladás: 12900 Ft. Árrés ~62%, de árverseny nyomja.' },
            huGap: { score: 25, reasoning: 'Több magyar webshopban és Temu-n is elérhető. Telített piac.' },
            trendGlobal: { score: 75, reasoning: 'Folyamatosan népszerű termékkategória, stabil kereslet.' },
            huSocialSaturation: { score: 20, reasoning: 'Sok magyar hirdetés, telített a social media is.' },
            temuAvailability: { score: 15, reasoning: 'Könnyen rendelhető Temu-ról, alacsony áron.' },
            viralPotential: { score: 50, reasoning: 'Kisállat tartalom mindig népszerű, de a termék maga nem WOW.' },
            sourcing: { score: 80, reasoning: 'Sok gyártó, alacsony MOQ.' },
            returnRisk: { score: 55, reasoning: 'Szivárgás, motor zajosság miatti visszaküldés előfordul.' },
            legal: { score: 85, reasoning: 'Élelmiszeripari szabványok kellenek (BPA-mentes), de nem bonyolult.' }
        }
    },
    {
        name: 'Hordozható mini lézergravírozó',
        nameOriginal: 'Portable Mini Laser Engraver',
        category: 'Szerszám & DIY',
        description: 'Kompakt lézergravírozó fa, bőr, papír anyagokra. Bluetooth-os, appból vezérelhető. Személyre szabott ajándékok készítéséhez.',
        imageUrl: '',
        sourcingPriceMin: 35,
        sourcingPriceMax: 55,
        shippingCost: 8,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Mini-Laser-Engraving-Machine-Portable_1600789012.html',
        sourcingPlatform: 'Alibaba',
        moq: 2,
        shippingDays: '20-35 nap',
        recommendedPriceHuf: 44900,
        marginPercent: 58,
        whyGood: 'DIY & maker kultúra növekszik. Személyre szabott ajándék trend erős. Magyarországon még kevés ilyen hordozható verzió.',
        risks: 'Magas beszerzési ár = nagyobb kockázat. Lézerbiztonsági szabályok. Vevőszolgálat igényes (beállítás segítség).',
        competitorsHuWebshops: 'Alza.hu-n drágább, professzionális változatok. Hordozható mini verzió nincs.',
        competitorsTemu: 'Temu-n elérhető hasonló 15000-25000 Ft áron.',
        competitorsHuAds: '2-3 magyar hirdetés, de drágább, professzionális gépekre.',
        tags: 'DIY,Maker,Személyre szabott,Premium',
        sourceRefs: 'kickstarter,amazon_us',
        sourceUrl: 'https://kickstarter.com/projects/example5',
        scores: {
            margin: { score: 55, reasoning: 'Beszerzés ~$45 + $8 ≈ 20670 Ft. Eladás: 44900 Ft. Árrés ~54%.' },
            huGap: { score: 72, reasoning: 'Hordozható mini verzió nem kapható. Profi gépek vannak, de más árkategória.' },
            trendGlobal: { score: 82, reasoning: 'Kickstarter sikertörténet, Amazon US emelkedő trend.' },
            huSocialSaturation: { score: 75, reasoning: 'Kevés magyar hirdetés, a kategória még nincs kihasználva.' },
            temuAvailability: { score: 35, reasoning: 'Temu-n elérhető olcsóbban, ami szűkíti az árrést.' },
            viralPotential: { score: 85, reasoning: 'A gravírozási folyamat videója rendkívül népszerű (ASMR + DIY).' },
            sourcing: { score: 70, reasoning: 'MOQ alacsony (2 db), de magas egységár és szállítási költség.' },
            returnRisk: { score: 45, reasoning: 'Technikai termék, ha nem tudják beállítani, visszaküldik. Szoftver kompatibilitás.' },
            legal: { score: 40, reasoning: 'Lézerbiztonsági besorolás (Class 1-2), CE szükséges. Használati útmutató kötelező.' }
        }
    },
    {
        name: 'LED-es zuhanyfej hőmérséklet-kijelzővel',
        nameOriginal: 'LED Shower Head with Temperature Display',
        category: 'Fürdőszoba',
        description: 'Öntápláló LED zuhanyfej, ami színváltással és digitális kijelzővel mutatja a víz hőmérsékletét. Univerzális csatlakozó.',
        imageUrl: '',
        sourcingPriceMin: 5,
        sourcingPriceMax: 9,
        shippingCost: 2.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/LED-Temperature-Display-Shower-Head_1600890123.html',
        sourcingPlatform: 'AliExpress',
        moq: 10,
        shippingDays: '15-25 nap',
        recommendedPriceHuf: 9900,
        marginPercent: 70,
        whyGood: 'Vizuálisan látványos termék (LED szín + kijelző). Gyerekeseknek és időseknek is hasznos (égésvédelem). Magyar piacon kevés a digitális kijelzős.',
        risks: 'Vízkő lerakódás a szenzornál. Kompatibilitási problémák régi csaptelepekkel.',
        competitorsHuWebshops: 'LED zuhanyfej alap verzió kapható 5-6 helyen (3900-6900 Ft), de hőmérséklet-kijelzős NINCS.',
        competitorsTemu: 'Alap LED zuhanyfej Temu-n ~2000 Ft, digitális kijelzős ritkább.',
        competitorsHuAds: '3-4 magyar hirdetés (alap LED, nem digitális kijelzős).',
        tags: 'Fürdőszoba,LED,Smart Home,Családbarát',
        sourceRefs: 'amazon_us,tiktok_article',
        sourceUrl: 'https://amazon.com/dp/example6',
        scores: {
            margin: { score: 82, reasoning: 'Beszerzés ~$7 + $2.5 ≈ 3705 Ft. Eladás: 9900 Ft. Árrés ~63%.' },
            huGap: { score: 78, reasoning: 'Alap LED zuhanyfej létezik, de digitális hőmérő kijelzős verzió nem kapható.' },
            trendGlobal: { score: 70, reasoning: 'Stabil kereslet, TikTok-on is felkapott.' },
            huSocialSaturation: { score: 72, reasoning: 'Alap LED verzióra vannak hirdetések, de a prémium digitális verzióra nem.' },
            temuAvailability: { score: 60, reasoning: 'Digitális kijelzős verzió ritkán elérhető Temu-n.' },
            viralPotential: { score: 80, reasoning: 'LED szín + digitális kijelző = jó videó anyag (before/after).' },
            sourcing: { score: 88, reasoning: 'Sok gyártó, alacsony MOQ, könnyű szállítás (kis méret).' },
            returnRisk: { score: 65, reasoning: 'Kompatibilitási problémák lehetnek, de univerzális csatlakozó segít.' },
            legal: { score: 80, reasoning: 'Vízvezeték szabvány (CE), de nem bonyolult.' }
        }
    },
    {
        name: 'Összehajtható laptop állvány ventilátorral',
        nameOriginal: 'Foldable Laptop Stand with Cooling Fan',
        category: 'Iroda & Tech',
        description: 'Alumínium összecsukható laptop állvány, beépített USB ventilátorral. Állítható magasság és szög. 10-17" laptopokhoz.',
        imageUrl: '',
        sourcingPriceMin: 8,
        sourcingPriceMax: 14,
        shippingCost: 3,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Foldable-Laptop-Stand-Cooling-Fan_1600901234.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 14900,
        marginPercent: 66,
        whyGood: 'Home office trend továbbra is erős. Ergonomikus irodai kiegészítők iránt nő a kereslet. Ventilátoros verzió prémium pozicionálás.',
        risks: 'Erős verseny a kategóriában. Nehéz kitűnni. Ventilátor zajossága panasz lehet.',
        competitorsHuWebshops: 'Alza, eMAG, MediaMarkt: 5900-12900 Ft (ventilátoros: 9900-18900 Ft). Erős verseny.',
        competitorsTemu: 'Temu-n sok hasonló 3000-6000 Ft áron.',
        competitorsHuAds: '10+ magyar hirdetés, erősen telített piac.',
        tags: 'Iroda,Home Office,Tech,Ergonómia',
        sourceRefs: 'amazon_us,google_trends',
        sourceUrl: 'https://amazon.com/dp/example7',
        scores: {
            margin: { score: 62, reasoning: 'Beszerzés ~$11 + $3 ≈ 5460 Ft. Eladás: 14900 Ft. Árrés ~63%, de erős árverseny.' },
            huGap: { score: 15, reasoning: 'Minden nagy magyar webshopban kapható. Teljesen telített.' },
            trendGlobal: { score: 68, reasoning: 'Stabil, de nem növekvő trend. Home office normalizálódott.' },
            huSocialSaturation: { score: 10, reasoning: 'Rengeteg magyar hirdetés fut.' },
            temuAvailability: { score: 10, reasoning: 'Temu-n tucatjával elérhető, olcsón.' },
            viralPotential: { score: 30, reasoning: 'Funkcionális termék, nem különösebben videó-barát.' },
            sourcing: { score: 85, reasoning: 'Sok gyártó, normál MOQ.' },
            returnRisk: { score: 60, reasoning: 'Ventilátorzaj, nem stabil állás – visszaküldési ok.' },
            legal: { score: 90, reasoning: 'Nincs különösebb engedélyezési igény.' }
        }
    },
    {
        name: 'Illóolajos autó diffúzor',
        nameOriginal: 'Car Essential Oil Diffuser USB',
        category: 'Autós kiegészítő',
        description: 'USB-s ultrahangos autós illatosító/párologtató. Állítható intenzitás, hangulatfény, 100ml tartály. Csendes működés.',
        imageUrl: '',
        sourcingPriceMin: 3.5,
        sourcingPriceMax: 6.0,
        shippingCost: 2,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Car-USB-Essential-Oil-Diffuser_1600012345.html',
        sourcingPlatform: 'AliExpress',
        moq: 30,
        shippingDays: '15-22 nap',
        recommendedPriceHuf: 7900,
        marginPercent: 73,
        whyGood: 'Wellness + autó kombináció. Illóolajak népszerűsége nő. Upsell lehetőség olajokkal. Magyar piacon alul reprezentált a minőségi autós diffúzor.',
        risks: 'Olcsó autós illatosítók erős versenye. Az illóolaj kifolyhat mozgás közben.',
        competitorsHuWebshops: 'Alap autós illatosítók mindenhol kaphatók. USB diffúzor: 2-3 webshopban, 5900-9900 Ft.',
        competitorsTemu: 'Hasonló termékek Temu-n 1500-3000 Ft. Könnyen elérhető.',
        competitorsHuAds: '4-5 magyar hirdetés autós illatosítókra, de nem diffúzor típusra.',
        tags: 'Autó,Wellness,USB,Upsell',
        sourceRefs: 'aliexpress_trending,tiktok_article',
        sourceUrl: 'https://aliexpress.com/item/example8.html',
        scores: {
            margin: { score: 88, reasoning: 'Beszerzés ~$5 + $2 ≈ 2730 Ft. Eladás: 7900 Ft. Árrés ~65%.' },
            huGap: { score: 62, reasoning: 'Alap illatosítók vannak, de USB diffúzor kategória kevésbé telített.' },
            trendGlobal: { score: 72, reasoning: 'Wellness trend növekvő, autós szegmens stabil.' },
            huSocialSaturation: { score: 65, reasoning: 'Néhány hirdetés van, de a diffúzor típusra kevés.' },
            temuAvailability: { score: 30, reasoning: 'Temu-n könnyen elérhető, olcsón.' },
            viralPotential: { score: 60, reasoning: 'Páraeffekt videó jó, de nem extrém WOW.' },
            sourcing: { score: 85, reasoning: 'Rengeteg gyártó, alacsony ár, normál MOQ.' },
            returnRisk: { score: 70, reasoning: 'Kifolyásveszély, de ha jó a tömítés, minimális.' },
            legal: { score: 85, reasoning: 'CE elegendő, nincs speciális engedély.' }
        }
    },
    {
        name: 'Okos testtartás-korrektor vibrációval',
        nameOriginal: 'Smart Posture Corrector with Vibration',
        category: 'Egészség & Fitness',
        description: 'Hordható testtartás-korrektor szenzorral, ami vibrációval jelez rossz testtartásnál. Bluetooth app, napi statisztika.',
        imageUrl: '',
        sourcingPriceMin: 8,
        sourcingPriceMax: 15,
        shippingCost: 3,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Smart-Posture-Corrector-Vibration_1600123456.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '18-30 nap',
        recommendedPriceHuf: 16900,
        marginPercent: 67,
        whyGood: 'Egészségtudatosság trendje erős. Irodai munkások célcsoport hatalmas. Okos verzió (app + vibráció) prémium pozicionálás lehetséges.',
        risks: 'Hagyományos testtartásjavítók olcsón kaphatók. Az app magyar fordítása hiányozhat. Méretezési kérdések.',
        competitorsHuWebshops: 'Hagyományos (pántos) testtartás-javítók: 2900-6900 Ft, sok webshopban. Okos (szenzoros) verzió: 1-2 helyen, 19900+ Ft.',
        competitorsTemu: 'Hagyományos pántos változat ~1500 Ft Temu-n. Okos verzió ritkább, drágább.',
        competitorsHuAds: '5-6 hirdetés a hagyományos pántosra, okos verzióra 0-1.',
        tags: 'Egészség,Smart,Iroda,Wearable',
        sourceRefs: 'kickstarter,amazon_us,tiktok_article',
        sourceUrl: 'https://amazon.com/dp/example9',
        scores: {
            margin: { score: 75, reasoning: 'Beszerzés ~$12 + $3 ≈ 5850 Ft. Eladás: 16900 Ft. Árrés ~65%.' },
            huGap: { score: 80, reasoning: 'Okos (vibrációs + app) verzió szinte nem kapható Magyarországon.' },
            trendGlobal: { score: 85, reasoning: 'Egészség + tech crossover, TikTok-on felkapott, Kickstarter sikeres projektek.' },
            huSocialSaturation: { score: 78, reasoning: 'Hagyományos pántosra vannak hirdetések, de az okos verzióra nincsenek.' },
            temuAvailability: { score: 65, reasoning: 'Okos verzió nehezebben elérhető Temu-n.' },
            viralPotential: { score: 82, reasoning: 'Before/after testtartás videó + vibráció demonstráció = jó tartalom.' },
            sourcing: { score: 75, reasoning: 'Alibaba-n elérhető, de az app minősége gyártónként változó.' },
            returnRisk: { score: 50, reasoning: 'Méretezési probléma, app kompatibilitás – közepes visszaküldési ráta.' },
            legal: { score: 65, reasoning: 'Wearable eszköz, CE szükséges. Nem orvostechnikai, de határeset.' }
        }
    },
    {
        name: 'Szilikon összecsukható konyhai tölcsér szett',
        nameOriginal: 'Collapsible Silicone Funnel Set',
        category: 'Konyha',
        description: '3 darabos összecsukható szilikon tölcsér készlet. Élelmiszeripari szilikon, mosogatógép-álló. Helytakarékos tárolás.',
        imageUrl: '',
        sourcingPriceMin: 1.5,
        sourcingPriceMax: 3.0,
        shippingCost: 1.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Collapsible-Silicone-Funnel-Set_1600234567.html',
        sourcingPlatform: 'AliExpress',
        moq: 50,
        shippingDays: '12-20 nap',
        recommendedPriceHuf: 3900,
        marginPercent: 76,
        whyGood: 'Praktikus, kis méretű, impulzusvásárlás. Alacsony beszerzési ár, jó árrés. Minimalista konyhai trendbe illeszkedik.',
        risks: 'Alacsony perceived value. Nehéz premium pozicionálás. Generikus termék.',
        competitorsHuWebshops: 'Szilikon konyhai eszközök széles választékban kaphatók. Összecsukható tölcsér: 2-3 helyen, 1900-3500 Ft.',
        competitorsTemu: 'Temu-n elérhető ~600-1200 Ft. Könnyű rendelni.',
        competitorsHuAds: '1-2 hirdetés szilikon konyhai szettekre, de nem kifejezetten tölcsérre.',
        tags: 'Konyha,Praktikus,Minimalista,Olcsó',
        sourceRefs: 'amazon_us',
        sourceUrl: 'https://amazon.com/dp/example10',
        scores: {
            margin: { score: 85, reasoning: 'Beszerzés ~$2.5 + $1.5 ≈ 1560 Ft. Eladás: 3900 Ft. Árrés ~60%.' },
            huGap: { score: 40, reasoning: 'Hasonló szilikon eszközök elérhetők. Nem egyedi.' },
            trendGlobal: { score: 45, reasoning: 'Stabil, de nem trendi. Evergreen konyhai termék.' },
            huSocialSaturation: { score: 50, reasoning: 'Közepes telítettség a szilikon konyhai eszközök kategóriában.' },
            temuAvailability: { score: 15, reasoning: 'Temu-n olcsón, egyszerűen elérhető.' },
            viralPotential: { score: 35, reasoning: 'Gyakorlatias, de nem WOW-faktor. Nehéz vírusos tartalmat csinálni belőle.' },
            sourcing: { score: 95, reasoning: 'Rengeteg gyártó, minimális MOQ, gyors szállítás.' },
            returnRisk: { score: 95, reasoning: 'Szilikon, nem törékeny, méretfüggetlen. Szinte nincs visszaküldés.' },
            legal: { score: 90, reasoning: 'Élelmiszeripari szilikon tanúsítvány szükséges, de könnyen beszerezhető.' }
        }
    }
];

// --- Betöltés az adatbázisba ---

console.log('Demo adatok betöltése...\n');

// 1. Futtatás létrehozása
const insertRun = db.prepare(`
    INSERT INTO runs (status, source, product_count, notes)
    VALUES ('running', 'demo', ?, 'Demo futtatás – 10 realisztikus termék')
`);
const runResult = insertRun.run(demoProducts.length);
const runId = runResult.lastInsertRowid;
console.log(`Futtatás létrehozva (ID: ${runId})`);

// 2. Scoring Engine betöltése (közös DB kapcsolattal – elkerüli a SQLITE_BUSY hibát)
const scorer = new ScoringEngine(db);

// 3. Termékek betöltése
const insertProduct = db.prepare(`
    INSERT INTO products (
        run_id, name, name_original, category, description, image_url,
        sourcing_price_min, sourcing_price_max, sourcing_currency, shipping_cost,
        sourcing_url, sourcing_platform, moq, shipping_days,
        recommended_price_huf, margin_percent,
        why_good, risks,
        competitors_hu_webshops, competitors_temu, competitors_hu_ads,
        tags, source_refs, source_url
    ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, 'USD', ?,
        ?, ?, ?, ?,
        ?, ?,
        ?, ?,
        ?, ?, ?,
        ?, ?, ?
    )
`);

const insertAll = db.transaction(() => {
    for (const p of demoProducts) {
        const result = insertProduct.run(
            runId, p.name, p.nameOriginal, p.category, p.description, p.imageUrl || null,
            p.sourcingPriceMin, p.sourcingPriceMax, p.shippingCost,
            p.sourcingUrl, p.sourcingPlatform, p.moq, p.shippingDays,
            p.recommendedPriceHuf, p.marginPercent,
            p.whyGood, p.risks,
            p.competitorsHuWebshops, p.competitorsTemu, p.competitorsHuAds,
            p.tags, p.sourceRefs, p.sourceUrl
        );

        const productId = result.lastInsertRowid;

        // Scoring Engine-nel pontozás
        const { totalScore, rating } = scorer.scoreProduct(productId, p.scores);
        console.log(`  ${rating === 'GO' ? '🟢' : rating === 'MAYBE' ? '🟡' : '🔴'} ${p.name} → ${totalScore} pont (${rating})`);
    }
});

insertAll();

// 4. Futtatás lezárása
db.prepare(`UPDATE runs SET status = 'completed', product_count = ? WHERE id = ?`).run(demoProducts.length, runId);

console.log(`\nFuttatás lezárva. ${demoProducts.length} termék betöltve.`);

scorer.close();
db.close();
console.log('Kész!');

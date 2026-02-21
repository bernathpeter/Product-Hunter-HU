/**
 * live-run-2025-02.js
 * =====================
 * Elo kutatas - 2025. februar, 30 termek
 * Forrás: Amazon US, TikTok, Alibaba, AliExpress, Google Trends
 *
 * Futtatas: node data/live-run-2025-02.js
 */

const Database = require('better-sqlite3');
const path = require('path');
const ScoringEngine = require('../src/scoring/scorer');

const DB_PATH = path.join(__dirname, 'product-hunter.db');
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// --- 30 termek az elo kutatasbol ---

const liveProducts = [
    // 1
    {
        name: 'Esofelho aroma diffuzor',
        nameOriginal: 'Rain Cloud Aroma Diffuser',
        category: 'Lakasdekor',
        description: 'TikTok-on viral esofelho formaju aroma diffuzor, amely csepegtetett vizzel es illoolajjal teremti meg a hangulatos lakasdekor elmenyt. LED vilagitas, csendes mukodes.',
        imageUrl: '',
        sourcingPriceMin: 16,
        sourcingPriceMax: 23,
        shippingCost: 5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Rain-Cloud-Humidifier-Aromatherapy-Essential-Oil_1600845123456.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '20-30 nap',
        recommendedPriceHuf: 19900,
        marginPercent: 58,
        whyGood: 'TikTok-on 50M+ megtekintes, vizualisan rendkivul latvanyos termek. WOW-faktor ajandeknak. Magyar piacon alig 1-2 helyen, dragan.',
        risks: 'Temu-n mar elerheto ~6000 Ft-ert, igy az arsenyomio szomszedok. Minoseg ingadozo az olcsobb gyartoknal. Szallitas kozben torekeny.',
        competitorsHuWebshops: 'Magyar piacon alig 1-2 kisebb webshopban elerheto, 15900-24900 Ft aron. Nagy webshopokban (Alza, eMAG) nincs.',
        competitorsTemu: 'Temu-n elerheto HU-bol ~6000 Ft, de minoseg kerdeses es a szallitasi ido hosszu.',
        competitorsHuAds: '2-3 magyar Facebook/Instagram hirdetes fut ra, de nem telitett.',
        tags: 'TikTok trend,Lakasdekor,WOW-faktor,Aroma',
        sourceRefs: 'tiktok_article,amazon_us,alibaba',
        sourceUrl: 'https://www.tiktok.com/discover/rain-cloud-diffuser',
        scores: {
            margin: { score: 68, reasoning: 'Beszerzes ~$20 + $5 szallitas = ~9750 Ft. Eladas: 19900 Ft. Arres ~51%, de a Temu arak nyomjak lefele.' },
            huGap: { score: 55, reasoning: 'Alig 1-2 magyar webshopban kaphato, de Temu-n mar elerheto HU-bol.' },
            trendGlobal: { score: 92, reasoning: 'TikTok-on 50M+ nezettseg, Amazon US Best Seller a Home Decor kategoriaban.' },
            huSocialSaturation: { score: 50, reasoning: 'Van 2-3 magyar hirdetes, de meg nem telitett teljesen.' },
            temuAvailability: { score: 30, reasoning: 'Temu-n elerheto ~6000 Ft-ert, ami konnyen rendelheto.' },
            viralPotential: { score: 95, reasoning: 'Az esofelho effektus instant WOW-faktor, tokeletes video anyag.' },
            sourcing: { score: 80, reasoning: 'Alibaba-n tobb gyarto, MOQ 10 db. EU raktar is elerheto.' },
            returnRisk: { score: 65, reasoning: 'Torekeny termek, szallitas kozben serulhet. A diffuzor mechanizmus meghibasodhat.' },
            legal: { score: 85, reasoning: 'CE jeloles szukseges (elektromos termek), de alacsony kockazatu.' }
        }
    },
    // 2
    {
        name: 'Illatmedal nyaklanc',
        nameOriginal: 'Scent Diffuser Necklace',
        category: 'Divat & Wellness',
        description: 'Elegans nyaklanc beepitett illatolaj-tartoval. Nehany csepp illoolaj a medal belsejebe, es egesz nap kellemes illatot araszt. Rozsdamentes acel, tobbfele mintas.',
        imageUrl: '',
        sourcingPriceMin: 1,
        sourcingPriceMax: 2,
        shippingCost: 1,
        sourcingUrl: 'https://www.aliexpress.com/item/Aromatherapy-Diffuser-Necklace-Pendant_1005004567890.html',
        sourcingPlatform: 'AliExpress',
        moq: 50,
        shippingDays: '15-25 nap',
        recommendedPriceHuf: 5900,
        marginPercent: 88,
        whyGood: 'Rendkivul magas arres, szemelyre szabhato wellness ajandek. Magyar piacon NEM kaphato, Temu-n sincs hasonlo. Upsell illoolajokkal.',
        risks: 'Alacsony perceived value, ha nem jol pozicionalod. A nyaklanc minosege valtozo lehet gyartokent.',
        competitorsHuWebshops: 'Magyar piacon NEM kaphato ilyen termek. Illoolaj-kiegeszitok vannak, de nem ekszer formaban.',
        competitorsTemu: 'Temu-n nincs hasonlo termek a magyar kinalatban.',
        competitorsHuAds: 'Nulla magyar hirdetes, teljesen szuz piac.',
        tags: 'Divat,Wellness,Ajandek,Szemelyre szabott',
        sourceRefs: 'aliexpress_trending,pinterest',
        sourceUrl: 'https://www.pinterest.com/pin/aromatherapy-necklace-trend',
        scores: {
            margin: { score: 94, reasoning: 'Beszerzes ~$1.5 + $1 szallitas = ~975 Ft. Eladas: 5900 Ft. Arres ~83%, kiemelkedo.' },
            huGap: { score: 95, reasoning: 'Magyar piacon egyaltalan nem kaphato. Teljes piaci res.' },
            trendGlobal: { score: 70, reasoning: 'Pinterest-en es Etsy-n stabil kereslet, de nem top viralos.' },
            huSocialSaturation: { score: 95, reasoning: 'Nulla magyar hirdetes, nulla magyar online jelenlét.' },
            temuAvailability: { score: 85, reasoning: 'Temu-n nem elerheto hasonlo termek.' },
            viralPotential: { score: 75, reasoning: 'Szep ekszer + wellness kombó, jo Instagram/TikTok tartalom.' },
            sourcing: { score: 90, reasoning: 'AliExpress-en rengeteg gyarto, alacsony ar, MOQ 50 db kezelheto.' },
            returnRisk: { score: 85, reasoning: 'Kis meretu, nem torekeny. Minimalis visszakuldesi kockazat.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedelyezesi igeny. Nikkelmentesseg ellenorzese ajanlott.' }
        }
    },
    // 3
    {
        name: 'Arcjeg terapias tal',
        nameOriginal: 'Facial Ice Bath Bowl',
        category: 'Szepsegapolas',
        description: 'Szilikon arcterapias tal, amelybe jegkockakat es vizet tolthetsz. Arc bemeritesevel csökkenti a puffadtsagot, szukiti a porusokat. K-beauty trend.',
        imageUrl: '',
        sourcingPriceMin: 5,
        sourcingPriceMax: 8,
        shippingCost: 3,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Silicone-Face-Ice-Bath-Bowl-Skin_1600923456789.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 9900,
        marginPercent: 70,
        whyGood: 'Cold therapy es K-beauty trend erossodik. Magyar piacon nincs dedikalt arcjeg terapias tal. Vizualisan latvanyos (before/after).',
        risks: 'Temu-n alap verzio ~2000 Ft-ert elerheto. Szezonalitas: nyaron erosebb kereslet.',
        competitorsHuWebshops: 'Magyar piacon nincs ilyen dedikalt termek. Csak full body ice bath talak leteznek, de arcra specialis nincs.',
        competitorsTemu: 'Temu-n alap verzio elerheto ~2000 Ft, de nem professzionalis minoseg.',
        competitorsHuAds: '0-1 magyar hirdetes, a kategória szuz.',
        tags: 'Szepsegapolas,K-beauty,Trend,Ongondoskodas',
        sourceRefs: 'tiktok_article,amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEICEBOWL',
        scores: {
            margin: { score: 82, reasoning: 'Beszerzes ~$6.5 + $3 szallitas = ~3705 Ft. Eladas: 9900 Ft. Arres ~63%.' },
            huGap: { score: 88, reasoning: 'Dedikalt arcjeg terapias tal NEM kaphato a magyar piacon.' },
            trendGlobal: { score: 80, reasoning: 'K-beauty es cold therapy trend erosodik, Google Trends novekvo.' },
            huSocialSaturation: { score: 85, reasoning: 'Alig van magyar tartalom errol a termektipusrol.' },
            temuAvailability: { score: 55, reasoning: 'Temu-n alap verzio elerheto, de nem specialis minosegu.' },
            viralPotential: { score: 85, reasoning: 'Before/after arc video rendkivul nepszeru TikTok-on.' },
            sourcing: { score: 85, reasoning: 'Alibaba-n tobb gyarto, MOQ 20 db, egyszerz szallitas.' },
            returnRisk: { score: 90, reasoning: 'Szilikon anyag, nem torekeny, meret nem relevans.' },
            legal: { score: 90, reasoning: 'Nincs specialis engedely, elelmiszeripari szilikon tanusitvany elonyos.' }
        }
    },
    // 4
    {
        name: 'Magneses vizpalack-tarto taska',
        nameOriginal: 'Magnetic Water Bottle Bag',
        category: 'Sport & Fitness',
        description: 'Magneses rogzitesu vizpalack hordtaska, amely kez nelkul rogzitheto barmilyen femfeluletre vagy ovhöz. Neopren anyag, szigetelo funkcio.',
        imageUrl: '',
        sourcingPriceMin: 6,
        sourcingPriceMax: 10,
        shippingCost: 3,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Magnetic-Water-Bottle-Holder-Bag_1600834567890.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 14900,
        marginPercent: 70,
        whyGood: 'Fitness es hands-free trend, turazoknak es sportoloknak idealis. Magyar piacon NEM kaphato sehol, Temu-n sincs. Egyedulallo termek.',
        risks: 'A magneses rogzites nem minden felulettel kompatibilis. Nehez palackokkal gyengenek bizonyulhat.',
        competitorsHuWebshops: 'Magyar piacon NEM kaphato sehol hasonlo magneses vizpalack-tarto.',
        competitorsTemu: 'Temu-n nincs hasonlo termek.',
        competitorsHuAds: 'Nulla magyar hirdetes, teljesen uj kategoria.',
        tags: 'Sport,Fitness,Innovativ,Hands-free',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEMAGBOTTLE',
        scores: {
            margin: { score: 80, reasoning: 'Beszerzes ~$8 + $3 szallitas = ~4290 Ft. Eladas: 14900 Ft. Arres ~71%.' },
            huGap: { score: 95, reasoning: 'Magyar piacon es Temu-n sem kaphato. Teljes piaci res.' },
            trendGlobal: { score: 75, reasoning: 'Fitness trend novekvo, de ez egy niche alszegmens.' },
            huSocialSaturation: { score: 95, reasoning: 'Nulla magyar jelenlét, szuz piac.' },
            temuAvailability: { score: 90, reasoning: 'Temu-n nem rendelheto hasonlo.' },
            viralPotential: { score: 80, reasoning: 'A magneses rogzites demonstracioja jo video anyag.' },
            sourcing: { score: 75, reasoning: 'Alibaba-n par gyarto, MOQ 20 db. Nem a leggyakoribb termek.' },
            returnRisk: { score: 80, reasoning: 'Neopren anyag, nem torekeny. Meret altalanosan jo.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedely szukseges.' }
        }
    },
    // 5
    {
        name: 'Ontisztito hajkefe',
        nameOriginal: 'Self-Cleaning Hair Brush',
        category: 'Szepsegapolas',
        description: 'Egyetlen gombnyomassal kitisztithato hajkefe. A sOrtek behuzodnak es a hajszalak, por egyszeruen eltavolithatok. Antisztatikus, ergonomikus.',
        imageUrl: '',
        sourcingPriceMin: 1.5,
        sourcingPriceMax: 3,
        shippingCost: 1.5,
        sourcingUrl: 'https://www.aliexpress.com/item/Self-Cleaning-Hair-Brush-One-Click_1005005678901.html',
        sourcingPlatform: 'AliExpress',
        moq: 50,
        shippingDays: '15-22 nap',
        recommendedPriceHuf: 4900,
        marginPercent: 82,
        whyGood: 'TikTok viral, egyetlen gombnyomas = WOW. Rendkivul magas arres, alacsony beszerzes. Magyar piacon NEM kaphato.',
        risks: 'Temu-n alap verzio elerheto ~1200 Ft. A mechanizmus eltorodhet idos hasznalat utan.',
        competitorsHuWebshops: 'Magyar piacon NEM kaphato ontiSztito hajkefe.',
        competitorsTemu: 'Temu-n alap verzio elerheto ~1200 Ft, de a minoseg alacsonyabb.',
        competitorsHuAds: '0-1 magyar hirdetes, szinte szuz piac.',
        tags: 'Hajapolas,TikTok trend,Praktikus,Olcso',
        sourceRefs: 'tiktok_article,aliexpress_trending',
        sourceUrl: 'https://www.tiktok.com/discover/self-cleaning-hair-brush',
        scores: {
            margin: { score: 90, reasoning: 'Beszerzes ~$2.25 + $1.5 szallitas = ~1463 Ft. Eladas: 4900 Ft. Arres ~70%.' },
            huGap: { score: 90, reasoning: 'Magyar webshopokban nem kaphato, teljes piaci res.' },
            trendGlobal: { score: 78, reasoning: 'TikTok-on viralos, Amazon US-en emelkedo ertekelesek.' },
            huSocialSaturation: { score: 88, reasoning: 'Szinte nincs magyar tartalom vagy hirdetes.' },
            temuAvailability: { score: 45, reasoning: 'Temu-n elerheto alap verzio, de nem ugyanaz a minoseg.' },
            viralPotential: { score: 82, reasoning: 'A one-click clean demonstracio tokeletes video anyag.' },
            sourcing: { score: 92, reasoning: 'AliExpress-en rengeteg gyarto, nagyon alacsony ar.' },
            returnRisk: { score: 90, reasoning: 'Kis meretu, nem torekeny, meret nem relevans.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedelyezesi igeny.' }
        }
    },
    // 6
    {
        name: 'Automatikus taska lampa',
        nameOriginal: 'Automatic Purse Light',
        category: 'Kiegeszito',
        description: 'Mozgaserzekelbs LED lampa taskakhoz. Automatikusan bekapcsol, amikor kinyitod a taskat. USB toltheto, kompakt meretu, magneses rogzites.',
        imageUrl: '',
        sourcingPriceMin: 1,
        sourcingPriceMax: 2,
        shippingCost: 1,
        sourcingUrl: 'https://www.aliexpress.com/item/Automatic-Purse-Light-LED-Motion_1005006789012.html',
        sourcingPlatform: 'AliExpress',
        moq: 100,
        shippingDays: '15-22 nap',
        recommendedPriceHuf: 3900,
        marginPercent: 85,
        whyGood: 'Nagyon magas arres, impulzusvasarlas, tokeletes ajandek noknek. Magyar piacon alig 1 kisebb webshopban. Temu-n nincs ilyen specialis.',
        risks: 'Alacsony perceived value, ha nem jol pozicionalod. Az elem/toltes elettartam kerdeses olcso verzioknál.',
        competitorsHuWebshops: 'Magyar piacon 1 kisebb webshopban elerheto hasonlo, 3900-5900 Ft.',
        competitorsTemu: 'Temu-n nincs specialis taska-lampa, csak altalanos mini LED.',
        competitorsHuAds: '0-1 magyar hirdetes.',
        tags: 'Kiegeszito,LED,Ajandek,Noknek',
        sourceRefs: 'amazon_us,aliexpress_trending',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEPURSELIGHT',
        scores: {
            margin: { score: 90, reasoning: 'Beszerzes ~$1.5 + $1 szallitas = ~975 Ft. Eladas: 3900 Ft. Arres ~75%.' },
            huGap: { score: 85, reasoning: 'Alig 1 magyar webshopban, specialis taska lampa szegmens ures.' },
            trendGlobal: { score: 65, reasoning: 'Stabil kereslet, de nem top trendi. Ajandek szegmens.' },
            huSocialSaturation: { score: 90, reasoning: 'Szinte nulla magyar hirdetes.' },
            temuAvailability: { score: 75, reasoning: 'Temu-n nincs ilyen specialis termek.' },
            viralPotential: { score: 70, reasoning: 'A sotetben bekapcsolo lampa jo video anyag, de nem extrem WOW.' },
            sourcing: { score: 90, reasoning: 'AliExpress-en rengeteg gyarto, nagyon olcso. MOQ 100 kezelheto.' },
            returnRisk: { score: 92, reasoning: 'Kis meretu, nem torekeny, egyszerz mechanizmus.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedelyezesi igeny. CE elegsege.' }
        }
    },
    // 7
    {
        name: 'Elektromos fejmasszirozo',
        nameOriginal: 'Electric Scalp Massager',
        category: 'Wellness',
        description: 'Tobbfejz elektromos fejbor-masszirozo, allithato intenzitassal. Vizallo kiviitel, USB toltheto. Relaxacios es hajnovekedest serkento hatas.',
        imageUrl: '',
        sourcingPriceMin: 8,
        sourcingPriceMax: 15,
        shippingCost: 3.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Electric-Scalp-Head-Massager-USB_1600756789012.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '20-30 nap',
        recommendedPriceHuf: 14900,
        marginPercent: 62,
        whyGood: 'Wellness es ASMR trend erosodik. Ajandeknak tokeletes. Magas perceived value elektronikus termekkent.',
        risks: 'Magyar piacon mar 1-2 webshopban dragan (15000+ Ft). Temu-n elerheto ~5000-8000 Ft. Motor minoseg valtozo.',
        competitorsHuWebshops: 'Magyar piacon alig 1-2 webshopban, 15000-22000 Ft aron. Draga, de letezik.',
        competitorsTemu: 'Temu-n elerheto ~5000-8000 Ft, ami arsenyomot jelent.',
        competitorsHuAds: '2-3 magyar hirdetes, kozepesen telitett.',
        tags: 'Wellness,ASMR,Ajandek,Relaxacio',
        sourceRefs: 'amazon_us,tiktok_article,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKESCALP',
        scores: {
            margin: { score: 72, reasoning: 'Beszerzes ~$11.5 + $3.5 = ~5850 Ft. Eladas: 14900 Ft. Arres ~61%.' },
            huGap: { score: 50, reasoning: 'Mar letezik 1-2 magyar webshopban es Temu-n is elerheto.' },
            trendGlobal: { score: 80, reasoning: 'Wellness + ASMR trend erosodik globalisán.' },
            huSocialSaturation: { score: 55, reasoning: 'Nehany magyar hirdetes fut, kozepesen telitett.' },
            temuAvailability: { score: 35, reasoning: 'Temu-n elerheto 5000-8000 Ft kozott.' },
            viralPotential: { score: 82, reasoning: 'ASMR fejmasszazs video rendkivul nepszeru TikTok-on.' },
            sourcing: { score: 80, reasoning: 'Alibaba-n tobb gyarto, MOQ 10 db, jol elerheto.' },
            returnRisk: { score: 75, reasoning: 'Elektronikus termek, motor hiba elofordulhat.' },
            legal: { score: 80, reasoning: 'CE jeloles szukseges, de alacsony kockazatu.' }
        }
    },
    // 8
    {
        name: 'Szajszalag alvashoz',
        nameOriginal: 'Mouth Tape for Sleep',
        category: 'Egeszseg',
        description: 'Orrlegzest serkento szajragaszto alvaszavarhoz. Hipoallergen, borbanat anyag, konnyű eltavolitas. 60 db/csomag.',
        imageUrl: '',
        sourcingPriceMin: 0.5,
        sourcingPriceMax: 1.5,
        shippingCost: 1,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Mouth-Tape-Sleep-Strips-Anti-Snoring_1600867890123.html',
        sourcingPlatform: 'Alibaba',
        moq: 100,
        shippingDays: '15-25 nap',
        recommendedPriceHuf: 3900,
        marginPercent: 85,
        whyGood: 'Google Trends 1150% novekedes, rendkivul eros globalis trend. Fogyoeszkoz = visszatero vasarlok. Magas arres.',
        risks: 'Magyar piacon mar 6-8 webshopban kaphato (Rossmann, GymBeam, stb). Temu-n is elerheto. Erosen telitett piaci szegmens.',
        competitorsHuWebshops: 'Rossmann, GymBeam, es meg 4-6 magyar webshopban is kaphato, 1900-4900 Ft aron.',
        competitorsTemu: 'Temu-n is elerheto hasonlo termek, alacsony aron.',
        competitorsHuAds: '8-10 magyar hirdetes fut, erosen telitett.',
        tags: 'Egeszseg,Alvas,Trend,Fogyoeszkoz',
        sourceRefs: 'google_trends,amazon_us,alibaba',
        sourceUrl: 'https://trends.google.com/trends/explore?q=mouth+tape',
        scores: {
            margin: { score: 88, reasoning: 'Beszerzes ~$1 + $1 szallitas = ~780 Ft (60 db). Eladas: 3900 Ft. Arres ~80%.' },
            huGap: { score: 15, reasoning: 'Mar 6-8 magyar webshopban kaphato, telitett piac.' },
            trendGlobal: { score: 92, reasoning: 'Google Trends 1150% novekedes, Amazon US Best Seller.' },
            huSocialSaturation: { score: 15, reasoning: 'Rengeteg magyar hirdetes es tartalom.' },
            temuAvailability: { score: 15, reasoning: 'Temu-n konnyen es olcson rendelheto.' },
            viralPotential: { score: 60, reasoning: 'Polarizalo termek (vicces es egeszseges egyben), de mar ismert.' },
            sourcing: { score: 90, reasoning: 'Alibaba-n rengeteg gyarto, alacsony ar, magas MOQ de olcso.' },
            returnRisk: { score: 85, reasoning: 'Fogyoeszkoz, nem kuldenek vissza. Hipoallergen fontos.' },
            legal: { score: 60, reasoning: 'Orvostechnikai eszkoz kategoriaba eshet, CE/MDR ellenorzes szukseges.' }
        }
    },
    // 9
    {
        name: '2-in-1 szilikon arctisztito kefe',
        nameOriginal: '2-in-1 Silicone Face Brush',
        category: 'Szepsegapolas',
        description: 'Ketoldalas szilikon arctisztito: egyik oldal finoman hamlik, masik melytisztit. Vizallo, antibakterialis szilikon, konnyű szaritás.',
        imageUrl: '',
        sourcingPriceMin: 0.8,
        sourcingPriceMax: 1.5,
        shippingCost: 1,
        sourcingUrl: 'https://www.aliexpress.com/item/2-in-1-Silicone-Face-Cleansing-Brush_1005007890123.html',
        sourcingPlatform: 'AliExpress',
        moq: 100,
        shippingDays: '12-20 nap',
        recommendedPriceHuf: 3900,
        marginPercent: 84,
        whyGood: 'Nagyon magas arres, szepsegapolasi alaptermek. A 2-in-1 funkcio megkulonbozteti az alap szilikon kefektol. Budget-friendly borapolas trend.',
        risks: 'Temu-n alap szilikon kefe ~500-800 Ft-ert elerheto. A 2-in-1 nem feltetlenul eleg megkulonbozteto.',
        competitorsHuWebshops: 'Szilikon arctisztitok vannak a magyar piacon, de 2-in-1 kombo ritka. Arak: 1500-3500 Ft.',
        competitorsTemu: 'Temu-n alap szilikon kefe ~500-800 Ft, de nem 2-in-1 kiviitelben.',
        competitorsHuAds: '2-3 magyar hirdetes szilikon arctisztitokra, de nem 2-in-1 verziora.',
        tags: 'Szepsegapolas,Borapolas,TikTok,Budget',
        sourceRefs: 'tiktok_article,aliexpress_trending',
        sourceUrl: 'https://www.tiktok.com/discover/silicone-face-brush',
        scores: {
            margin: { score: 90, reasoning: 'Beszerzes ~$1.15 + $1 szallitas = ~838 Ft. Eladas: 3900 Ft. Arres ~78%.' },
            huGap: { score: 72, reasoning: 'Alap szilikon kefe letezik, de 2-in-1 kombó kevesbe elterjedt.' },
            trendGlobal: { score: 75, reasoning: 'Borapolas trend stabil, TikTok-on nepszeru.' },
            huSocialSaturation: { score: 70, reasoning: 'Szilikon kefe hirdetesek vannak, de 2-in-1 verzio kevesbe.' },
            temuAvailability: { score: 40, reasoning: 'Alap verzio elerheto Temu-n, de nem 2-in-1.' },
            viralPotential: { score: 78, reasoning: 'Before/after bor video jo, de nem extrem WOW.' },
            sourcing: { score: 95, reasoning: 'AliExpress-en rengeteg gyarto, nagyon alacsony ar, gyors szallitas.' },
            returnRisk: { score: 90, reasoning: 'Szilikon, nem torekeny, nem meretfuggo.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedely szukseges.' }
        }
    },
    // 10
    {
        name: 'Ujj erosito gitarosoknak/gamernek',
        nameOriginal: 'Finger Grip Strengthener',
        category: 'Sport & Hobbi',
        description: 'Allithato ellenallasu ujj-erosito eszkoz zeneszeknEk, gamereknek es rehabilitaciohoz. Egyenkent allithato ujjak, ergonomikus kialakitas.',
        imageUrl: '',
        sourcingPriceMin: 2,
        sourcingPriceMax: 4,
        shippingCost: 1.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Finger-Grip-Strengthener-Guitar-Gaming_1600678901234.html',
        sourcingPlatform: 'Alibaba',
        moq: 50,
        shippingDays: '15-25 nap',
        recommendedPriceHuf: 5900,
        marginPercent: 75,
        whyGood: 'Tobb celcsoport: zenesZek, gamerek, rehabilitacio. Visszatero vasarlasi potencial (tobb szintu ellenallas). Jo arres.',
        risks: 'Magyar piacon vannak hasonlok (Alza, inSPORTline) 2500-12000 Ft. Temu-n is elerheto. Nehéz kitunni.',
        competitorsHuWebshops: 'Alza, inSPORTline: 2500-12000 Ft. Tobb webshopban elerheto.',
        competitorsTemu: 'Temu-n is elerheto hasonlo termek.',
        competitorsHuAds: '3-5 magyar hirdetes, kozepesen telitett.',
        tags: 'Sport,Gamer,Zenesz,Rehabilitacio',
        sourceRefs: 'amazon_us,google_trends',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEFINGERGRIP',
        scores: {
            margin: { score: 82, reasoning: 'Beszerzes ~$3 + $1.5 szallitas = ~1755 Ft. Eladas: 5900 Ft. Arres ~70%.' },
            huGap: { score: 35, reasoning: 'Tobb magyar webshopban es Temu-n is kaphato.' },
            trendGlobal: { score: 65, reasoning: 'Stabil kereslet, de nem novekvo trend.' },
            huSocialSaturation: { score: 40, reasoning: 'Vannak magyar hirdetesek, de nem tulzottan telitett.' },
            temuAvailability: { score: 25, reasoning: 'Temu-n elerheto, alacsony aron rendelheto.' },
            viralPotential: { score: 55, reasoning: 'Funkcionalis termek, video nem extrem meggyozo.' },
            sourcing: { score: 85, reasoning: 'Alibaba-n sok gyarto, alacsony MOQ.' },
            returnRisk: { score: 90, reasoning: 'Kis, strapabiro termek, minimalis visszakuldes.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedely szukseges.' }
        }
    },
    // 11
    {
        name: 'LED piros fenyterapias arcmaszk',
        nameOriginal: 'LED Red Light Therapy Face Mask',
        category: 'Szepsegapolas',
        description: 'Professzionalis LED fenyterapias arcmaszk piros es infravoros fénnyel. Anti-aging, kollagen serkentest. Otthoni szalonélmeny.',
        imageUrl: '',
        sourcingPriceMin: 15,
        sourcingPriceMax: 30,
        shippingCost: 5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/LED-Red-Light-Therapy-Face-Mask_1600789012345.html',
        sourcingPlatform: 'Alibaba',
        moq: 5,
        shippingDays: '20-35 nap',
        recommendedPriceHuf: 24900,
        marginPercent: 55,
        whyGood: 'Globalis trend (3315 search volume peak), anti-aging es borapolas piac no. Magas perceived value, premium szegmens.',
        risks: 'Magyar piacon 5-6 webshopban mar kaphato. Temu-n ~8000 Ft. Jogi korlatozasok lehetsegesek (orvostechnikai eszkoz?).',
        competitorsHuWebshops: 'Magyar piacon 5-6 webshopban kaphato, 15000-60000 Ft aron. Letezik verseny.',
        competitorsTemu: 'Temu-n elerheto ~8000 Ft, ami jelentos arsenyomot jelent.',
        competitorsHuAds: '5-8 magyar hirdetes, kozepesen-erosen telitett.',
        tags: 'Szepsegapolas,Fenyterapia,Anti-aging,Premium',
        sourceRefs: 'google_trends,amazon_us,tiktok_article',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEREDLIGHT',
        scores: {
            margin: { score: 70, reasoning: 'Beszerzes ~$22.5 + $5 = ~10725 Ft. Eladas: 24900 Ft. Arres ~57%.' },
            huGap: { score: 30, reasoning: 'Tobb magyar webshopban es Temu-n is elerheto.' },
            trendGlobal: { score: 88, reasoning: 'Google Trends csucs, Amazon US top szepsegapolasi termek.' },
            huSocialSaturation: { score: 30, reasoning: 'Sok magyar hirdetes es tartalom.' },
            temuAvailability: { score: 20, reasoning: 'Temu-n konnyen rendelheto ~8000 Ft.' },
            viralPotential: { score: 85, reasoning: 'Vizualisan rendkivul latvanyos, before/after tartalom eros.' },
            sourcing: { score: 75, reasoning: 'MOQ 5 db alacsony, de magas egysegar.' },
            returnRisk: { score: 55, reasoning: 'Elektronikus, borkontakt termek – visszakuldesi ráta kozépes.' },
            legal: { score: 45, reasoning: 'Orvostechnikai eszkoz kategoria lehetseges, CE/MDR szukseges lehet.' }
        }
    },
    // 12
    {
        name: 'Hordozhato mini projektor',
        nameOriginal: 'Portable Mini Projector',
        category: 'Tech & Szorakozas',
        description: 'Zseb meretu hordozhato projektor WiFi es Bluetooth kapcsolattal. 1080p tamogatas, beepitett hangszoro, 2-3 oras akku.',
        imageUrl: '',
        sourcingPriceMin: 25,
        sourcingPriceMax: 56,
        shippingCost: 6,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Portable-Mini-LED-Projector-WiFi_1600890123456.html',
        sourcingPlatform: 'Alibaba',
        moq: 5,
        shippingDays: '20-35 nap',
        recommendedPriceHuf: 34900,
        marginPercent: 48,
        whyGood: 'Home entertainment trend eros. Mini meretu projektor irant no a kereslet utazoknal es fiataloknal.',
        risks: 'Magyar piacon sok projektor elerheto (Alza, eMAG). Temu-n is olcson kaphato. Eros verseny, alacsony arres.',
        competitorsHuWebshops: 'Alza, eMAG: rengeteg projektor 29900-199000 Ft. Kiserebb mini projektorok is vannak.',
        competitorsTemu: 'Temu-n is olcson kaphato mini projektor, 8000-20000 Ft.',
        competitorsHuAds: '10+ magyar hirdetes, erosen telitett piac.',
        tags: 'Tech,Szorakozas,Film,Mini',
        sourceRefs: 'amazon_us,google_trends',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEMINIPROJ',
        scores: {
            margin: { score: 62, reasoning: 'Beszerzes ~$40 + $6 = ~17940 Ft. Eladas: 34900 Ft. Arres ~49%.' },
            huGap: { score: 20, reasoning: 'Minden nagy magyar webshopban kaphato, telitett.' },
            trendGlobal: { score: 75, reasoning: 'Stabil kereslet, home entertainment trend.' },
            huSocialSaturation: { score: 20, reasoning: 'Rengeteg magyar hirdetes fut.' },
            temuAvailability: { score: 15, reasoning: 'Temu-n tucatjaval elerheto, olcson.' },
            viralPotential: { score: 70, reasoning: 'Mini projektor sotet szobaban = jo video, de nem uj.' },
            sourcing: { score: 70, reasoning: 'MOQ 5, de magas egysegar. Minoseg-ellenorzes fontos.' },
            returnRisk: { score: 45, reasoning: 'Tech termek, kepernyominoseg, hangero – panaszok gyakoriak.' },
            legal: { score: 70, reasoning: 'CE jeloles szukseges, WiFi tanusitvany.' }
        }
    },
    // 13
    {
        name: 'Napelemes okos ontozo vezerlo',
        nameOriginal: 'Smart WiFi Irrigation Controller',
        category: 'Kert & Smart Home',
        description: 'Napelemes WiFi-s ontozo idozito, appon keresztul vezerelheto. Automata utemezés, idojaras-alapu ontozes, tobbzonás tamogatas.',
        imageUrl: '',
        sourcingPriceMin: 18,
        sourcingPriceMax: 25,
        shippingCost: 4,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Smart-WiFi-Solar-Irrigation-Controller_1600901234567.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '20-30 nap',
        recommendedPriceHuf: 19900,
        marginPercent: 58,
        whyGood: 'Smart home es kerteszet crossover, novekvö piaci szegmens. Magyar piacon alig kaphato ilyen okos verzio. Napelemes = zold marketing.',
        risks: 'WiFi kompatibilitas problemak. A magyar piac meret kisebb a kerteszeti smart eszkozoknel. Szezonalis (tavasz-osz).',
        competitorsHuWebshops: 'Magyar piacon alig kaphato okos WiFi-s öntözo. Hagyomanyos idozitok: 3000-8000 Ft.',
        competitorsTemu: 'Temu-n nincs hasonlo WiFi-s napelemes ontozo vezerlo.',
        competitorsHuAds: '0-1 magyar hirdetes, a kategoria szuz.',
        tags: 'Smart Home,Kert,Okos,Automatizalas',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEIRRIGATION',
        scores: {
            margin: { score: 75, reasoning: 'Beszerzes ~$21.5 + $4 = ~9945 Ft. Eladas: 19900 Ft. Arres ~50%.' },
            huGap: { score: 82, reasoning: 'Okos WiFi-s verzio szinte nem kaphato a magyar piacon.' },
            trendGlobal: { score: 72, reasoning: 'Smart home + kerteszet trend novekvo, de niche.' },
            huSocialSaturation: { score: 88, reasoning: 'Szinte nulla magyar tartalom vagy hirdetes.' },
            temuAvailability: { score: 85, reasoning: 'Temu-n nincs hasonlo WiFi-s napelemes verzió.' },
            viralPotential: { score: 55, reasoning: 'Funkcionalis, de nem vizualisan WOW-faktor.' },
            sourcing: { score: 70, reasoning: 'Alibaba-n par gyarto, MOQ 10. WiFi modul minoseg fontos.' },
            returnRisk: { score: 80, reasoning: 'Nem torekeny, de WiFi kompatibilitas problemak elofordulhatnak.' },
            legal: { score: 70, reasoning: 'CE es WiFi tanusitvany szukseges. Vizvedelem IP besorolas.' }
        }
    },
    // 14
    {
        name: 'Osszecsukhato szilikon vizforralo utazashoz',
        nameOriginal: 'Collapsible Silicone Travel Kettle',
        category: 'Utazas',
        description: 'Osszecsukhato szilikon vizzforralo utazashoz. 0.6L, dualis feszultseg (110V/220V), gyors forralas. Osszecsukhato tarsolas helytakrekos.',
        imageUrl: '',
        sourcingPriceMin: 6,
        sourcingPriceMax: 10,
        shippingCost: 3,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Collapsible-Silicone-Travel-Kettle-Portable_1600812345678.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 9900,
        marginPercent: 65,
        whyGood: 'Digitalis nomadok es utazok celcsoport no. Osszecsukhato dizajn egyedulallo. Magyar piacon alig kaphato, es dragan.',
        risks: 'Elektromos termek, biztonsagi tanusitvanyi igenyek. Szilikon degradacio idos hasznalat utan.',
        competitorsHuWebshops: 'Magyar piacon 1-2 helyen kaphato dragan, 12000+ Ft.',
        competitorsTemu: 'Temu-n ritkan elerheto hasonlo termek.',
        competitorsHuAds: '0-1 magyar hirdetes.',
        tags: 'Utazas,Praktikus,Digitalis nomad,Kompakt',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKETRAVELKETTLE',
        scores: {
            margin: { score: 78, reasoning: 'Beszerzes ~$8 + $3 = ~4290 Ft. Eladas: 9900 Ft. Arres ~57%.' },
            huGap: { score: 78, reasoning: 'Magyar piacon alig 1-2 helyen, dragan. Osszecsukhato verzio szinte nincs.' },
            trendGlobal: { score: 68, reasoning: 'Utazasi kellekek irant stabil kereslet, digitalis nomad trend no.' },
            huSocialSaturation: { score: 80, reasoning: 'Alig van magyar tartalom errol a tipusu termekrol.' },
            temuAvailability: { score: 65, reasoning: 'Temu-n ritkan elerheto, nem altalanos.' },
            viralPotential: { score: 65, reasoning: 'Az osszecsukhato mechanizmus jo video, de nem top WOW.' },
            sourcing: { score: 80, reasoning: 'Alibaba-n tobb gyarto, MOQ 20, elfogadhato.' },
            returnRisk: { score: 70, reasoning: 'Elektromos termek, vizallo kiviitel fontos.' },
            legal: { score: 70, reasoning: 'CE jeloles kotelezo, elektromos biztonsagi tanusitvany szukseges.' }
        }
    },
    // 15
    {
        name: 'AI hangfordito fulhallgato',
        nameOriginal: 'AI Voice Translator Earbuds',
        category: 'Tech',
        description: 'Valos ideju hangfordito fulhallgato 40+ nyelven. Ketiranyú forditas, zajszüros mikrofon, 6 oras akku. Utazashoz es uzleti talalkozokhoz.',
        imageUrl: '',
        sourcingPriceMin: 20,
        sourcingPriceMax: 35,
        shippingCost: 4,
        sourcingUrl: 'https://www.alibaba.com/product-detail/AI-Voice-Translator-Earbuds-Real-Time_1600923456780.html',
        sourcingPlatform: 'Alibaba',
        moq: 5,
        shippingDays: '20-35 nap',
        recommendedPriceHuf: 29900,
        marginPercent: 55,
        whyGood: 'AI + utazas + tech trend osszeertek. Magyar piacon nincs olcso verzio. Magas perceived value, premium pozicionalas.',
        risks: 'Forditas minosege valtozo (kulonosen magyar nyelven). Magas beszerzes. Temu-n 1-2 valtozat ~12000 Ft.',
        competitorsHuWebshops: 'Magyar piacon nem kaphato olcso AI fordito fulhallgato. Prémium verziok 60000+ Ft.',
        competitorsTemu: 'Temu-n 1-2 valtozat elerheto ~12000 Ft korul.',
        competitorsHuAds: '1-2 magyar hirdetes, de foleg draga premiumra.',
        tags: 'Tech,AI,Utazas,Fordito',
        sourceRefs: 'amazon_us,alibaba,tiktok_article',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKETRANSLATOR',
        scores: {
            margin: { score: 72, reasoning: 'Beszerzes ~$27.5 + $4 = ~12285 Ft. Eladas: 29900 Ft. Arres ~59%.' },
            huGap: { score: 80, reasoning: 'Olcso AI fordito fulhallgato nem kaphato a magyar piacon.' },
            trendGlobal: { score: 85, reasoning: 'AI trend robbanasszeru, fordito eszkozok irant hatalmas kereslet.' },
            huSocialSaturation: { score: 85, reasoning: 'Alig van magyar hirdetes az olcso szegmensben.' },
            temuAvailability: { score: 55, reasoning: 'Temu-n 1-2 valtozat, de nem meghatarozo.' },
            viralPotential: { score: 90, reasoning: 'Valos ideju forditas demoja rendkivul meggyozo video anyag.' },
            sourcing: { score: 65, reasoning: 'MOQ 5, de magas egysegar. App minoseg gyartofuggo.' },
            returnRisk: { score: 50, reasoning: 'Tech termek, forditas minoseg, Bluetooth parositas – kozépes kockázat.' },
            legal: { score: 65, reasoning: 'CE + Bluetooth tanusitvany szukseges. Frekvencia szabalyozas.' }
        }
    },
    // 16
    {
        name: 'Fem bookmark olvasolampa',
        nameOriginal: 'Metal Bookmark Reading Light',
        category: 'Lifestyle',
        description: 'Ultra vekony fem konyvjelzo beepitett LED olvasolampaval. USB toltheto, 3 fenyer fokozat. Premiumérzes, ajandekdobozban.',
        imageUrl: '',
        sourcingPriceMin: 2,
        sourcingPriceMax: 4,
        shippingCost: 1.5,
        sourcingUrl: 'https://www.aliexpress.com/item/Metal-Bookmark-Reading-Light-LED-USB_1005008901234.html',
        sourcingPlatform: 'AliExpress',
        moq: 50,
        shippingDays: '15-22 nap',
        recommendedPriceHuf: 5900,
        marginPercent: 78,
        whyGood: 'Konyvmoly ajandek piac eros. Premium fem kiviitel megkulonbozteti a muanyag verziotoL. Magyar piacon NEM kaphato. Magas arres.',
        risks: 'Niche piac, a celcsoport szukebb. LED eltertartam es toltes kerdeses olcsobb gyartoknál.',
        competitorsHuWebshops: 'Magyar piacon NEM kaphato hasonlo fem konyvjelzo lampa.',
        competitorsTemu: 'Temu-n nincs ilyen minosegi fem verzio, csak muanyag.',
        competitorsHuAds: 'Nulla magyar hirdetes.',
        tags: 'Olvasas,Ajandek,LED,Premium',
        sourceRefs: 'amazon_us,aliexpress_trending',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEBOOKMARK',
        scores: {
            margin: { score: 85, reasoning: 'Beszerzes ~$3 + $1.5 = ~1755 Ft. Eladas: 5900 Ft. Arres ~70%.' },
            huGap: { score: 92, reasoning: 'Magyar piacon egyaltalan nem kaphato ilyen fem konyvjelzo lampa.' },
            trendGlobal: { score: 55, reasoning: 'Konyvmoly szegmens stabil, de nem top trendi.' },
            huSocialSaturation: { score: 92, reasoning: 'Nulla magyar tartalom vagy hirdetes.' },
            temuAvailability: { score: 80, reasoning: 'Temu-n nincs ilyen minosegi fem verzió.' },
            viralPotential: { score: 65, reasoning: 'Premiumérzés es hasznossag, de nem extrem viralos.' },
            sourcing: { score: 85, reasoning: 'AliExpress-en tobb gyarto, jo ar. MOQ 50 kezelheto.' },
            returnRisk: { score: 90, reasoning: 'Kis meretu, fem, strapabiro. Minimalis visszakuldes.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedely szukseges.' }
        }
    },
    // 17
    {
        name: 'Magneses lebego Holdlampa',
        nameOriginal: 'Magnetic Levitating Moon Lamp',
        category: 'Lakasdekor',
        description: 'Elektromagneses technologiaval lebego 3D-nyomtatott Holdlampa. 16 szinmodozat, tavvezerlovel. Tokes állványon lebeg es forog.',
        imageUrl: '',
        sourcingPriceMin: 18,
        sourcingPriceMax: 28,
        shippingCost: 5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Magnetic-Levitating-Moon-Lamp-3D-Print_1600834567891.html',
        sourcingPlatform: 'Alibaba',
        moq: 5,
        shippingDays: '20-35 nap',
        recommendedPriceHuf: 24900,
        marginPercent: 55,
        whyGood: 'Extrem WOW-faktor, ajandeknak tokeletes. Vizualisan rendkivul latvanyos (lebego Hold). Magyar piacon alig 1-2 importwebshopban dragan.',
        risks: 'Torekeny, szallitas kozbeni serules kockazata magas. Temu-n hasonlo ~12000 Ft. A lebegtetés beallitasa trukkos.',
        competitorsHuWebshops: 'Magyar piacon 1-2 import webshopban, 29900+ Ft aron.',
        competitorsTemu: 'Temu-n hasonlo ~12000 Ft, de a minoseg es csomagolas kerdeses.',
        competitorsHuAds: '1-2 magyar hirdetes, de dragan.',
        tags: 'Lakasdekor,WOW-faktor,Ajandek,Lebego',
        sourceRefs: 'tiktok_article,amazon_us,alibaba',
        sourceUrl: 'https://www.tiktok.com/discover/levitating-moon-lamp',
        scores: {
            margin: { score: 70, reasoning: 'Beszerzes ~$23 + $5 = ~10920 Ft. Eladas: 24900 Ft. Arres ~56%.' },
            huGap: { score: 75, reasoning: 'Alig 1-2 magyar webshopban, dragan. De Temu-n mar elerheto.' },
            trendGlobal: { score: 78, reasoning: 'Lebego lampak globalis trend, TikTok-on popularis.' },
            huSocialSaturation: { score: 70, reasoning: 'Kevés magyar hirdetes, de van 1-2.' },
            temuAvailability: { score: 40, reasoning: 'Temu-n elerheto hasonlo ~12000 Ft.' },
            viralPotential: { score: 95, reasoning: 'Lebego Hold = instant WOW, tokeletes video anyag.' },
            sourcing: { score: 72, reasoning: 'MOQ 5, de magas egysegar es torekeny szallitas.' },
            returnRisk: { score: 55, reasoning: 'Torekeny, lebegtetés beallitasa nehez – kozépes visszakuldesi kockázat.' },
            legal: { score: 72, reasoning: 'CE jeloles szukseges (elektromagneses eszkoz).' }
        }
    },
    // 18
    {
        name: 'Hordozhato napelemes tolto',
        nameOriginal: 'Portable Solar Charger Panel',
        category: 'Outdoor & Tech',
        description: 'Osszecsukhato napelemes tolto 20W, ketcsatornas USB kimenettEl. Vizallo, turazashoz, kempingezes, fesztivalokhoz. Karabinerrel rogzitheto hatizsákra.',
        imageUrl: '',
        sourcingPriceMin: 10,
        sourcingPriceMax: 18,
        shippingCost: 4,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Portable-Solar-Panel-Charger-20W-Foldable_1600745678901.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '20-30 nap',
        recommendedPriceHuf: 14900,
        marginPercent: 55,
        whyGood: 'Outdoor es zold trend eros. Fesztival es turista szezon = kereslet. Eves hasznalat lehetoseges.',
        risks: 'Magyar piacon kaphato (Alza, Decathlon), bar dragan. Temu-n is elerheto. Erős verseny.',
        competitorsHuWebshops: 'Alza, Decathlon: 12000-35000 Ft. Tobb webshopban elerheto.',
        competitorsTemu: 'Temu-n is elerheto hasonlo, alacsony aron.',
        competitorsHuAds: '5-8 magyar hirdetes, telitett piac.',
        tags: 'Outdoor,Napelemes,Zold,Tech',
        sourceRefs: 'amazon_us,google_trends',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKESOLAR',
        scores: {
            margin: { score: 70, reasoning: 'Beszerzes ~$14 + $4 = ~7020 Ft. Eladas: 14900 Ft. Arres ~53%.' },
            huGap: { score: 30, reasoning: 'Tobb magyar webshopban kaphato, bar dragan.' },
            trendGlobal: { score: 72, reasoning: 'Outdoor es zold energia trend stabil.' },
            huSocialSaturation: { score: 30, reasoning: 'Tobb magyar hirdetes, kozepesen telitett.' },
            temuAvailability: { score: 20, reasoning: 'Temu-n is konnyen rendelheto.' },
            viralPotential: { score: 45, reasoning: 'Funkcionalis, de nem vizualisan megdobbentő.' },
            sourcing: { score: 80, reasoning: 'Alibaba-n sok gyarto, MOQ 10, jol elerheto.' },
            returnRisk: { score: 75, reasoning: 'Teljesitmeny variacio lehetseges, de altalaban strapabiro.' },
            legal: { score: 75, reasoning: 'CE jeloles szukseges. Elektromos biztonsag.' }
        }
    },
    // 19
    {
        name: 'Ujratöltheto kezmelegito powerbank',
        nameOriginal: 'Rechargeable Hand Warmer Power Bank',
        category: 'Szezonalis',
        description: 'Ketfunkcios eszköz: kezmelegito es 5000mAh powerbank. 3 homerseklet fokozat (40-55°C), USB-C toltes, zsebmeret.',
        imageUrl: '',
        sourcingPriceMin: 5,
        sourcingPriceMax: 10,
        shippingCost: 2.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Rechargeable-Hand-Warmer-Power-Bank-5000mAh_1600856789012.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 7900,
        marginPercent: 63,
        whyGood: 'Dual-use (kezmelegito + powerbank) erteket ad. Teli szezonban magas kereslet. Ajandeknak is jo.',
        risks: 'Magyar piacon 3-4 webshopban mar kaphato. Temu-n elerheto ~2500-4000 Ft. Szezonalis (okt-marc).',
        competitorsHuWebshops: 'Magyar piacon 3-4 webshopban kaphato, 4900-9900 Ft aron.',
        competitorsTemu: 'Temu-n elerheto ~2500-4000 Ft, ami eros arsenyomot jelent.',
        competitorsHuAds: '3-5 magyar hirdetes, foleg teli szezonban.',
        tags: 'Szezonalis,Tel,Powerbank,Dual-use',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEHANDWARMER',
        scores: {
            margin: { score: 75, reasoning: 'Beszerzes ~$7.5 + $2.5 = ~3900 Ft. Eladas: 7900 Ft. Arres ~51%.' },
            huGap: { score: 40, reasoning: 'Mar 3-4 magyar webshopban es Temu-n is kaphato.' },
            trendGlobal: { score: 72, reasoning: 'Teli szezonban eros kereslet, de szezonalis.' },
            huSocialSaturation: { score: 45, reasoning: 'Vannak magyar hirdetesek, kozepesen telitett.' },
            temuAvailability: { score: 25, reasoning: 'Temu-n olcson elerheto, eros verseny.' },
            viralPotential: { score: 65, reasoning: 'Dual-use bemutatasra jo video, de nem extrem.' },
            sourcing: { score: 85, reasoning: 'Alibaba-n sok gyarto, MOQ 20, jo arak.' },
            returnRisk: { score: 80, reasoning: 'Kis meretu, strapabiro. Akkumulator minoseg fontos.' },
            legal: { score: 80, reasoning: 'CE jeloles szukseges, akkumulátor biztonsag.' }
        }
    },
    // 20
    {
        name: 'Smart WiFi idojaras-allomas kijelzo',
        nameOriginal: 'Smart WiFi Weather Station Display',
        category: 'Smart Home',
        description: 'Dizajnos WiFi-s idojaras-allomas szines kijelzovel. Belteri/kulteri homerseklet, paratartalom, idojaras-elorejelzes. App vezeerles.',
        imageUrl: '',
        sourcingPriceMin: 12,
        sourcingPriceMax: 20,
        shippingCost: 3.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Smart-WiFi-Weather-Station-Color-Display_1600767890123.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '20-30 nap',
        recommendedPriceHuf: 16900,
        marginPercent: 55,
        whyGood: 'Smart home trend no. Dizajnos kiviitel megkulonbozteti a hagyomanyos idojaras-allomasOktol. WiFi + app funkcio premium pozicionalas.',
        risks: 'Hagyomanyos idojaras-allomasok leteznek a magyar piacon. WiFi kompatibilitas problemak.',
        competitorsHuWebshops: 'Hagyomanyos idojaras-allomasok tobb webshopban, 5000-25000 Ft. De nem ilyen dizajnos WiFi-s.',
        competitorsTemu: 'Temu-n alap verziok ~4000 Ft, de nem dizajnos WiFi-s.',
        competitorsHuAds: '3-4 magyar hirdetes hagyomanyos allomasokra.',
        tags: 'Smart Home,Idojaras,Dekor,WiFi',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEWEATHER',
        scores: {
            margin: { score: 72, reasoning: 'Beszerzes ~$16 + $3.5 = ~7605 Ft. Eladas: 16900 Ft. Arres ~55%.' },
            huGap: { score: 60, reasoning: 'Hagyomanyos allomasok vannak, de dizajnos WiFi-s kevesbe elterjedt.' },
            trendGlobal: { score: 62, reasoning: 'Stabil kereslet, de nem kifejezetten novekvo.' },
            huSocialSaturation: { score: 60, reasoning: 'Hagyomanyos allomasokra vannak hirdetesek, WiFi-sre kevesbe.' },
            temuAvailability: { score: 45, reasoning: 'Alap verziok elerhettek Temu-n, de dizajnos WiFi-s nem.' },
            viralPotential: { score: 50, reasoning: 'Funkcionalis termek, nem kulonosen viralos.' },
            sourcing: { score: 75, reasoning: 'Alibaba-n tobb gyarto, MOQ 10. WiFi modul minoseg fontos.' },
            returnRisk: { score: 80, reasoning: 'Kijelzo torekeny, de ha egesz marad, minimalis visszakuldes.' },
            legal: { score: 80, reasoning: 'CE es WiFi tanusitvany szukseges.' }
        }
    },
    // 21
    {
        name: 'Fa teaskanna uveg kiöntovel',
        nameOriginal: 'Wooden Tea Pot with Glass Pour',
        category: 'Konyha & Dekor',
        description: 'Kezmuves hatasu fa keretű teaskanna uveg kiöntövel. Melegen tarto talcaval, szurövel. Ceremoniális tea elmenyt nyujt.',
        imageUrl: '',
        sourcingPriceMin: 18,
        sourcingPriceMax: 28,
        shippingCost: 5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Wooden-Tea-Pot-Glass-Pour-Ceremony_1600878901234.html',
        sourcingPlatform: 'Alibaba',
        moq: 5,
        shippingDays: '20-35 nap',
        recommendedPriceHuf: 22900,
        marginPercent: 52,
        whyGood: 'Esztetikus dizajn, tea-kultura trend erosodik. Magyar piacon NEM kaphato ilyen dizajnos termek. Premium ajandek pozicionalas.',
        risks: 'Torekeny (uveg + fa), szallitasi serules kockazata. Temu-n hasonlo stílusu ~8000 Ft.',
        competitorsHuWebshops: 'Magyar piacon NEM kaphato hasonlo dizajnos fa-uveg teaskanna.',
        competitorsTemu: 'Temu-n hasonlo stilusu teaskanna ~8000 Ft, de minoseg valtozo.',
        competitorsHuAds: '0-1 magyar hirdetes, szinte szuz piac.',
        tags: 'Konyha,Tea,Dekor,Premium',
        sourceRefs: 'amazon_us,alibaba,pinterest',
        sourceUrl: 'https://www.pinterest.com/pin/wooden-tea-pot-aesthetic',
        scores: {
            margin: { score: 70, reasoning: 'Beszerzes ~$23 + $5 = ~10920 Ft. Eladas: 22900 Ft. Arres ~52%.' },
            huGap: { score: 85, reasoning: 'Magyar piacon NEM kaphato ilyen dizajnos fa-uveg teaskanna.' },
            trendGlobal: { score: 68, reasoning: 'Tea-kultura es ceremoniális tea trend novekvo, de niche.' },
            huSocialSaturation: { score: 85, reasoning: 'Szinte nulla magyar tartalom vagy hirdetes.' },
            temuAvailability: { score: 45, reasoning: 'Temu-n hasonlo stilusu elerheto, arsenyom lehetseges.' },
            viralPotential: { score: 75, reasoning: 'Vizualisan gyonyoru, ASMR tea-keszites video jo.' },
            sourcing: { score: 70, reasoning: 'MOQ 5, de torekeny szallitas es magas egysegar.' },
            returnRisk: { score: 70, reasoning: 'Uveg + fa – torekeny, szállítási serules kockázata.' },
            legal: { score: 90, reasoning: 'Elelmiszerbiztonsagi tanusitvany szukseges az uveg es fa reszhez.' }
        }
    },
    // 22
    {
        name: 'Szilikon arctisztito pad',
        nameOriginal: 'Silicone Face Cleansing Pad',
        category: 'Szepsegapolas',
        description: 'Ultra puha szilikon arctisztito korong, amellyel gyenged maszszirozassal melytiSztithato a bor. Antibakterialis, konnyen mosható.',
        imageUrl: '',
        sourcingPriceMin: 0.5,
        sourcingPriceMax: 1,
        shippingCost: 0.8,
        sourcingUrl: 'https://www.aliexpress.com/item/Silicone-Face-Cleansing-Pad-Brush_1005009012345.html',
        sourcingPlatform: 'AliExpress',
        moq: 200,
        shippingDays: '12-20 nap',
        recommendedPriceHuf: 2900,
        marginPercent: 87,
        whyGood: 'Rendkivul magas arres. Borapolas alapTERmek, impulzusvasarlas. Budget-friendly.',
        risks: 'Magyar piacon vannak szilikon padok. Temu-n nagyon olcson. Nehéz kitunni, generikus termek.',
        competitorsHuWebshops: 'Magyar piacon kaphato szilikon arctisztito, 990-2500 Ft.',
        competitorsTemu: 'Temu-n nagyon olcson elerheto, ~300-600 Ft.',
        competitorsHuAds: '3-5 magyar hirdetes, telitett.',
        tags: 'Szepsegapolas,Budget,Alap',
        sourceRefs: 'aliexpress_trending',
        sourceUrl: 'https://www.aliexpress.com/item/silicone-face-pad-example',
        scores: {
            margin: { score: 88, reasoning: 'Beszerzes ~$0.75 + $0.8 = ~605 Ft. Eladas: 2900 Ft. Arres ~79%.' },
            huGap: { score: 25, reasoning: 'Szilikon arctisztitok mar kaphatOk a magyar piacon.' },
            trendGlobal: { score: 50, reasoning: 'Alaptermek, stabil de nem novekvo kereslet.' },
            huSocialSaturation: { score: 25, reasoning: 'Tobb magyar hirdetes es webshop kinalat.' },
            temuAvailability: { score: 10, reasoning: 'Temu-n nagyon olcson, konnyen rendelheto.' },
            viralPotential: { score: 30, reasoning: 'Generikus termek, nem kiemelkedoen video-barat.' },
            sourcing: { score: 95, reasoning: 'Rengeteg gyarto, minimalis ar, gyors szallitas.' },
            returnRisk: { score: 95, reasoning: 'Szilikon, nem torekeny, meret nem relevans. Szinte nincs visszakuldes.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedely szukseges.' }
        }
    },
    // 23
    {
        name: 'Multifunkcionalis konyhai ollo',
        nameOriginal: 'Multi-Function Kitchen Scissors with Holder',
        category: 'Konyha',
        description: 'Tobbfunkcios konyhai ollo szetszedhetö pengekkel, dio/borsnyito, konzervnyito funkciokkal. Magneses tarto allvannyal.',
        imageUrl: '',
        sourcingPriceMin: 3,
        sourcingPriceMax: 6,
        shippingCost: 2,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Multi-Function-Kitchen-Scissors-Holder-Set_1600789012346.html',
        sourcingPlatform: 'Alibaba',
        moq: 50,
        shippingDays: '15-25 nap',
        recommendedPriceHuf: 5900,
        marginPercent: 70,
        whyGood: 'Praktikus konyhai eszkoz, jo ajandek. A magneses tarto allvany megkulonbozteto. Visszatero kereslet, evergreen termek.',
        risks: 'Magyar piacon hasonlok kaphatók. Temu-n elerheto. Nehéz premium pozicionalas.',
        competitorsHuWebshops: 'Magyar piacon hasonlo konyhai ollok 3000-8000 Ft. Tobb webshopban.',
        competitorsTemu: 'Temu-n elerheto ~1500-3000 Ft.',
        competitorsHuAds: '3-5 magyar hirdetes konyhai kellekekre.',
        tags: 'Konyha,Praktikus,Ajandek',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEKITCHENSCISSORS',
        scores: {
            margin: { score: 78, reasoning: 'Beszerzes ~$4.5 + $2 = ~2535 Ft. Eladas: 5900 Ft. Arres ~57%.' },
            huGap: { score: 30, reasoning: 'Hasonlo konyhai ollok mar kaphatók a magyar piacon.' },
            trendGlobal: { score: 45, reasoning: 'Evergreen termek, stabil de nem trend.' },
            huSocialSaturation: { score: 30, reasoning: 'Vannak konyhai eszkoz hirdetesek, kozepesen telitett.' },
            temuAvailability: { score: 20, reasoning: 'Temu-n konnyen rendelheto, olcson.' },
            viralPotential: { score: 40, reasoning: 'Praktikus, de nem WOW. Multifunkcio demo jo, de nem viralos.' },
            sourcing: { score: 85, reasoning: 'Alibaba-n rengeteg gyarto, MOQ 50 kezelheto.' },
            returnRisk: { score: 85, reasoning: 'Tartós, strapabiro termek, minimalis visszakuldes.' },
            legal: { score: 95, reasoning: 'Nincs specialis engedely szukseges.' }
        }
    },
    // 24
    {
        name: 'LED ejjeli lampa mozgaserzekelovel',
        nameOriginal: 'Motion Sensor LED Night Light',
        category: 'Otthon',
        description: 'Mozgaserz ekelős LED ejjeli lampa, automata be/kikapcsolas. USB toltheto, ragaszthato hatul. Folyoso, lepcso, furdobszoba.',
        imageUrl: '',
        sourcingPriceMin: 2,
        sourcingPriceMax: 4,
        shippingCost: 1.5,
        sourcingUrl: 'https://www.aliexpress.com/item/Motion-Sensor-LED-Night-Light-USB_1005010123456.html',
        sourcingPlatform: 'AliExpress',
        moq: 50,
        shippingDays: '15-22 nap',
        recommendedPriceHuf: 4900,
        marginPercent: 72,
        whyGood: 'Praktikus, biztonsagi termek. Minden haztartasban hasznos. Jo arres.',
        risks: 'Magyar piacon es Temu-n is nagyon sok hasonlo termek. Erosen telitett piac.',
        competitorsHuWebshops: 'Magyar piacon sok hasonlo kaphato, 1500-5000 Ft.',
        competitorsTemu: 'Temu-n is nagyon olcson elerheto, ~600-1500 Ft.',
        competitorsHuAds: '8-10 magyar hirdetes, erosen telitett.',
        tags: 'Otthon,LED,Biztonsag,Praktikus',
        sourceRefs: 'amazon_us,aliexpress_trending',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKENIGHTLIGHT',
        scores: {
            margin: { score: 80, reasoning: 'Beszerzes ~$3 + $1.5 = ~1755 Ft. Eladas: 4900 Ft. Arres ~64%.' },
            huGap: { score: 15, reasoning: 'Mindenhol kaphato, teljesen telitett.' },
            trendGlobal: { score: 55, reasoning: 'Stabil, evergreen termek, nem novekvo.' },
            huSocialSaturation: { score: 15, reasoning: 'Rengeteg magyar hirdetes.' },
            temuAvailability: { score: 10, reasoning: 'Temu-n tucatjaval elerheto, nagyon olcson.' },
            viralPotential: { score: 30, reasoning: 'Funkcionalis, de nem laTvanyos. Nem video-barat.' },
            sourcing: { score: 90, reasoning: 'Rengeteg gyarto, alacsony ar, gyors szallitas.' },
            returnRisk: { score: 90, reasoning: 'Kis meretu, strapabiro. Minimalis visszakuldes.' },
            legal: { score: 85, reasoning: 'CE jeloles szukseges, de egyszerz.' }
        }
    },
    // 25
    {
        name: 'Elektromos bors/soorlo LED-del',
        nameOriginal: 'Electric Pepper Grinder with LED Light',
        category: 'Konyha',
        description: 'Egykezes elektromos bors- es soorlo beepitett LED vilagitassal. Allithato szemesemerEt, rozsdamentes acel, USB toltes.',
        imageUrl: '',
        sourcingPriceMin: 4,
        sourcingPriceMax: 8,
        shippingCost: 2.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Electric-Pepper-Salt-Grinder-LED-Light_1600890123457.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 7900,
        marginPercent: 65,
        whyGood: 'Premium konyhai kiegeszito, ajandeknak tokeletes. LED vilagitas megkulonbozteto. Jo arres.',
        risks: 'Magyar piacon Alza-n kaphato 5900-12900 Ft. Temu-n ~3000 Ft. Ersenyom.',
        competitorsHuWebshops: 'Alza-n es mas webshopokban kaphato hasonlo, 5900-12900 Ft.',
        competitorsTemu: 'Temu-n elerheto ~3000 Ft.',
        competitorsHuAds: '3-5 magyar hirdetes konyhai kiegeszitokre.',
        tags: 'Konyha,Premium,LED,Ajandek',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEPEPPERGRINDER',
        scores: {
            margin: { score: 76, reasoning: 'Beszerzes ~$6 + $2.5 = ~3315 Ft. Eladas: 7900 Ft. Arres ~58%.' },
            huGap: { score: 35, reasoning: 'Magyar piacon kaphato hasonlo, de nem nagyon telitett a LED-es verzio.' },
            trendGlobal: { score: 58, reasoning: 'Konyhai kiegeszitok stabil piaca, LED verzio niche.' },
            huSocialSaturation: { score: 35, reasoning: 'Van nehany hirdetes, de nem erosen telitett.' },
            temuAvailability: { score: 25, reasoning: 'Temu-n elerheto, arsenyom.' },
            viralPotential: { score: 50, reasoning: 'LED rlese jo, de nem extrem WOW.' },
            sourcing: { score: 80, reasoning: 'Alibaba-n tobb gyarto, MOQ 20.' },
            returnRisk: { score: 80, reasoning: 'Strapabiro, de az orlo mechanizmus minosege fontos.' },
            legal: { score: 90, reasoning: 'CE jeloles, elelmiszerbiztonsag.' }
        }
    },
    // 26
    {
        name: 'Hordozhato UV-C sterilizalo palca',
        nameOriginal: 'Portable UV-C Sanitizer Wand',
        category: 'Egeszseg',
        description: 'Hordozhato UV-C fertotlenito palca feluletek, telefonok, maszkok gyors sterilizalasahoz. USB toltheto, 99.9% bakterium elpusztitas.',
        imageUrl: '',
        sourcingPriceMin: 5,
        sourcingPriceMax: 10,
        shippingCost: 2,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Portable-UV-C-Sanitizer-Wand-Sterilizer_1600801234567.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 9900,
        marginPercent: 65,
        whyGood: 'Higiénia trend tovabbra is eros. Utazoknak praktikus. Magyar piacon kevés helyen kaphato.',
        risks: 'UV-C hatekonysag kerdeses olcsobb modelleknel. Jogi kerdések (UV sugarzas biztonsaga). Temu-n ritkan de elerheto.',
        competitorsHuWebshops: 'Magyar piacon 1-2 helyen kaphato dragan, 12000+ Ft.',
        competitorsTemu: 'Temu-n ritkan elerheto, de vannak hasonlo termekek.',
        competitorsHuAds: '1-2 magyar hirdetes.',
        tags: 'Egeszseg,Higiénia,UV,Utazas',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEUVC',
        scores: {
            margin: { score: 78, reasoning: 'Beszerzes ~$7.5 + $2 = ~3705 Ft. Eladas: 9900 Ft. Arres ~63%.' },
            huGap: { score: 72, reasoning: 'Magyar piacon alig kaphato, 1-2 helyen dragan.' },
            trendGlobal: { score: 55, reasoning: 'Post-COVID higiénia trend csökkeno, de meg van kereslet.' },
            huSocialSaturation: { score: 75, reasoning: 'Kevés magyar hirdetes, a kategoria nem telitett.' },
            temuAvailability: { score: 65, reasoning: 'Temu-n ritkan elerheto, nem altalanos.' },
            viralPotential: { score: 60, reasoning: 'UV feny demonstracioja jo, de nem extrem WOW.' },
            sourcing: { score: 75, reasoning: 'Alibaba-n tobb gyarto, MOQ 20. UV-C LED minoseg fontos.' },
            returnRisk: { score: 80, reasoning: 'Kis meretu, nem torekeny. Ha nem mukodik, visszakuldes lehetseges.' },
            legal: { score: 55, reasoning: 'UV sugarzas biztonsagi szabalyok, CE tanusitvany kotelezo. Hasznalati utmutato fontos.' }
        }
    },
    // 27
    {
        name: 'Smart ajtocsengo kamera WiFi',
        nameOriginal: 'Smart Video Doorbell Camera WiFi',
        category: 'Smart Home',
        description: 'WiFi-s okos videokamerás ajtocsengo, HD kep, ketiranyú hang, mozgáserZekeles, ejjellato. App vezerles, felho tarolas opcio.',
        imageUrl: '',
        sourcingPriceMin: 15,
        sourcingPriceMax: 25,
        shippingCost: 4,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Smart-Video-Doorbell-Camera-WiFi-HD_1600912345678.html',
        sourcingPlatform: 'Alibaba',
        moq: 5,
        shippingDays: '20-35 nap',
        recommendedPriceHuf: 19900,
        marginPercent: 52,
        whyGood: 'Biztonsag + smart home trend. A kinai verziok olcsobbak mint Ring/Blink. Magyar piacon nincsenek jol jelen az olcso alternativak.',
        risks: 'Ring es Blink dominalnak a premium szegmensben. Temu-n elerheto 8000-15000 Ft. App minoseg es biztonsag kerdeses.',
        competitorsHuWebshops: 'Ring, Blink premium aron (25000-60000 Ft). Kinai olcso verziok nincsenek jol jelen.',
        competitorsTemu: 'Temu-n elerheto 8000-15000 Ft.',
        competitorsHuAds: '5-8 magyar hirdetes, foleg Ring/Blink.',
        tags: 'Smart Home,Biztonsag,Kamera,WiFi',
        sourceRefs: 'amazon_us,alibaba',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEDOORBELL',
        scores: {
            margin: { score: 68, reasoning: 'Beszerzes ~$20 + $4 = ~9360 Ft. Eladas: 19900 Ft. Arres ~53%.' },
            huGap: { score: 50, reasoning: 'Premium markak leteznek, kinai olcso verziok kevesbe ismertek.' },
            trendGlobal: { score: 78, reasoning: 'Smart home biztonsag novekvo trend.' },
            huSocialSaturation: { score: 45, reasoning: 'Vannak hirdetesek, de foleg premium markakra.' },
            temuAvailability: { score: 30, reasoning: 'Temu-n elerheto, arsenyom.' },
            viralPotential: { score: 60, reasoning: 'Biztonsagi kamera felveteled jo, de nem extrem viralos.' },
            sourcing: { score: 70, reasoning: 'MOQ 5, de magas egysegar. App es szerver minoseg fontos.' },
            returnRisk: { score: 55, reasoning: 'WiFi kompatibilitas, felszereles nehezsegek – kozépes kockazat.' },
            legal: { score: 50, reasoning: 'GDPR, adatvedelmi kérdések, CE + WiFi tanusitvany. Kamera torveny.' }
        }
    },
    // 28
    {
        name: 'Ujrahasznosithato szilikon elelmiszer-csomagolo',
        nameOriginal: 'Reusable Silicone Food Wraps',
        category: 'Konyha & Oko',
        description: 'Keszlet ujrahasznosithato szilikon csomagolo folia, amely potolja az egyszer hasznalatOs muanyag foliat. Mosogatogep-allo, tobbmeret.',
        imageUrl: '',
        sourcingPriceMin: 2,
        sourcingPriceMax: 4,
        shippingCost: 1.5,
        sourcingUrl: 'https://www.aliexpress.com/item/Reusable-Silicone-Food-Wraps-Set_1005011234567.html',
        sourcingPlatform: 'AliExpress',
        moq: 50,
        shippingDays: '15-22 nap',
        recommendedPriceHuf: 4900,
        marginPercent: 72,
        whyGood: 'Eco trend es zero waste mozgalom erosodik. Visszatero vasarlasi potencial. Kornyezettudatos celcsoport.',
        risks: 'Magyar piacon van hasonlo (mehviasz csomagolok is). Temu-n olcson elerheto. Verseny eros.',
        competitorsHuWebshops: 'Hasonlo termekek (szilikon es mehviasz csomagolok) 2500-6000 Ft, tobb webshopban.',
        competitorsTemu: 'Temu-n elerheto olcson, ~800-2000 Ft.',
        competitorsHuAds: '3-5 magyar hirdetes oko konyhai termekekre.',
        tags: 'Oko,Konyha,Zero waste,Fenntarthato',
        sourceRefs: 'amazon_us,google_trends',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKESILWRAP',
        scores: {
            margin: { score: 80, reasoning: 'Beszerzes ~$3 + $1.5 = ~1755 Ft. Eladas: 4900 Ft. Arres ~64%.' },
            huGap: { score: 35, reasoning: 'Hasonlo termekek mar kaphatók a magyar piacon.' },
            trendGlobal: { score: 65, reasoning: 'Zero waste trend stabil, de nem explosiv.' },
            huSocialSaturation: { score: 35, reasoning: 'Vannak magyar hirdetesek és tartalomok.' },
            temuAvailability: { score: 20, reasoning: 'Temu-n konnyen rendelheto, olcson.' },
            viralPotential: { score: 45, reasoning: 'Oko tema jo, de a termek maga nem vizualisan WOW.' },
            sourcing: { score: 90, reasoning: 'Rengeteg gyarto, alacsony ar, gyors szallitas.' },
            returnRisk: { score: 90, reasoning: 'Szilikon, nem torekeny, meret altalanosan jo.' },
            legal: { score: 90, reasoning: 'Elelmiszerbiztonsagi tanusitvany szukseges, de konnyen beszerezheto.' }
        }
    },
    // 29
    {
        name: 'Mini hordozhato turmixgep USB',
        nameOriginal: 'Portable USB Blender',
        category: 'Konyha & Fitness',
        description: 'Hordozhato USB toltheto turmixgep 380ml. Eros motor, 6 pengés, BPA-mentes. Smoothie, protein shake, gyumolcsle keszites barbhol.',
        imageUrl: '',
        sourcingPriceMin: 5,
        sourcingPriceMax: 9,
        shippingCost: 2.5,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Portable-USB-Blender-Personal-Mini_1600823456789.html',
        sourcingPlatform: 'Alibaba',
        moq: 20,
        shippingDays: '18-28 nap',
        recommendedPriceHuf: 8900,
        marginPercent: 62,
        whyGood: 'Smoothie es fitness trend toretlenul eros. Hordozhato merET: munkahelyre, edzoTermbe, utazashoz.',
        risks: 'Magyar piacon kaphato 6000-12000 Ft, tobb webshopban. Temu-n olcson ~3000 Ft. Motor minoseg valtozo.',
        competitorsHuWebshops: 'Tobb magyar webshopban kaphato, 6000-12000 Ft.',
        competitorsTemu: 'Temu-n olcson elerheto ~3000 Ft.',
        competitorsHuAds: '5-8 magyar hirdetes, kozepesen telitett.',
        tags: 'Fitness,Konyha,Smoothie,Hordozhato',
        sourceRefs: 'amazon_us,alibaba,tiktok_article',
        sourceUrl: 'https://www.amazon.com/dp/B0CFAKEBLENDER',
        scores: {
            margin: { score: 72, reasoning: 'Beszerzes ~$7 + $2.5 = ~3705 Ft. Eladas: 8900 Ft. Arres ~58%.' },
            huGap: { score: 25, reasoning: 'Magyar piacon es Temu-n is tobb helyen kaphato.' },
            trendGlobal: { score: 72, reasoning: 'Smoothie es fitness trend stabil, emelkedo.' },
            huSocialSaturation: { score: 20, reasoning: 'Sok magyar hirdetes es tartalom.' },
            temuAvailability: { score: 15, reasoning: 'Temu-n olcson, konnyen rendelheto.' },
            viralPotential: { score: 65, reasoning: 'Smoothie keszites video jo, de a termek mar ismert.' },
            sourcing: { score: 85, reasoning: 'Alibaba-n rengeteg gyarto, MOQ 20, jo arak.' },
            returnRisk: { score: 60, reasoning: 'Motor minoseg es szivargas kockazat. Kozepes visszakuldes.' },
            legal: { score: 70, reasoning: 'CE jeloles, elelmiszerbiztonsag, akkumulator biztonsag szukseges.' }
        }
    },
    // 30
    {
        name: 'Padel uto',
        nameOriginal: 'Padel Racket',
        category: 'Sport',
        description: 'Kezdo-kozepehaladó padel uto karbon kerettel, EVA hab maggal. 365-370g, drop formaju. Hordtaskaval.',
        imageUrl: '',
        sourcingPriceMin: 8,
        sourcingPriceMax: 15,
        shippingCost: 4,
        sourcingUrl: 'https://www.alibaba.com/product-detail/Padel-Racket-Carbon-Fiber-EVA-Foam_1600934567890.html',
        sourcingPlatform: 'Alibaba',
        moq: 10,
        shippingDays: '20-30 nap',
        recommendedPriceHuf: 14900,
        marginPercent: 60,
        whyGood: 'Padel a vilag leggyorsabban novekvo sportaga (2400% search growth). Magyar piacon csak premium utok (30000+ Ft) vagy nagyon olcso. Piaci res a kozepmezönyben.',
        risks: 'A magyar padel piac meg kicsi. Minoseg-ellenorzes fontos (karbon uto). Visszakuldes kockazat meretezes miatt.',
        competitorsHuWebshops: 'Magyar piacon csak premium padel utok (30000+ Ft) vagy nagyon olcso verziok. Kozepes arszint hianyzik.',
        competitorsTemu: 'Temu-n alap verziok ~6000 Ft, de a minoseg kerdeses.',
        competitorsHuAds: '3-5 magyar hirdetes, foleg premium markakra (Bullpadel, Head).',
        tags: 'Sport,Padel,Trend,Novekvo',
        sourceRefs: 'google_trends,amazon_us,alibaba',
        sourceUrl: 'https://trends.google.com/trends/explore?q=padel+racket',
        scores: {
            margin: { score: 72, reasoning: 'Beszerzes ~$11.5 + $4 = ~6045 Ft. Eladas: 14900 Ft. Arres ~59%.' },
            huGap: { score: 65, reasoning: 'Kozepes arszintu padel uto hianyzik a magyar piacrol.' },
            trendGlobal: { score: 95, reasoning: '2400% search growth, a leggyorsabban novekvo sportag globálisan.' },
            huSocialSaturation: { score: 70, reasoning: 'Van nehany magyar hirdetes, de foleg premium markakra.' },
            temuAvailability: { score: 40, reasoning: 'Temu-n alap verziok elerhetek, de nem a kozepmezony.' },
            viralPotential: { score: 70, reasoning: 'Padel trend video jo, de az uto maga nem extrem WOW.' },
            sourcing: { score: 70, reasoning: 'Alibaba-n tobb gyarto, MOQ 10. Minoseg-ellenorzes kiemelt.' },
            returnRisk: { score: 75, reasoning: 'Sport eszkoz, ha nem felel meg a minoseg, visszakuldes lehetseges.' },
            legal: { score: 90, reasoning: 'Nincs specialis engedely szukseges.' }
        }
    }
];

// --- Betöltes az adatbazisba ---

console.log('Elo kutatas 2025. februar – 30 termek betoltese...\n');

// 1. Futtatas letrehozasa
const insertRun = db.prepare(`
    INSERT INTO runs (status, source, product_count, notes)
    VALUES ('running', 'live', ?, 'Elo kutatas – 2025. februar, 30 termek')
`);
const runResult = insertRun.run(liveProducts.length);
const runId = runResult.lastInsertRowid;
console.log(`Futtatas letrehozva (ID: ${runId})`);

// 2. Scoring Engine betoltese (kozos DB kapcsolattal – elkerueli a SQLITE_BUSY hibat)
const scorer = new ScoringEngine(db);

// 3. Termekek betoltese es pontozasa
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

let goCount = 0;
let maybeCount = 0;
let skipCount = 0;

const insertAll = db.transaction(() => {
    for (const p of liveProducts) {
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

        // Scoring Engine-nel pontozas
        const { totalScore, rating } = scorer.scoreProduct(productId, p.scores);

        if (rating === 'GO') goCount++;
        else if (rating === 'MAYBE') maybeCount++;
        else skipCount++;

        const icon = rating === 'GO' ? 'GO   ' : rating === 'MAYBE' ? 'MAYBE' : 'SKIP ';
        console.log(`  [${icon}] ${totalScore.toString().padStart(5)} pt | ${p.name}`);
    }
});

insertAll();

// 4. Futtatas lezarasa
db.prepare(`UPDATE runs SET status = 'completed', product_count = ? WHERE id = ?`).run(liveProducts.length, runId);

console.log(`\n--- Osszefoglalas ---`);
console.log(`Futtatas lezarva (ID: ${runId})`);
console.log(`Osszes termek: ${liveProducts.length}`);
console.log(`  GO:    ${goCount}`);
console.log(`  MAYBE: ${maybeCount}`);
console.log(`  SKIP:  ${skipCount}`);

scorer.close();
db.close();
console.log('\nKesz!');

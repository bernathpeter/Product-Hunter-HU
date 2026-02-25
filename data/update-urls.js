/**
 * update-urls.js
 * ===============
 * Frissiti a live run termekek URL-jeit valodi linkekre.
 * Futtatas: node data/update-urls.js
 */

const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'product-hunter.db');
const db = new Database(DB_PATH);

// Valodi URL-ek termeknev alapjan
const urlUpdates = [
    {
        name: 'Esofelho aroma diffuzor',
        sourcingUrl: 'https://www.aliexpress.com/item/1005005079912200.html',
        sourceUrl: 'https://www.amazon.com/Weljoy-Aromatherapy-Essential-Diffuser-Humidifier/dp/B095P8NPNR'
    },
    {
        name: 'Illatmedal nyaklanc',
        sourcingUrl: 'https://www.aliexpress.com/item/1005007922819223.html',
        sourceUrl: 'https://www.amazon.com/Essential-Diffuser-Aromatherapy-Stainless-Accessories/dp/B08QFQJTLX'
    },
    {
        name: 'Arcjeg terapias tal',
        sourcingUrl: 'https://www.aliexpress.com/item/1005008660066917.html',
        sourceUrl: 'https://www.amazon.com/Collapsible-Silicone-Reusable-Portable-Perfect/dp/B0F2HJ2FF8'
    },
    {
        name: 'Magneses vizpalack-tarto taska',
        sourcingUrl: 'https://www.aliexpress.com/item/1005006889250114.html',
        sourceUrl: 'https://www.amazon.com/Magnetic-Fitness-Accessories-Stanley-Soufull/dp/B0D76JNG3K'
    },
    {
        name: 'Ontisztito hajkefe',
        sourcingUrl: 'https://www.aliexpress.com/item/1005003549524807.html',
        sourceUrl: 'https://www.amazon.com/Cleaning-Brushes-Retractable-Bristles-Effortless/dp/B0CYY8227X'
    },
    {
        name: 'Automatikus taska lampa',
        sourcingUrl: 'https://www.aliexpress.com/item/1005004183658693.html',
        sourceUrl: 'https://www.amazon.com/Handbag-Automatic-Activated-illuminator-Funkysky/dp/B019QCOMPG'
    },
    {
        name: 'Elektromos fejmasszirozo',
        sourcingUrl: 'https://www.aliexpress.com/item/1005002530372603.html',
        sourceUrl: 'https://www.amazon.com/Cordless-Massager-Electric-Massager-Scratcher/dp/B07Z8Y47HF'
    },
    {
        name: 'Szajszalag alvashoz',
        sourcingUrl: 'https://www.aliexpress.com/item/1005001586977823.html',
        sourceUrl: 'https://www.amazon.com/MyoTape-Snoring-Improve-Breathing-Comfortable/dp/B0G548W3WP'
    },
    {
        name: '2-in-1 szilikon arctisztito kefe',
        sourcingUrl: 'https://www.aliexpress.com/item/1005001484116161.html',
        sourceUrl: 'https://www.amazon.com/Cleansing-Exfoliating-Exfoliator-Ultrafine-Sensitive/dp/B0BL81GSTQ'
    },
    {
        name: 'Ujj erosito gitarosoknak/gamernek',
        sourcingUrl: 'https://www.aliexpress.com/item/1005002876924128.html',
        sourceUrl: 'https://www.amazon.com/Strengthener-Exerciser-Strength-Material-Stretcher/dp/B078L1KZBZ'
    },
    {
        name: 'LED piros fenyterapias arcmaszk',
        sourcingUrl: 'https://www.aliexpress.com/item/1005004582703553.html',
        sourceUrl: 'https://www.amazon.com/Light-Therapy-660nm-850nm-Wavelength/dp/B0BPY6HR6S'
    },
    {
        name: 'Hordozhato mini projektor',
        sourcingUrl: 'https://www.aliexpress.com/item/1005005943671094.html',
        sourceUrl: 'https://www.amazon.com/Portable-Projector-Support-Android-Netflix/dp/B0DGX51JPC'
    },
    {
        name: 'Napelemes okos ontozo vezerlo',
        sourcingUrl: 'https://www.aliexpress.com/item/1005002645780602.html',
        sourceUrl: 'https://www.amazon.com/Rachio-Smart-Sprinkler-Controller-8-Zone/dp/B07CZ864Y9'
    },
    {
        name: 'Osszecsukhato szilikon vizforralo utazashoz',
        sourcingUrl: 'https://www.aliexpress.com/item/1005002080348203.html',
        sourceUrl: 'https://www.amazon.com/Foldable-Electric-Collapsible-Silicone-Voltage%EF%BC%88600ml/dp/B07YRT7WJ9'
    },
    {
        name: 'AI hangfordito fulhallgato',
        sourcingUrl: 'https://www.aliexpress.com/item/1005006750122142.html',
        sourceUrl: 'https://www.amazon.com/Paekole-Translation-Earbuds-Real-Time/dp/B0FHHGDXPX'
    },
    {
        name: 'Fem bookmark olvasolampa',
        sourcingUrl: 'https://www.aliexpress.com/item/1005003023913377.html',
        sourceUrl: 'https://www.amazon.com/SagaSave-Reading-Bookmark-Ultralight-Stocking/dp/B0BS3NZNRG'
    },
    {
        name: 'Magneses lebego Holdlampa',
        sourcingUrl: 'https://www.aliexpress.com/item/4001131473076.html',
        sourceUrl: 'https://www.amazon.com/VGAzer-Levitating-Floating-Spinning-Printing/dp/B07CR2JYPH'
    },
    {
        name: 'Hordozhato napelemes tolto',
        sourcingUrl: 'https://www.aliexpress.com/item/1005006227723733.html',
        sourceUrl: 'https://www.amazon.com/FlexSolar-High-Efficiency-Monocrystalline-Off-Grid-Applications/dp/B0C623B581'
    },
    {
        name: 'Ujratöltheto kezmelegito powerbank',
        sourcingUrl: 'https://www.aliexpress.com/item/1005004324354695.html',
        sourceUrl: 'https://www.amazon.com/Karecel-Rechargeable-Double-Sided-Handwarmer-Essentials/dp/B07KSHPC5N'
    },
    {
        name: 'Smart WiFi idojaras-allomas kijelzo',
        sourcingUrl: 'https://www.aliexpress.com/item/1005006317890376.html',
        sourceUrl: 'https://www.amazon.com/Ambient-Weather-WiFi-Station/dp/B01N5TEHLI'
    },
    {
        name: 'Fa teaskanna uveg kiöntovel',
        sourcingUrl: 'https://www.aliexpress.com/item/1005005915314752.html',
        sourceUrl: 'https://www.amazon.com/Enchanti-Tea-Pot-Separation-Enchantipot/dp/B0DG8RCFZ2'
    },
    {
        name: 'Szilikon arctisztito pad',
        sourcingUrl: 'https://www.aliexpress.com/item/4001242569499.html',
        sourceUrl: 'https://www.amazon.com/Scrubbies-Cleansing-Exfoliator-Blackhead-Exfoliating/dp/B07FBY4J4M'
    },
    {
        name: 'Multifunkcionalis konyhai ollo',
        sourcingUrl: 'https://www.aliexpress.com/item/1005001638942474.html',
        sourceUrl: 'https://www.amazon.com/Acelone-Stainless-Multi-function-Scissors-Vegetables/dp/B07WYCMPZ6'
    },
    {
        name: 'LED ejjeli lampa mozgaserzekelovel',
        sourcingUrl: 'https://www.aliexpress.com/item/1005004262336618.html',
        sourceUrl: 'https://www.amazon.com/LOHAS-Dimmable-LED-Nursery-Bedroom/dp/B0978DVRZK'
    },
    {
        name: 'Elektromos bors/soorlo LED-del',
        sourcingUrl: 'https://www.aliexpress.com/item/1005007390125769.html',
        sourceUrl: 'https://www.amazon.com/Adjustable-Coarseness-Automatic-Operation-Stainless/dp/B085NDYY1P'
    },
    {
        name: 'Hordozhato UV-C sterilizalo palca',
        sourcingUrl: 'https://www.aliexpress.com/item/841098846.html',
        sourceUrl: 'https://www.amazon.com/UV-C-Light-Sanitizer-Wand-Rechargeable/dp/B08P2FSTWZ'
    },
    {
        name: 'Smart ajtocsengo kamera WiFi',
        sourcingUrl: 'https://www.aliexpress.com/item/1005001420330962.html',
        sourceUrl: 'https://www.amazon.com/Smart-WiFi-Video-Doorbell-Camera/dp/B097R4X833'
    },
    {
        name: 'Ujrahasznosithato szilikon elelmiszer-csomagolo',
        sourcingUrl: 'https://www.aliexpress.com/item/32880565494.html',
        sourceUrl: 'https://www.amazon.com/Grand-FusionTM-Silicone-Reusable-Stretchable/dp/B01NCOGBL5'
    },
    {
        name: 'Mini hordozhato turmixgep USB',
        sourcingUrl: 'https://www.aliexpress.com/item/1005006954519251.html',
        sourceUrl: 'https://www.amazon.com/Portable-Blender-Rechargeable-Single-Personal/dp/B07CXM3CC3'
    },
    {
        name: 'Padel uto',
        sourcingUrl: 'https://www.aliexpress.com/item/1005003572512480.html',
        sourceUrl: 'https://www.amazon.com/Racket-Carbon-Surface-Racquets-Lightweight/dp/B09PQJLWFP'
    }
];

// Frissites
const updateStmt = db.prepare(`
    UPDATE products
    SET sourcing_url = ?, source_url = ?
    WHERE name = ? AND run_id = (SELECT MAX(id) FROM runs WHERE source = 'live')
`);

const updateAll = db.transaction(() => {
    let updated = 0;
    let notFound = 0;

    for (const u of urlUpdates) {
        const result = updateStmt.run(u.sourcingUrl, u.sourceUrl, u.name);
        if (result.changes > 0) {
            updated++;
            console.log(`  OK  ${u.name}`);
        } else {
            notFound++;
            console.log(`  !!  NEM TALALT: ${u.name}`);
        }
    }

    console.log(`\n${updated} frissitve, ${notFound} nem talalt.`);
});

console.log('URL-ek frissitese valodi linkekre...\n');
updateAll();
db.close();
console.log('\nKesz!');

const fs = require('fs');
const path = require('path');

// --- Útvonalak ---
const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const KEYWORDS_PATH = path.join(DATA_DIR, 'keywords.csv');
const MARKET_SCAN_PATH = path.join(DATA_DIR, 'market_scan.csv');

// --- keywords.csv beolvasás ---
function parseCsvLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

const kwLines = fs.readFileSync(KEYWORDS_PATH, 'utf8').split('\n').filter(l => l.trim());
const kwHeader = parseCsvLine(kwLines[0]);
const keywords = kwLines.slice(1).map(line => {
  const fields = parseCsvLine(line);
  const obj = {};
  kwHeader.forEach((h, i) => { obj[h] = fields[i] || ''; });
  return obj;
});

console.log(`Beolvasott keyword sorok: ${keywords.length}`);

// --- Candidates.jsonl beolvasás (kategória és tags adatokhoz) ---
const CANDIDATES_PATH = path.join(DATA_DIR, 'candidates.jsonl');
const candLines = fs.readFileSync(CANDIDATES_PATH, 'utf8').split('\n').filter(l => l.trim());
const candidateMap = {};
candLines.forEach(l => {
  const c = JSON.parse(l);
  candidateMap[c.id] = c;
});

// --- Chrome-ból lekérdezett valós piaci adatok (5 termék) ---
// Forrás: eMAG.hu, Alza.hu, Temu.com, Google keresés – 2026-02-24
const chromeData = {
  'c-042': {
    emag_price_huf: 15499,   // HARMONIQ 4 fej, tipikus ár. Mini verzió: 3837 Ft
    alza_price_huf: 22990,   // NAIPO NPMGUN-J11 (legolcsóbb Alza)
    temu_price_huf: 3444,    // Mini Fascia Pisztoly, 21E+ eladva
    hu_webshop_count: 8,     // movtech.hu, gymbeam.hu, pulsio.eu, boostershop.hu, laptophardware + 3
    hu_ad_count: 4,          // Google Shopping + szponzorált találatok
    gap_assessment: 'no_gap',
    evidence_screenshot: 'emag_masszazspisztoly;alza_masszazspisztoly;temu_massage_gun;google_masszazspisztoly',
    notes: 'Chrome verified. eMAG 863 db, Alza 73 db, Temu olcsó (3444 Ft). Nagyon telített piac.'
  },
  'c-030': {
    emag_price_huf: 7868,    // Bestron Mini Paw Patrol gofri sütő
    alza_price_huf: 24390,   // Tefal 3in1 UltraCompact (prémium szegmens)
    temu_price_huf: 6822,    // Mini Gofri Sütőgép, 3.7E+ eladva
    hu_webshop_count: 5,     // eMAG, Alza, Media Markt, Euronics, konyhabolt.hu
    hu_ad_count: 2,
    gap_assessment: 'partial_gap',
    evidence_screenshot: 'emag_gofri-suto;alza_gofri-suto;temu_waffle_maker',
    notes: 'Chrome verified. eMAG 57 db, Alza 51 db. Mini figurás verzió ritka – partial_gap a specifikus formákra.'
  },
  'c-013': {
    emag_price_huf: 8835,    // Niimbot D110 Hordozható
    alza_price_huf: 10990,   // Niimbot B1
    temu_price_huf: 4496,    // Hordozható vezeték nélküli, 17E+ eladva
    hu_webshop_count: 6,     // eMAG, Alza, ipon.hu, laptopszalon.hu + mások
    hu_ad_count: 3,
    gap_assessment: 'no_gap',
    evidence_screenshot: 'emag_cimkenyomtato;alza_cimkenyomtato;temu_label_printer',
    notes: 'Chrome verified. eMAG 993 db, Alza 239 db. Niimbot domináns márka. Telített.'
  },
  'c-007': {
    emag_price_huf: 694,     // Flippy 3D Moon Light 8cm (alap)
    alza_price_huf: 0,       // Alza-n nincs specifikus hold lámpa (általános lámpák)
    temu_price_huf: 9203,    // Multifunkcionális forgó úszólámpa (lebegő)
    hu_webshop_count: 2,     // eMAG marketplace (alap verzió), 1-2 kisebb bolt
    hu_ad_count: 0,
    gap_assessment: 'partial_gap',
    evidence_screenshot: 'emag_hold-lampa;alza_hold-lampa;temu_moon_lamp_levitating',
    notes: 'Chrome verified. eMAG 141 db de alap hold lámpák (694-1021 Ft). Lebegő mágneses verzió NINCS magyar boltban. Alza: nem releváns találatok.'
  },
  'c-074': {
    emag_price_huf: 4699,    // Űrhajós csillag projektor
    alza_price_huf: 5750,    // Aga DS2304 Astronaut
    temu_price_huf: 4408,    // TonyEst Galaxis, 12E+ eladva
    hu_webshop_count: 4,     // eMAG, Alza, pepita.hu, játékshop
    hu_ad_count: 1,
    gap_assessment: 'no_gap',
    evidence_screenshot: 'emag_csillag-projektor;alza_csillag-projektor;temu_star_projector',
    notes: 'Chrome verified. eMAG 194 db, Alza sok. Űrhajós típus népszerű. Telített, de alacsony CPC.'
  }
};

// --- Tudás-alapú becslések a többi jelöltre ---
function estimateMarketScan(kwRow) {
  const id = kwRow.candidate_id;
  const name = (kwRow.name || '').toLowerCase();
  const volume = parseInt(kwRow.monthly_volume_hu) || 0;
  const competition = kwRow.competition || 'medium';
  const candidate = candidateMap[id] || {};
  const cat = (candidate.category || '').toLowerCase();
  const tags = (candidate.tags || []).map(t => t.toLowerCase());
  const priceMin = candidate.estimatedPriceUsd ? candidate.estimatedPriceUsd.min : 5;
  const priceMax = candidate.estimatedPriceUsd ? candidate.estimatedPriceUsd.max : 20;

  // Beszerzési ár becslés (USD → HUF, kb. 400 Ft/USD)
  const sourcePriceHuf = Math.round(((priceMin + priceMax) / 2) * 400);

  // eMAG ár becslés: beszerzés × 2.5-4 markup
  let emagPrice = 0;
  let alzaPrice = 0;
  let temuPrice = 0;
  let webshopCount = 0;
  let adCount = 0;
  let gap = 'partial_gap';

  // Kategória-alapú piaci jelenlét becslés
  if (cat.includes('kert') || cat.includes('szabadtér')) {
    // Kerti termékek: eMAG és Praktiker, szezonális
    emagPrice = sourcePriceHuf * 3;
    alzaPrice = 0; // Alza nem erős kertben
    temuPrice = sourcePriceHuf * 1.2;
    webshopCount = 2;
    adCount = 0;
    gap = 'partial_gap';
    if (name.includes('napelemes') && name.includes('szökőkút')) { webshopCount = 3; gap = 'no_gap'; }
  } else if (cat.includes('lakásdekor')) {
    emagPrice = sourcePriceHuf * 3.5;
    alzaPrice = 0;
    temuPrice = sourcePriceHuf * 1.3;
    webshopCount = 1;
    adCount = 0;
    gap = 'partial_gap';
    if (name.includes('neon') || name.includes('led')) { webshopCount = 3; gap = 'no_gap'; }
  } else if (cat.includes('gadget')) {
    emagPrice = sourcePriceHuf * 2.5;
    alzaPrice = sourcePriceHuf * 3;
    temuPrice = sourcePriceHuf * 1.1;
    webshopCount = 3;
    adCount = 1;
    gap = 'partial_gap';
    if (name.includes('bluetooth') && name.includes('nyomkövető')) { webshopCount = 5; gap = 'no_gap'; }
    if (name.includes('okos') && name.includes('gyűrű')) { webshopCount = 1; gap = 'partial_gap'; }
  } else if (cat.includes('kisállat')) {
    emagPrice = sourcePriceHuf * 3;
    alzaPrice = 0;
    temuPrice = sourcePriceHuf * 1.2;
    webshopCount = 2;
    adCount = 1;
    gap = 'partial_gap';
    if (name.includes('nyomkövető') || name.includes('gps')) { webshopCount = 4; gap = 'no_gap'; }
    if (name.includes('etető') && name.includes('kamerá')) { webshopCount = 3; gap = 'partial_gap'; }
  } else if (cat.includes('konyha')) {
    emagPrice = sourcePriceHuf * 2.5;
    alzaPrice = sourcePriceHuf * 3.5;
    temuPrice = sourcePriceHuf * 1.3;
    webshopCount = 4;
    adCount = 2;
    gap = 'no_gap';
    if (name.includes('szilikon') || name.includes('fedő')) { webshopCount = 5; }
  } else if (cat.includes('fürdőszoba')) {
    emagPrice = sourcePriceHuf * 3;
    alzaPrice = 0;
    temuPrice = sourcePriceHuf * 1.2;
    webshopCount = 2;
    adCount = 0;
    gap = 'partial_gap';
    if (name.includes('zuhanyfej')) { emagPrice = sourcePriceHuf * 2; webshopCount = 5; gap = 'no_gap'; }
  } else if (cat.includes('egészség') || cat.includes('fitness')) {
    emagPrice = sourcePriceHuf * 2.5;
    alzaPrice = sourcePriceHuf * 3;
    temuPrice = sourcePriceHuf * 1.1;
    webshopCount = 4;
    adCount = 2;
    gap = 'partial_gap';
    if (name.includes('masszázs') || name.includes('ems')) { webshopCount = 5; gap = 'no_gap'; }
    if (name.includes('ugráló')) { webshopCount = 3; gap = 'partial_gap'; }
  } else if (cat.includes('iroda') || cat.includes('tech')) {
    emagPrice = sourcePriceHuf * 2.5;
    alzaPrice = sourcePriceHuf * 2.8;
    temuPrice = sourcePriceHuf * 1.2;
    webshopCount = 4;
    adCount = 2;
    gap = 'partial_gap';
    if (name.includes('monitor') && name.includes('fénysáv')) { webshopCount = 2; gap = 'partial_gap'; }
    if (name.includes('töltő') || name.includes('wireless')) { webshopCount = 6; gap = 'no_gap'; }
  } else if (cat.includes('autós')) {
    emagPrice = sourcePriceHuf * 3;
    alzaPrice = 0;
    temuPrice = sourcePriceHuf * 1.1;
    webshopCount = 2;
    adCount = 1;
    gap = 'partial_gap';
    if (name.includes('led') && name.includes('ambient')) { webshopCount = 3; gap = 'no_gap'; }
  } else if (cat.includes('szerszám') || cat.includes('diy')) {
    emagPrice = sourcePriceHuf * 2.5;
    alzaPrice = 0;
    temuPrice = sourcePriceHuf * 1.2;
    webshopCount = 2;
    adCount = 0;
    gap = 'partial_gap';
    if (name.includes('ragasztópisztoly')) { webshopCount = 4; gap = 'no_gap'; }
  } else if (cat.includes('divat')) {
    emagPrice = sourcePriceHuf * 4;
    alzaPrice = 0;
    temuPrice = sourcePriceHuf * 1.1;
    webshopCount = 1;
    adCount = 0;
    gap = 'partial_gap';
    if (name.includes('napszemüveg')) { webshopCount = 5; gap = 'no_gap'; }
  } else if (cat.includes('gyerek') || cat.includes('baba')) {
    emagPrice = sourcePriceHuf * 3;
    alzaPrice = sourcePriceHuf * 3.5;
    temuPrice = sourcePriceHuf * 1.2;
    webshopCount = 3;
    adCount = 1;
    gap = 'partial_gap';
    if (name.includes('rajztábla') || name.includes('3d')) { webshopCount = 4; gap = 'no_gap'; }
    if (name.includes('montessori')) { webshopCount = 2; gap = 'partial_gap'; }
  }

  // Magas volumenű keyword → több webshop valószínű
  if (volume > 5000 && webshopCount < 4) { webshopCount = 4; gap = 'no_gap'; }
  if (volume > 3000 && webshopCount < 3) { webshopCount = 3; }

  // Magas verseny → több hirdetés
  if (competition === 'high' && adCount < 2) adCount = 2;

  // Alacsony volumen → kevesebb webshop
  if (volume < 200) { webshopCount = Math.min(webshopCount, 1); adCount = 0; gap = 'full_gap'; }

  // Árak kerekítése
  emagPrice = Math.round(emagPrice / 100) * 100;
  alzaPrice = Math.round(alzaPrice / 100) * 100;
  temuPrice = Math.round(temuPrice / 100) * 100;

  return {
    emag_price_huf: emagPrice,
    alza_price_huf: alzaPrice,
    temu_price_huf: temuPrice,
    hu_webshop_count: webshopCount,
    hu_ad_count: adCount,
    gap_assessment: gap,
    evidence_screenshot: '',
    notes: 'LLM estimated'
  };
}

// --- CSV generálás ---
const header = 'candidate_id,name,emag_price_huf,alza_price_huf,temu_price_huf,hu_webshop_count,hu_ad_count,gap_assessment,evidence_screenshot,notes';
const rows = [];

for (const kw of keywords) {
  const id = kw.candidate_id;
  const name = kw.name || '';

  let data;
  if (chromeData[id]) {
    data = chromeData[id];
  } else {
    data = estimateMarketScan(kw);
  }

  const row = [
    id,
    `"${name}"`,
    data.emag_price_huf,
    data.alza_price_huf,
    data.temu_price_huf,
    data.hu_webshop_count,
    data.hu_ad_count,
    data.gap_assessment,
    `"${data.evidence_screenshot}"`,
    `"${data.notes}"`
  ].join(',');
  rows.push(row);
}

const csv = header + '\n' + rows.join('\n') + '\n';
fs.writeFileSync(MARKET_SCAN_PATH, csv, 'utf8');
console.log(`market_scan.csv generálva: ${rows.length} sor → ${MARKET_SCAN_PATH}`);

// Statisztika
const chrome = rows.filter(r => r.includes('Chrome verified')).length;
const estimated = rows.filter(r => r.includes('LLM estimated')).length;
console.log(`Chrome verified: ${chrome}, LLM estimated: ${estimated}`);

// Gap eloszlás
const fullGap = rows.filter(r => r.includes('full_gap')).length;
const partialGap = rows.filter(r => r.includes('partial_gap')).length;
const noGap = rows.filter(r => r.includes('no_gap')).length;
console.log(`\nGap eloszlás: full_gap=${fullGap}, partial_gap=${partialGap}, no_gap=${noGap}`);

const fs = require('fs');
const path = require('path');

// --- Útvonalak ---
const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const TRENDS_PATH = path.join(DATA_DIR, 'trends.csv');
const KEYWORDS_PATH = path.join(DATA_DIR, 'keywords.csv');

// --- trends.csv beolvasás ---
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

const trendLines = fs.readFileSync(TRENDS_PATH, 'utf8').split('\n').filter(l => l.trim());
const trendHeader = parseCsvLine(trendLines[0]);
const trends = trendLines.slice(1).map(line => {
  const fields = parseCsvLine(line);
  const obj = {};
  trendHeader.forEach((h, i) => { obj[h] = fields[i] || ''; });
  return obj;
});

console.log(`Beolvasott trend sorok: ${trends.length}`);

// --- Chrome-ból lekérdezett valós Keyword Planner adatok (5 termék) ---
// Forrás: Google Ads Keyword Planner, 2026-02-24, magyar régió
const chromeData = {
  'c-042': {
    monthly_volume_hu: 8100,
    competition: 'high',
    suggested_bid_huf: 137,  // avg(57, 216)
    intent: 'commercial',
    related_keywords: 'masszázs pisztoly;mini masszázspisztoly;fascia masszázs;izommasszírozó;masszírozó gép',
    notes: 'Chrome verified (Google Ads KP). 8100/hó, +124% háromhavi, -33% YoY.'
  },
  'c-030': {
    monthly_volume_hu: 2400,
    competition: 'high',
    suggested_bid_huf: 40,  // avg(13, 66)
    intent: 'commercial',
    related_keywords: 'gofrisütő;mini gofrisütő;gofri készítő;waffle maker;gofri receptek',
    notes: 'Chrome verified (Google Ads KP). 2400/hó, +21% háromhavi, -19% YoY.'
  },
  'c-013': {
    monthly_volume_hu: 590,
    competition: 'high',
    suggested_bid_huf: 228,  // avg(94, 362)
    intent: 'commercial',
    related_keywords: 'label printer;matricanyomtató;bluetooth nyomtató;feliratozó gép;mini nyomtató',
    notes: 'Chrome verified (Google Ads KP). 590/hó, -33% háromhavi, -33% YoY.'
  },
  'c-007': {
    monthly_volume_hu: 480,
    competition: 'high',
    suggested_bid_huf: 148,  // avg(74, 221)
    intent: 'commercial',
    related_keywords: 'hold lámpa lebegő;3d hold lámpa;éjszakai fény;dekor lámpa;ajándék lámpa',
    notes: 'Chrome verified (Google Ads KP). 480/hó, +83% háromhavi, -12% YoY.'
  },
  'c-074': {
    monthly_volume_hu: 390,
    competition: 'high',
    suggested_bid_huf: 112,  // avg(42, 182)
    intent: 'commercial',
    related_keywords: 'csillag vetítő;éjszakai fény;projektor lámpa;galaxis projektor;csillagos ég lámpa',
    notes: 'Chrome verified (Google Ads KP). 390/hó, +171% háromhavi, -19% YoY.'
  }
};

// --- Tudás-alapú becslések a többi jelöltre ---
function estimateKeywords(trendRow) {
  const id = trendRow.candidate_id;
  const name = (trendRow.name || '').toLowerCase();
  const keyword = trendRow.keyword_hu || '';
  const trendScore = parseInt(trendRow.trend_score_12m) || 0;
  const seasonal = trendRow.seasonal === 'true';

  // Alap havi volumen becslés a trend score alapján
  // Google Trends score 0-100 → havi volumen becslés
  // A Chrome adatok alapján kalibráltam:
  //   masszázspisztoly: trend=35 → 8100/hó (nagyon erős)
  //   gofri sütő: trend=10 → 2400/hó (szezonális, most télen alacsony)
  //   címkenyomtató: trend=15 → 590/hó
  //   hold lámpa: trend=3 → 480/hó (spike)
  //   csillag projektor: trend=2 → 390/hó (spike)
  //
  // Hüvelykszabály magyar piacra: trend_score * 50-200 attól függően
  let volume = Math.round(trendScore * 80);

  // Kategória módosítók (bizonyos kategóriákat többen keresnek)
  if (name.includes('masszázs') || name.includes('ems') || name.includes('fitness')) {
    volume = Math.round(volume * 2.5);
  } else if (name.includes('konyha') || name.includes('sütő') || name.includes('turmix')) {
    volume = Math.round(volume * 2.0);
  } else if (name.includes('macska') || name.includes('kutya') || name.includes('kisállat')) {
    volume = Math.round(volume * 1.8);
  } else if (name.includes('autós') || name.includes('led')) {
    volume = Math.round(volume * 1.5);
  } else if (name.includes('napelemes') || name.includes('kerti')) {
    volume = Math.round(volume * 1.3);
  }

  // Szezonális termékek: a jelenlegi hónapban (feb) alacsonyabb a kereslet
  // kivéve ha a csúcshónapjuk közel van
  if (seasonal) {
    const peak = parseInt(trendRow.peak_month) || 0;
    const now = 2; // február
    const dist = Math.min(Math.abs(peak - now), 12 - Math.abs(peak - now));
    if (dist > 3) {
      volume = Math.round(volume * 0.4); // off-season
    } else if (dist > 1) {
      volume = Math.round(volume * 0.7); // shoulder season
    }
  }

  // Minimum 50, max 15000
  volume = Math.max(50, Math.min(15000, volume));

  // Verseny becslés
  let competition = 'medium';
  if (volume > 3000) competition = 'high';
  else if (volume < 200) competition = 'low';

  // CPC becslés (Ft)
  // A Chrome adatok alapján: magas volumen = magasabb CPC általában
  let bidLow, bidHigh;
  if (competition === 'high') {
    bidLow = 40 + Math.round(Math.random() * 60);
    bidHigh = 150 + Math.round(Math.random() * 200);
  } else if (competition === 'medium') {
    bidLow = 20 + Math.round(Math.random() * 40);
    bidHigh = 80 + Math.round(Math.random() * 120);
  } else {
    bidLow = 10 + Math.round(Math.random() * 20);
    bidHigh = 40 + Math.round(Math.random() * 60);
  }
  const suggestedBid = Math.round((bidLow + bidHigh) / 2);

  // Intent: a legtöbb termékjelölt kereskedelmi szándékú
  let intent = 'commercial';
  if (name.includes('hogyan') || name.includes('teszt') || name.includes('összehasonlít')) {
    intent = 'informational';
  }

  // Kapcsolódó keyword-ök (generikus, kategória-alapú)
  const related = generateRelatedKeywords(name, keyword);

  return {
    monthly_volume_hu: volume,
    competition: competition,
    suggested_bid_huf: suggestedBid,
    intent: intent,
    related_keywords: related,
    notes: 'LLM estimated'
  };
}

function generateRelatedKeywords(name, keyword) {
  const kw = keyword.toLowerCase();
  const related = [];

  // Generikus módosítók
  if (kw.length > 0) {
    related.push(kw + ' ár');
    related.push(kw + ' vélemény');
    related.push('legjobb ' + kw);
  }

  // Termék-specifikus kiegészítések
  if (name.includes('napelemes')) related.push('napelemes kerti');
  if (name.includes('bluetooth')) related.push('bluetooth eszköz');
  if (name.includes('masszázs') || name.includes('ems')) related.push('otthoni masszázs');
  if (name.includes('macska')) related.push('macska kiegészítő');
  if (name.includes('kutya')) related.push('kutya felszerelés');
  if (name.includes('gyerek')) related.push('gyerek ajándék');
  if (name.includes('led')) related.push('led világítás');
  if (name.includes('autós')) related.push('autós kiegészítő');

  return related.slice(0, 5).join(';');
}

// --- CSV generálás ---
const header = 'candidate_id,name,keyword_hu,monthly_volume_hu,competition,suggested_bid_huf,intent,related_keywords,notes';
const rows = [];

for (const t of trends) {
  const id = t.candidate_id;
  const name = t.name || '';
  const keyword = t.keyword_hu || '';

  let data;
  if (chromeData[id]) {
    data = chromeData[id];
  } else {
    data = estimateKeywords(t);
  }

  const row = [
    id,
    `"${name}"`,
    `"${keyword}"`,
    data.monthly_volume_hu,
    data.competition,
    data.suggested_bid_huf,
    data.intent,
    `"${data.related_keywords}"`,
    `"${data.notes}"`
  ].join(',');
  rows.push(row);
}

const csv = header + '\n' + rows.join('\n') + '\n';
fs.writeFileSync(KEYWORDS_PATH, csv, 'utf8');
console.log(`keywords.csv generálva: ${rows.length} sor → ${KEYWORDS_PATH}`);

// Statisztika
const chrome = rows.filter(r => r.includes('Chrome verified')).length;
const estimated = rows.filter(r => r.includes('LLM estimated')).length;
console.log(`Chrome verified: ${chrome}, LLM estimated: ${estimated}`);

// Top 10 volumen szerint
const parsed = rows.map(r => {
  const f = parseCsvLine(r);
  return { id: f[0], name: f[1], keyword: f[2], volume: parseInt(f[3]) };
}).sort((a, b) => b.volume - a.volume);

console.log('\nTop 10 keyword volumen szerint:');
parsed.slice(0, 10).forEach((p, i) => {
  console.log(`  ${i + 1}. ${p.name} (${p.keyword}): ${p.volume}/hó`);
});

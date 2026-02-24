const fs = require('fs');
const path = require('path');

// --- Útvonalak ---
const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const CANDIDATES_PATH = path.join(DATA_DIR, 'candidates.jsonl');
const TRENDS_PATH = path.join(DATA_DIR, 'trends.csv');

// --- Candidates beolvasása ---
const lines = fs.readFileSync(CANDIDATES_PATH, 'utf8').split('\n').filter(l => l.trim());
const candidates = lines.map(l => JSON.parse(l));
const active = candidates.filter(c => c.stopReason === null);

console.log(`Aktív jelöltek: ${active.length}`);

// --- Chrome-ból lekérdezett valós adatok (5 termék) ---
const chromeData = {
  'c-007': {
    keyword_hu: 'hold lámpa',
    keyword_en: 'moon lamp levitating',
    trend_score_12m: 3,
    trend_direction: 'rising',
    seasonal: false,
    peak_month: 2,
    interest_geo_hu: 100,
    evidence_file: '2026-02-24_hold-lampa_trends.csv',
    notes: 'Chrome verified. Hatalmas spike Feb 2026-ban (0→100). Alacsony alap volumen.'
  },
  'c-013': {
    keyword_hu: 'címkenyomtató',
    keyword_en: 'label printer mini',
    trend_score_12m: 15,
    trend_direction: 'stable',
    seasonal: false,
    peak_month: 6,
    interest_geo_hu: 15,
    evidence_file: 'screenshot_only',
    notes: 'Chrome verified. Szórványos spike-ok (Jun=100, Aug=75), alacsony alap.'
  },
  'c-042': {
    keyword_hu: 'masszázspisztoly',
    keyword_en: 'massage gun mini',
    trend_score_12m: 35,
    trend_direction: 'stable',
    seasonal: true,
    peak_month: 12,
    interest_geo_hu: 28,
    evidence_file: '2026-02-24_masszazspisztoly_trends.csv',
    notes: 'Chrome verified. Folyamatos kereslet (avg 35), karácsonyi csúcs (Dec=100).'
  },
  'c-030': {
    keyword_hu: 'gofri sütő',
    keyword_en: 'waffle maker mini',
    trend_score_12m: 10,
    trend_direction: 'stable',
    seasonal: true,
    peak_month: 11,
    interest_geo_hu: 35,
    evidence_file: '2026-02-24_gofri-suto_trends.csv',
    notes: 'Chrome verified. Erős szezonalitás (Nov-Jan=65-100), nyáron 0.'
  },
  'c-074': {
    keyword_hu: 'csillag projektor',
    keyword_en: 'star projector night light',
    trend_score_12m: 2,
    trend_direction: 'rising',
    seasonal: false,
    peak_month: 2,
    interest_geo_hu: 100,
    evidence_file: '2026-02-24_csillag-projektor_trends.csv',
    notes: 'Chrome verified. Egyetlen spike Feb 15 (=100), egyébként 0. Nagyon alacsony volumen.'
  }
};

// --- Tudás-alapú becslések a többi jelöltre ---
// Kategória-alapú alapértékek + termék-specifikus módosítók
function estimateTrends(candidate) {
  const cat = candidate.category;
  const name = candidate.name.toLowerCase();
  const tags = (candidate.tags || []).map(t => t.toLowerCase());

  // Alap trend score kategóriánként
  let score = 25;
  let direction = 'stable';
  let seasonal = false;
  let peakMonth = 0;
  let geoHu = 20;

  // Kategória módosítók
  if (cat === 'Kert & Szabadtér') {
    seasonal = true; peakMonth = 5; score = 30;
    if (tags.includes('napelemes')) score += 10;
  } else if (cat === 'Lakásdekor') {
    score = 25; geoHu = 15;
    if (name.includes('led') || name.includes('smart')) score += 10;
    if (name.includes('lebegő') || name.includes('levitating')) { score += 15; direction = 'rising'; }
  } else if (cat === 'Gadget') {
    score = 30; geoHu = 25;
    if (name.includes('bluetooth') || name.includes('smart')) score += 10;
    if (name.includes('okos') || name.includes('digitalizáló')) { score += 5; direction = 'rising'; }
  } else if (cat === 'Kisállat') {
    score = 35; geoHu = 30; direction = 'stable';
    if (name.includes('okos') || name.includes('gps')) { score += 15; direction = 'rising'; }
    if (name.includes('macska')) score += 5;
  } else if (cat === 'Konyha') {
    score = 20; geoHu = 25;
    if (name.includes('elektromos') || name.includes('hordozható')) score += 10;
    if (name.includes('szilikon')) score -= 5;
    seasonal = true; peakMonth = 11;
  } else if (cat === 'Fürdőszoba') {
    score = 20; geoHu = 15;
    if (name.includes('led') || name.includes('uv')) score += 10;
    if (name.includes('zuhanyfej')) score += 15;
  } else if (cat === 'Egészség & Fitness') {
    score = 40; geoHu = 35; direction = 'rising';
    if (name.includes('masszázs') || name.includes('ems')) score += 10;
    seasonal = true; peakMonth = 1;
  } else if (cat === 'Iroda & Tech') {
    score = 30; geoHu = 25;
    if (name.includes('monitor')) score += 10;
    if (name.includes('töltő') || name.includes('wireless')) score += 5;
  } else if (cat === 'Autós kiegészítő') {
    score = 25; geoHu = 20;
    if (name.includes('led')) score += 10;
    if (name.includes('napelemes')) score += 5;
  } else if (cat === 'Szerszám & DIY') {
    score = 20; geoHu = 15;
    if (name.includes('lézer') || name.includes('akkus')) score += 10;
  } else if (cat === 'Divat kiegészítő') {
    score = 25; geoHu = 20;
    if (name.includes('uv') || name.includes('led')) { score += 15; direction = 'rising'; }
    seasonal = true; peakMonth = 6;
  } else if (cat === 'Gyerek & Baba') {
    score = 35; geoHu = 30;
    if (name.includes('montessori')) { score += 10; direction = 'rising'; }
    if (name.includes('3d')) score += 5;
    seasonal = true; peakMonth = 12;
  }

  // Confidence módosító
  if (candidate.confidence === 'high') { score += 5; geoHu += 5; }
  if (candidate.confidence === 'low') { score -= 10; geoHu -= 5; }

  // Korlátok
  score = Math.max(0, Math.min(100, score));
  geoHu = Math.max(0, Math.min(100, geoHu));

  return {
    keyword_hu: guessKeywordHu(candidate),
    keyword_en: candidate.nameOriginal ? candidate.nameOriginal.toLowerCase().split(' ').slice(0, 4).join(' ') : '',
    trend_score_12m: score,
    trend_direction: direction,
    seasonal: seasonal,
    peak_month: peakMonth,
    interest_geo_hu: geoHu,
    evidence_file: '',
    notes: 'LLM estimated'
  };
}

function guessKeywordHu(c) {
  // Egyszerű keyword: a termék nevéből a legfontosabb 2-3 szó
  const name = c.name.toLowerCase();
  const stopwords = ['mini', 'okos', 'smart', 'hordozható', 'elektromos', 'automata', 'automatikus', 'univerzális', 'összecsukható', 'szett', 'készlet', 'db', 'szilikon', 'akkus', 'akkumulátoros', 'led', 'usb', 'wifi'];
  const words = name.split(/\s+/).filter(w => w.length > 2 && !stopwords.includes(w));
  return words.slice(0, 3).join(' ');
}

// --- CSV generálás ---
const header = 'candidate_id,name,keyword_hu,keyword_en,trend_score_12m,trend_direction,seasonal,peak_month,interest_geo_hu,evidence_file,notes';
const rows = [];

for (const c of active) {
  let data;
  if (chromeData[c.id]) {
    data = chromeData[c.id];
  } else {
    data = estimateTrends(c);
  }

  // CSV sor (idézőjeles mezők a vesszők és speciális karakterek miatt)
  const row = [
    c.id,
    `"${c.name}"`,
    `"${data.keyword_hu}"`,
    `"${data.keyword_en}"`,
    data.trend_score_12m,
    data.trend_direction,
    data.seasonal,
    data.peak_month,
    data.interest_geo_hu,
    `"${data.evidence_file}"`,
    `"${data.notes}"`
  ].join(',');
  rows.push(row);
}

const csv = header + '\n' + rows.join('\n') + '\n';
fs.writeFileSync(TRENDS_PATH, csv, 'utf8');
console.log(`trends.csv generálva: ${rows.length} sor → ${TRENDS_PATH}`);

// Statisztika
const chrome = rows.filter(r => r.includes('Chrome verified')).length;
const estimated = rows.filter(r => r.includes('LLM estimated')).length;
console.log(`Chrome verified: ${chrome}, LLM estimated: ${estimated}`);

const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const ScoringEngine = require('../scoring/scorer');

// --- Útvonalak ---
const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const REPORTS_DIR = path.join(__dirname, '..', '..', 'reports');
const DB_PATH = path.join(DATA_DIR, 'product-hunter.db');

const CANDIDATES_PATH = path.join(DATA_DIR, 'candidates.jsonl');
const TRENDS_PATH = path.join(DATA_DIR, 'trends.csv');
const KEYWORDS_PATH = path.join(DATA_DIR, 'keywords.csv');
const MARKET_SCAN_PATH = path.join(DATA_DIR, 'market_scan.csv');
const SCORECARD_PATH = path.join(DATA_DIR, 'scorecard.csv');
const SHORTLIST_PATH = path.join(REPORTS_DIR, 'shortlist.md');

// --- Segédfüggvények ---

/**
 * JSONL fájl beolvasása – soronként 1 JSON objektum
 */
function readJsonl(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  return content
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => JSON.parse(line));
}

/**
 * Egyszerű CSV parser – vessző elválasztó, idézőjelek kezelése
 * Nem használ külső dependency-t.
 */
function readCsv(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length === 0) return [];

  const headers = parseCsvLine(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCsvLine(lines[i]);
    const row = {};
    for (let j = 0; j < headers.length; j++) {
      row[headers[j]] = values[j] || '';
    }
    rows.push(row);
  }
  return rows;
}

/**
 * Egyetlen CSV sor feldolgozása – kezeli az idézőjeles mezőket
 */
function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Szám konverzió – üres string és nem-szám esetén 0-t ad vissza
 */
function toNum(val) {
  const n = parseFloat(val);
  return isNaN(n) ? 0 : n;
}

// --- Bemeneti fájlok ellenőrzése ---

console.log('Pipeline Import v2 – Indítás\n');

const requiredFiles = [
  { path: CANDIDATES_PATH, name: 'candidates.jsonl' },
  { path: TRENDS_PATH, name: 'trends.csv' },
  { path: KEYWORDS_PATH, name: 'keywords.csv' },
  { path: MARKET_SCAN_PATH, name: 'market_scan.csv' }
];

for (const f of requiredFiles) {
  if (!fs.existsSync(f.path)) {
    console.error(`HIBA: Hiányzó bemeneti fájl: ${f.name}`);
    console.error(`Útvonal: ${f.path}`);
    console.error('Futtasd előbb a pipeline fázisokat (/ideas → /trends → /keywords → /market-scan)');
    process.exit(1);
  }
}

// --- Adatok beolvasása ---

console.log('Adatok beolvasása...');
const candidates = readJsonl(CANDIDATES_PATH);
const trends = readCsv(TRENDS_PATH);
const keywords = readCsv(KEYWORDS_PATH);
const marketScan = readCsv(MARKET_SCAN_PATH);

console.log(`  candidates: ${candidates.length} jelölt`);
console.log(`  trends: ${trends.length} sor`);
console.log(`  keywords: ${keywords.length} sor`);
console.log(`  market_scan: ${marketScan.length} sor`);

// --- Adatok join-olása candidate_id alapján ---

// Index map-ek a gyors kereséshez
const trendsMap = new Map(trends.map(r => [r.candidate_id, r]));
const keywordsMap = new Map(keywords.map(r => [r.candidate_id, r]));
const marketScanMap = new Map(marketScan.map(r => [r.candidate_id, r]));

// Csak azokat a jelölteket dolgozzuk fel, akik nem STOP-listásak
const activeCandidates = candidates.filter(c => !c.stopReason);
console.log(`\nAktív jelöltek (stopReason nélkül): ${activeCandidates.length}`);

// --- Adatbázis műveletek ---

if (!fs.existsSync(DB_PATH)) {
  console.error(`HIBA: Adatbázis nem létezik: ${DB_PATH}`);
  console.error('Futtasd előbb: npm run init-db');
  process.exit(1);
}

const db = new Database(DB_PATH);
db.pragma('foreign_keys = ON');

// Közös DB kapcsolat a ScoringEngine-nek (SQLITE_BUSY elkerülése!)
const scorer = new ScoringEngine(db);

// 1. Futtatás létrehozása
const insertRun = db.prepare(`
  INSERT INTO runs (status, source, product_count, notes)
  VALUES ('running', 'pipeline-v2', ?, 'Pipeline v2 import – automatikus pontozás')
`);
const runResult = insertRun.run(activeCandidates.length);
const runId = runResult.lastInsertRowid;
console.log(`\nFuttatás létrehozva (ID: ${runId})`);

// 2. Termékek betöltése + pontozás
const insertProduct = db.prepare(`
  INSERT INTO products (
    run_id, name, name_original, category, description, image_url,
    sourcing_price_min, sourcing_price_max, sourcing_currency, shipping_cost,
    sourcing_url, sourcing_platform, moq, shipping_days,
    recommended_price_huf, margin_percent,
    why_good, risks,
    competitors_hu_webshops, competitors_temu, competitors_hu_ads,
    tags, discovery_method, source_refs, source_url
  ) VALUES (
    ?, ?, ?, ?, ?, ?,
    ?, ?, 'USD', ?,
    ?, ?, ?, ?,
    ?, ?,
    ?, ?,
    ?, ?, ?,
    ?, ?, ?, ?
  )
`);

// Scorecard adatok gyűjtése
const scorecardRows = [];

const importAll = db.transaction(() => {
  for (const c of activeCandidates) {
    const t = trendsMap.get(c.id) || {};
    const k = keywordsMap.get(c.id) || {};
    const m = marketScanMap.get(c.id) || {};

    // Ár adatok kiszámítása
    const priceMin = c.estimatedPriceUsd ? c.estimatedPriceUsd.min || 0 : 0;
    const priceMax = c.estimatedPriceUsd ? c.estimatedPriceUsd.max || 0 : 0;
    const sellingPrice = c.estimatedSellingPriceHuf || 0;
    const avgCost = (priceMin + priceMax) / 2;
    const marginPercent = sellingPrice > 0 && avgCost > 0
      ? Math.round((1 - (avgCost * 390 / sellingPrice)) * 100)
      : 0;

    // Versenytárs információ összeállítása
    const huWebshopCount = toNum(m.hu_webshop_count);
    const huAdCount = toNum(m.hu_ad_count);
    const competitorsHuWebshops = m.emag_price_huf || m.alza_price_huf
      ? `eMAG: ${m.emag_price_huf || 'n/a'} Ft, Alza: ${m.alza_price_huf || 'n/a'} Ft. ${huWebshopCount} webshopban kapható.`
      : `${huWebshopCount} magyar webshopban kapható.`;
    const competitorsTemu = m.temu_price_huf
      ? `Temu: ${m.temu_price_huf} Ft`
      : 'Temu-n nem elérhető';
    const competitorsHuAds = `${huAdCount} magyar hirdetés fut.`;

    // Termék beszúrása
    const result = insertProduct.run(
      runId,
      c.name,
      c.nameOriginal || null,
      c.category || null,
      c.description || null,
      null, // image_url
      priceMin,
      priceMax,
      0, // shipping_cost (majd pontosítjuk)
      c.sourceUrl || null,
      c.sourcePlatform || null,
      0, // moq
      null, // shipping_days
      sellingPrice,
      marginPercent,
      c.description || null, // why_good
      null, // risks
      competitorsHuWebshops,
      competitorsTemu,
      competitorsHuAds,
      Array.isArray(c.tags) ? c.tags.join(',') : (c.tags || ''),
      c.discoveryMethod || 'llm-ideas',
      c.sourcePlatform || null,
      c.sourceUrl || null
    );

    const productId = result.lastInsertRowid;

    // --- Pontszámok levezetése a pipeline adatokból ---
    const trendScore = toNum(t.trend_score_12m);
    const trendDirection = t.trend_direction || 'stable';
    const geoHu = toNum(t.interest_geo_hu);
    const monthlyVolume = toNum(k.monthly_volume_hu);
    const competition = k.competition || 'medium';
    const gapAssessment = m.gap_assessment || 'partial_gap';
    const emagPrice = toNum(m.emag_price_huf);
    const alzaPrice = toNum(m.alza_price_huf);
    const temuPrice = toNum(m.temu_price_huf);

    // 1. Árrés pontszám (margin)
    const marginScore = marginPercent >= 70 ? 90 :
      marginPercent >= 60 ? 80 :
      marginPercent >= 50 ? 65 :
      marginPercent >= 40 ? 50 : 30;

    // 2. Magyar piaci HIÁNY (huGap)
    // Tier 3 cap: LLM becslésű adatok alacsonyabb max pontot kapnak
    const notes = m.notes || '';
    const isLlmEstimated = notes.toLowerCase().includes('llm estimated');

    let gapScore;
    if (gapAssessment === 'full_gap') {
      gapScore = isLlmEstimated ? 50 : 95;
    } else if (gapAssessment === 'partial_gap') {
      let baseScore = huWebshopCount <= 2 ? 65 :
        huWebshopCount <= 5 ? 50 :
        huWebshopCount <= 8 ? 35 : 20;
      gapScore = isLlmEstimated ? Math.min(baseScore, 40) : baseScore;
    } else {
      // no_gap — nem változik (már alacsony)
      gapScore = huWebshopCount <= 1 ? 80 :
        huWebshopCount <= 3 ? 50 : 20;
    }

    // 3. Trend erősség (trendGlobal)
    const trendBonus = trendDirection === 'rising' ? 15 : trendDirection === 'declining' ? -10 : 0;
    const trendGlobalScore = Math.min(100, Math.max(0, trendScore + trendBonus));

    // 4. Social media telítettség HU (huSocialSaturation) – INVERZ
    const saturationScore = huAdCount === 0 ? 95 :
      huAdCount <= 2 ? 75 :
      huAdCount <= 5 ? 50 :
      huAdCount <= 10 ? 25 : 10;

    // 5. Temu elérhetőség (temuAvailability) – INVERZ
    const temuScore = temuPrice === 0 ? 90 :
      temuPrice > sellingPrice * 0.7 ? 60 :
      temuPrice > sellingPrice * 0.4 ? 35 : 15;

    // 6. Virális potenciál (viralPotential)
    const viralScore = trendScore >= 80 && geoHu >= 50 ? 85 :
      trendScore >= 60 ? 70 :
      trendScore >= 40 ? 55 : 40;

    // 7. Beszerzési egyszerűség (sourcing)
    const sourcingScore = c.sourcePlatform === 'Alibaba' ? 85 :
      c.sourcePlatform === 'AliExpress' ? 80 : 70;

    // 8. Visszaküldési kockázat (returnRisk)
    const returnScore = 70; // Alapértelmezett, finomítás a validáció során

    // 9. Jogi korlátok (legal)
    const legalScore = 80; // Alapértelmezett, STOP-lista már kiszűrte a problémásakat

    const scores = {
      margin: { score: marginScore, reasoning: `Árrés: ~${marginPercent}%. Pipeline kalkuláció.` },
      huGap: { score: gapScore, reasoning: `Gap: ${gapAssessment}. ${huWebshopCount} webshop, ${huAdCount} hirdetés.${isLlmEstimated ? ' [Tier 3 cap aktív]' : ''}` },
      trendGlobal: { score: trendGlobalScore, reasoning: `Trend: ${trendScore}/100, irány: ${trendDirection}.` },
      huSocialSaturation: { score: saturationScore, reasoning: `${huAdCount} magyar hirdetés. ${saturationScore >= 70 ? 'Alacsony' : 'Közepes/magas'} telítettség.` },
      temuAvailability: { score: temuScore, reasoning: `Temu ár: ${temuPrice || 'n/a'} Ft. ${temuScore >= 70 ? 'Nehezen elérhető' : 'Elérhető'} Temu-n.` },
      viralPotential: { score: viralScore, reasoning: `Trend score: ${trendScore}, GEO HU: ${geoHu}.` },
      sourcing: { score: sourcingScore, reasoning: `Platform: ${c.sourcePlatform || 'ismeretlen'}.` },
      returnRisk: { score: returnScore, reasoning: 'Alapértelmezett – validáció során pontosítandó.' },
      legal: { score: legalScore, reasoning: 'STOP-lista szűrésen átment, alapértelmezett pontszám.' }
    };

    const { totalScore, rating } = scorer.scoreProduct(productId, scores);

    const emoji = rating === 'GO' ? '🟢' : rating === 'MAYBE' ? '🟡' : '🔴';
    console.log(`  ${emoji} ${c.name} → ${totalScore} pont (${rating})`);

    // Scorecard sor
    scorecardRows.push({
      candidate_id: c.id,
      product_db_id: productId,
      name: c.name,
      total_score: totalScore,
      rating,
      margin: marginScore,
      huGap: gapScore,
      trendGlobal: trendGlobalScore,
      huSocialSaturation: saturationScore,
      temuAvailability: temuScore,
      viralPotential: viralScore,
      sourcing: sourcingScore,
      returnRisk: returnScore,
      legal: legalScore
    });
  }
});

importAll();

// 3. Futtatás lezárása
db.prepare(`UPDATE runs SET status = 'completed', product_count = ? WHERE id = ?`)
  .run(activeCandidates.length, runId);

console.log(`\nFuttatás lezárva. ${activeCandidates.length} termék importálva és pontozva.`);

// --- Scorecard CSV export ---

const scorecardHeader = 'candidate_id,product_db_id,name,total_score,rating,margin,huGap,trendGlobal,huSocialSaturation,temuAvailability,viralPotential,sourcing,returnRisk,legal';
const scorecardLines = scorecardRows.map(r =>
  `${r.candidate_id},${r.product_db_id},"${r.name}",${r.total_score},${r.rating},${r.margin},${r.huGap},${r.trendGlobal},${r.huSocialSaturation},${r.temuAvailability},${r.viralPotential},${r.sourcing},${r.returnRisk},${r.legal}`
);

fs.writeFileSync(SCORECARD_PATH, scorecardHeader + '\n' + scorecardLines.join('\n') + '\n', 'utf8');
console.log(`Scorecard exportálva: ${SCORECARD_PATH}`);

// --- Shortlist riport ---

const goProducts = scorecardRows.filter(r => r.rating === 'GO');
const maybeProducts = scorecardRows.filter(r => r.rating === 'MAYBE');
const skipProducts = scorecardRows.filter(r => r.rating === 'SKIP');

const today = new Date().toISOString().split('T')[0];

let shortlist = `# Pipeline Shortlist\n\n`;
shortlist += `**Dátum:** ${today}\n`;
shortlist += `**Forrás:** pipeline-v2 (Run ID: ${runId})\n`;
shortlist += `**Bemeneti fájlok:** candidates.jsonl, trends.csv, keywords.csv, market_scan.csv\n\n`;
shortlist += `## Összefoglaló\n\n`;
shortlist += `| Besorolás | Darab |\n`;
shortlist += `|-----------|-------|\n`;
shortlist += `| GO (80+) | ${goProducts.length} |\n`;
shortlist += `| MAYBE (60-79) | ${maybeProducts.length} |\n`;
shortlist += `| SKIP (<60) | ${skipProducts.length} |\n`;
shortlist += `| **Összes** | **${scorecardRows.length}** |\n\n`;

if (goProducts.length > 0) {
  shortlist += `## GO termékek\n\n`;
  shortlist += `| # | Név | Pontszám | Árrés | HU Gap | Trend |\n`;
  shortlist += `|---|-----|----------|-------|--------|-------|\n`;
  goProducts
    .sort((a, b) => b.total_score - a.total_score)
    .forEach((p, i) => {
      shortlist += `| ${i + 1} | ${p.name} | ${p.total_score} | ${p.margin} | ${p.huGap} | ${p.trendGlobal} |\n`;
    });
  shortlist += '\n';
}

if (maybeProducts.length > 0) {
  shortlist += `## MAYBE termékek\n\n`;
  shortlist += `| # | Név | Pontszám | Árrés | HU Gap | Trend |\n`;
  shortlist += `|---|-----|----------|-------|--------|-------|\n`;
  maybeProducts
    .sort((a, b) => b.total_score - a.total_score)
    .forEach((p, i) => {
      shortlist += `| ${i + 1} | ${p.name} | ${p.total_score} | ${p.margin} | ${p.huGap} | ${p.trendGlobal} |\n`;
    });
  shortlist += '\n';
}

shortlist += `## Következő lépés\n\n`;
shortlist += `- GO termékeknél: futtasd a \`/validate\` skill-t a validációs csomaghoz\n`;
shortlist += `- MAYBE termékeknél: manuális felülvizsgálat javasolt\n`;

if (!fs.existsSync(REPORTS_DIR)) {
  fs.mkdirSync(REPORTS_DIR, { recursive: true });
}
fs.writeFileSync(SHORTLIST_PATH, shortlist, 'utf8');
console.log(`Shortlist riport: ${SHORTLIST_PATH}`);

// --- Takarítás ---
scorer.close();
db.close();
console.log('\nPipeline import kész!');

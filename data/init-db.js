const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'product-hunter.db');
const SCORING_CONFIG = path.join(__dirname, '..', 'config', 'scoring.json');

// Ha már létezik az adatbázis, töröljük és újat hozunk létre
if (fs.existsSync(DB_PATH)) {
    fs.unlinkSync(DB_PATH);
    console.log('Régi adatbázis törölve.');
}

const db = new Database(DB_PATH);

// WAL mód a jobb teljesítményért
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

console.log('Adatbázis létrehozva:', DB_PATH);

// --- Táblák létrehozása ---

db.exec(`
    CREATE TABLE runs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        status TEXT CHECK(status IN ('running', 'completed', 'failed')) DEFAULT 'running',
        source TEXT,
        product_count INTEGER DEFAULT 0,
        notes TEXT
    );
`);

db.exec(`
    CREATE TABLE products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        run_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        name_original TEXT,
        category TEXT,
        description TEXT,
        image_url TEXT,
        image_local TEXT,

        sourcing_price_min REAL,
        sourcing_price_max REAL,
        sourcing_currency TEXT DEFAULT 'USD',
        shipping_cost REAL,
        sourcing_url TEXT,
        sourcing_platform TEXT,
        moq INTEGER,
        shipping_days TEXT,

        recommended_price_huf INTEGER,
        margin_percent REAL,

        why_good TEXT,
        risks TEXT,

        competitors_hu_webshops TEXT,
        competitors_temu TEXT,
        competitors_hu_ads TEXT,

        total_score REAL,
        rating TEXT CHECK(rating IN ('GO', 'MAYBE', 'SKIP')),

        tags TEXT,
        discovery_method TEXT,
        source_refs TEXT,
        source_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY (run_id) REFERENCES runs(id)
    );
`);

db.exec(`
    CREATE TABLE scores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL,
        criterion_key TEXT NOT NULL,
        score INTEGER CHECK(score >= 0 AND score <= 100),
        reasoning TEXT,

        FOREIGN KEY (product_id) REFERENCES products(id),
        UNIQUE(product_id, criterion_key)
    );
`);

db.exec(`
    CREATE TABLE scoring_criteria (
        key TEXT PRIMARY KEY,
        label TEXT NOT NULL,
        weight INTEGER NOT NULL,
        icon TEXT,
        description TEXT,
        is_inverse BOOLEAN DEFAULT 0,
        sort_order INTEGER
    );
`);

// --- Indexek ---

db.exec(`
    CREATE INDEX idx_products_run_id ON products(run_id);
    CREATE INDEX idx_products_total_score ON products(total_score DESC);
    CREATE INDEX idx_products_rating ON products(rating);
    CREATE INDEX idx_scores_product_id ON scores(product_id);
`);

console.log('Táblák és indexek létrehozva.');

// --- Scoring criteria betöltése a config/scoring.json-ból ---

const scoringConfig = JSON.parse(fs.readFileSync(SCORING_CONFIG, 'utf8'));

const insertCriteria = db.prepare(`
    INSERT INTO scoring_criteria (key, label, weight, icon, description, is_inverse, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
`);

const insertMany = db.transaction((criteria) => {
    for (const c of criteria) {
        insertCriteria.run(c.key, c.label, c.weight, c.icon, c.description, c.isInverse ? 1 : 0, c.sortOrder);
    }
});

insertMany(scoringConfig.criteria);

console.log(`${scoringConfig.criteria.length} pontozási kritérium betöltve.`);

db.close();
console.log('Adatbázis inicializálás kész!');

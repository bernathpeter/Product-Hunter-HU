const Database = require('better-sqlite3');
const db = new Database('data/product-hunter.db');
const rows = db.prepare(`
    SELECT id, name, source_url
    FROM products
    WHERE run_id = (SELECT MAX(id) FROM runs WHERE source = 'live')
    ORDER BY total_score DESC
`).all();
rows.forEach(r => {
    const m = (r.source_url || '').match(/\/dp\/([A-Z0-9]{10})/);
    console.log(r.id + '|' + r.name + '|' + (m ? m[1] : 'NO_ASIN'));
});
db.close();

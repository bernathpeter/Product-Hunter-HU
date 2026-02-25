/**
 * update-images.js
 * =================
 * Frissiti a termekek image_url mezojet az Amazon kep URL-ekkel.
 * Futtatas: node data/update-images.js
 */

const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'product-hunter.db');
const db = new Database(DB_PATH);

// Amazon kep URL-ek product ID alapjan (a bongeszobol kinyerve)
const imageUrls = {
    11: 'https://m.media-amazon.com/images/I/6180xcZ-9sL._AC_SL1500_.jpg',
    12: 'https://m.media-amazon.com/images/I/81mNivA-BEL._AC_SL1500_.jpg',
    13: 'https://m.media-amazon.com/images/I/71wwgMXg35L._SL1500_.jpg',
    14: 'https://m.media-amazon.com/images/I/71Tu341z7SL._AC_SL1500_.jpg',
    15: 'https://m.media-amazon.com/images/I/51W8r02t8GL._SL1200_.jpg',
    16: 'https://m.media-amazon.com/images/I/51zjp4x23yL._AC_SL1001_.jpg',
    17: 'https://m.media-amazon.com/images/I/610SRuSMGJL._AC_SL1500_.jpg',
    18: 'https://m.media-amazon.com/images/I/71AjlSsUz6L._AC_SL1500_.jpg',
    19: 'https://m.media-amazon.com/images/I/61uCPFaBAoL._AC_SL1500_.jpg',
    20: 'https://m.media-amazon.com/images/I/71C8C1UG4ML._AC_SL1500_.jpg',
    21: 'https://m.media-amazon.com/images/I/71UO9kRkANL._AC_SL1500_.jpg',
    22: 'https://m.media-amazon.com/images/I/71U0ezDt70L._AC_SL1500_.jpg',
    23: 'https://m.media-amazon.com/images/I/71asdFrVrlL._SL1500_.jpg',
    24: 'https://m.media-amazon.com/images/I/61A4j-QsrQL._AC_SL1500_.jpg',
    25: 'https://m.media-amazon.com/images/I/71WNckjXERL._AC_SL1500_.jpg',
    26: 'https://m.media-amazon.com/images/I/61te5VLG2RL._AC_SL1000_.jpg',
    27: 'https://m.media-amazon.com/images/I/61rLaPELHJL._AC_SL1200_.jpg',
    28: 'https://m.media-amazon.com/images/I/71zkgoYmbDL._AC_SL1500_.jpg',
    29: 'https://m.media-amazon.com/images/I/61uZP9QDvIL._AC_SL1500_.jpg',
    30: 'https://m.media-amazon.com/images/I/51fSHzJV5dL._SL1000_.jpg',
    31: 'https://m.media-amazon.com/images/I/61r0B-V7oML._AC_SL1001_.jpg',
    32: 'https://m.media-amazon.com/images/I/611V3XDwS-L._AC_SL1500_.jpg',
    33: 'https://m.media-amazon.com/images/I/61f2QNXUewS._AC_SL1500_.jpg',
    34: 'https://m.media-amazon.com/images/I/51PlJzIBf+L._AC_SL1500_.jpg',
    35: 'https://m.media-amazon.com/images/I/71KsaeDMitL._AC_SL1311_.jpg',
    36: 'https://m.media-amazon.com/images/I/71IVz-nOYwL._AC_SL1500_.jpg',
    37: 'https://m.media-amazon.com/images/I/717dsbinDIS._AC_SL1500_.jpg',
    38: 'https://m.media-amazon.com/images/I/71zuL6V3eTL._AC_SL1500_.jpg',
    39: 'https://m.media-amazon.com/images/I/613FXwYa0yL._AC_SL1001_.jpg',
    40: 'https://m.media-amazon.com/images/I/610ZRe87maL._AC_SL1500_.jpg'
};

const updateStmt = db.prepare('UPDATE products SET image_url = ? WHERE id = ?');

const updateAll = db.transaction(() => {
    let count = 0;
    for (const [id, url] of Object.entries(imageUrls)) {
        const result = updateStmt.run(url, Number(id));
        if (result.changes > 0) {
            count++;
        }
    }
    return count;
});

console.log('Termekképek URL-ek frissitese...');
const updated = updateAll();
console.log(`${updated} / ${Object.keys(imageUrls).length} termek kepe frissitve.`);
db.close();
console.log('Kesz!');

/**
 * download-images.js
 * ===================
 * Letölti a termékképeket az Amazon-ról az ASIN alapján.
 * Az Amazon termékoldalról kiolvassa a fő kép URL-t, majd lementi lokálisan.
 *
 * Futtatas: node data/download-images.js
 */

const Database = require('better-sqlite3');
const path = require('path');
const https = require('https');
const http = require('http');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'product-hunter.db');
const IMAGES_DIR = path.join(__dirname, 'images');
const db = new Database(DB_PATH);

// Images konyvtar letrehozasa ha nincs
if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// ASIN kinyerese Amazon URL-bol
function extractAsin(url) {
    const match = url.match(/\/dp\/([A-Z0-9]{10})/);
    return match ? match[1] : null;
}

// Kep letoltese URL-rol
function downloadFile(url, filepath) {
    return new Promise((resolve, reject) => {
        const protocol = url.startsWith('https') ? https : http;

        const request = protocol.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.9',
                'Referer': 'https://www.amazon.com/'
            }
        }, (response) => {
            // Redirect kovetese
            if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
                downloadFile(response.headers.location, filepath).then(resolve).catch(reject);
                return;
            }

            if (response.statusCode !== 200) {
                reject(new Error(`HTTP ${response.statusCode}`));
                return;
            }

            const fileStream = fs.createWriteStream(filepath);
            response.pipe(fileStream);
            fileStream.on('finish', () => {
                fileStream.close();
                // Ellenorizzuk a fajlmeretet (legalabb 1KB legyen)
                const stats = fs.statSync(filepath);
                if (stats.size < 1024) {
                    fs.unlinkSync(filepath);
                    reject(new Error('File too small'));
                } else {
                    resolve(filepath);
                }
            });
            fileStream.on('error', (err) => {
                fs.unlinkSync(filepath);
                reject(err);
            });
        });

        request.on('error', reject);
        request.setTimeout(15000, () => {
            request.destroy();
            reject(new Error('Timeout'));
        });
    });
}

// Amazon kep URL generalas ASIN-bol
// Az Amazon kepek altalaban itt vannak: https://m.media-amazon.com/images/I/{imageId}._AC_SL500_.jpg
// De az imageId-t nem tudjuk, ezert a termekoldal meta og:image-bol kapjuk
function getAmazonImageUrl(asin) {
    return `https://ws-na.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=${asin}&Format=_SL250_&ID=AsinImage&ServiceVersion=20070822&WS=1`;
}

// Alternativ: kozvetlenul az Amazon kep API-t hasznaljuk
function getAmazonDirectImageUrl(asin) {
    return `https://images-na.ssl-images-amazon.com/images/P/${asin}.01._SCLZZZZZZZ_SL500_.jpg`;
}

// Slug generalas a fajlnevhez
function slugify(name) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
    console.log('Termekképek letöltése...\n');

    // Osszes termek a live run-bol
    const products = db.prepare(`
        SELECT id, name, source_url, image_url, image_local
        FROM products
        WHERE run_id = (SELECT MAX(id) FROM runs WHERE source = 'live')
        ORDER BY total_score DESC
    `).all();

    const updateImageStmt = db.prepare(`
        UPDATE products SET image_url = ?, image_local = ? WHERE id = ?
    `);

    let downloaded = 0;
    let failed = 0;

    for (const product of products) {
        const asin = extractAsin(product.source_url || '');
        if (!asin) {
            console.log(`  !!  Nincs ASIN: ${product.name}`);
            failed++;
            continue;
        }

        const filename = `${slugify(product.name)}.jpg`;
        const filepath = path.join(IMAGES_DIR, filename);
        const relativePath = `data/images/${filename}`;

        // Ha mar letezik, ugras
        if (fs.existsSync(filepath) && fs.statSync(filepath).size > 1024) {
            console.log(`  --  Mar letezik: ${product.name}`);
            updateImageStmt.run(getAmazonDirectImageUrl(asin), relativePath, product.id);
            downloaded++;
            continue;
        }

        // Probaljuk letolteni kulonbozo forrasokbol
        const urls = [
            getAmazonDirectImageUrl(asin),
            getAmazonImageUrl(asin),
            `https://m.media-amazon.com/images/I/${asin}._AC_SL500_.jpg`
        ];

        let success = false;
        for (const url of urls) {
            try {
                await downloadFile(url, filepath);
                console.log(`  OK  ${product.name}`);
                updateImageStmt.run(url, relativePath, product.id);
                downloaded++;
                success = true;
                break;
            } catch (err) {
                // Kovetkezo URL-t probaljuk
            }
        }

        if (!success) {
            console.log(`  !!  Sikertelen: ${product.name} (ASIN: ${asin})`);
            // Mentjuk az image_url-t is, hatha a bongeszo betolti
            updateImageStmt.run(`https://m.media-amazon.com/images/I/${asin}._AC_SL500_.jpg`, null, product.id);
            failed++;
        }

        // Kis varakozas a rate limit elkerulesehez
        await sleep(500);
    }

    console.log(`\n${downloaded} letöltve, ${failed} sikertelen.`);
    db.close();
    console.log('Kesz!');
}

main().catch(err => {
    console.error('Hiba:', err);
    db.close();
    process.exit(1);
});

const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', '..', 'data', 'product-hunter.db');

/**
 * Scoring Engine – A pontozási kritériumokat az adatbázisból olvassa (scoring_criteria tábla).
 * Súlyozott összpontszámot számol, és besorolást ad (GO / MAYBE / SKIP).
 */
class ScoringEngine {
    constructor(existingDb) {
        if (existingDb) {
            this.db = existingDb;
            this._ownDb = false;
        } else {
            this.db = new Database(DB_PATH);
            this.db.pragma('foreign_keys = ON');
            this._ownDb = true;
        }
        this.criteria = this._loadCriteria();
    }

    _loadCriteria() {
        return this.db.prepare('SELECT * FROM scoring_criteria ORDER BY sort_order').all();
    }

    /**
     * Kiszámítja a súlyozott összpontszámot egy termék pontszámai alapján.
     * @param {Object} scores - { margin: 88, huGap: 82, ... }
     * @returns {{ totalScore: number, rating: string }}
     */
    calculateScore(scores) {
        let totalScore = 0;

        for (const criterion of this.criteria) {
            const score = scores[criterion.key];
            if (score === undefined || score === null) {
                console.warn(`Hiányzó pontszám: ${criterion.key}`);
                continue;
            }
            totalScore += (score * criterion.weight) / 100;
        }

        totalScore = Math.round(totalScore * 10) / 10;

        let rating;
        if (totalScore >= 80) {
            rating = 'GO';
        } else if (totalScore >= 60) {
            rating = 'MAYBE';
        } else {
            rating = 'SKIP';
        }

        return { totalScore, rating };
    }

    /**
     * Egy teljes terméket pontoz és ment az adatbázisba.
     * @param {number} productId - A termék ID-ja a products táblából
     * @param {Object} scores - { margin: { score: 88, reasoning: "..." }, ... }
     */
    scoreProduct(productId, scores) {
        const insertScore = this.db.prepare(`
            INSERT OR REPLACE INTO scores (product_id, criterion_key, score, reasoning)
            VALUES (?, ?, ?, ?)
        `);

        const scoreValues = {};

        for (const criterion of this.criteria) {
            const s = scores[criterion.key];
            if (!s) continue;
            insertScore.run(productId, criterion.key, s.score, s.reasoning || null);
            scoreValues[criterion.key] = s.score;
        }

        const { totalScore, rating } = this.calculateScore(scoreValues);

        this.db.prepare(`
            UPDATE products SET total_score = ?, rating = ? WHERE id = ?
        `).run(totalScore, rating, productId);

        return { totalScore, rating };
    }

    close() {
        if (this._ownDb) {
            this.db.close();
        }
    }
}

module.exports = ScoringEngine;

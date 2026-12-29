const express = require('express');

module.exports = (pool) => {
    const router = express.Router();

    router.get('/', async (req, res) => {
        try {
            const result = await pool.query(
                `SELECT id, slug, name
                 FROM games
                 WHERE enabled = TRUE
                 ORDER BY id`
            );

            res.json({
                success: true,
                games: result.rows
            });

        } catch {
            res.status(500).json({
                success: false
            });
        }
    });

    router.get('/:slug/plans', async (req, res) => {
        try {
            const result = await pool.query(
                `SELECT p.id, p.name, p.price, p.duration_days
                 FROM plans p
                 JOIN games g ON g.id = p.game_id
                 WHERE g.slug = $1
                 AND g.enabled = TRUE
                 AND p.enabled = TRUE`,
                [req.params.slug]
            );

            res.json({
                success: true,
                plans: result.rows
            });

        } catch {
            res.status(500).json({
                success: false
            });
        }
    });

    return router;
};

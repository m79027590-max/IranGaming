const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/auth');

module.exports = (pool) => {
    const router = express.Router();

    router.get('/', async (req, res) => {
        const result = await pool.query(
            `SELECT id, title, address, description, game
             FROM advertisements
             WHERE status = 'approved'
             ORDER BY created_at DESC`
        );

        res.json({
            success: true,
            advertisements: result.rows
        });
    });

    router.post('/', requireAuth, async (req, res) => {
        try {
            const {
                title,
                address,
                description,
                game
            } = req.body;

            if (
                typeof title !== 'string' ||
                title.length < 3 ||
                title.length > 150 ||
                typeof address !== 'string' ||
                address.length < 3 ||
                address.length > 255 ||
                typeof game !== 'string' ||
                game.length > 100 ||
                typeof description !== 'string' ||
                description.length > 3000
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'اطلاعات تبلیغ معتبر نیست.'
                });
            }

            const result = await pool.query(
                `INSERT INTO advertisements
                (user_id, title, address, description, game)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING *`,
                [
                    req.session.user.id,
                    title,
                    address,
                    description,
                    game
                ]
            );

            res.status(201).json({
                success: true,
                advertisement: result.rows[0]
            });

        } catch {
            res.status(500).json({
                success: false
            });
        }
    });

    router.get('/admin/all', requireAdmin, async (req, res) => {
        const result = await pool.query(
            'SELECT * FROM advertisements ORDER BY created_at DESC'
        );

        res.json({
            success: true,
            advertisements: result.rows
        });
    });

    router.patch('/:id/approve', requireAdmin, async (req, res) => {
        const result = await pool.query(
            `UPDATE advertisements
             SET status = 'approved'
             WHERE id = $1
             RETURNING id`,
            [req.params.id]
        );

        res.json({
            success: result.rowCount > 0
        });
    });

    return router;
};

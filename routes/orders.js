const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/auth');

module.exports = (pool) => {
    const router = express.Router();

    router.post('/', requireAuth, async (req, res) => {
        try {
            const { planId, serverName } = req.body;

            if (
                !Number.isSafeInteger(Number(planId)) ||
                typeof serverName !== 'string' ||
                serverName.trim().length < 3 ||
                serverName.trim().length > 100
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'اطلاعات سفارش نامعتبر است.'
                });
            }

            const plan = await pool.query(
                `SELECT id, price
                 FROM plans
                 WHERE id = $1 AND enabled = TRUE`,
                [planId]
            );

            if (!plan.rows.length) {
                return res.status(404).json({
                    success: false,
                    message: 'پلن موجود نیست.'
                });
            }

            const result = await pool.query(
                `INSERT INTO orders
                (user_id, plan_id, server_name, price)
                VALUES ($1, $2, $3, $4)
                RETURNING *`,
                [
                    req.session.user.id,
                    planId,
                    serverName.trim(),
                    plan.rows[0].price
                ]
            );

            res.status(201).json({
                success: true,
                order: result.rows[0]
            });

        } catch {
            res.status(500).json({
                success: false
            });
        }
    });

    router.get('/my', requireAuth, async (req, res) => {
        const result = await pool.query(
            `SELECT o.*, g.name AS game_name, p.name AS plan_name
             FROM orders o
             JOIN plans p ON p.id = o.plan_id
             JOIN games g ON g.id = p.game_id
             WHERE o.user_id = $1
             ORDER BY o.created_at DESC`,
            [req.session.user.id]
        );

        res.json({
            success: true,
            orders: result.rows
        });
    });

    router.get('/admin/all', requireAdmin, async (req, res) => {
        const result = await pool.query(
            `SELECT o.*, u.username
             FROM orders o
             JOIN users u ON u.id = o.user_id
             ORDER BY o.created_at DESC`
        );

        res.json({
            success: true,
            orders: result.rows
        });
    });

    return router;
};

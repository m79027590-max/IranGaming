const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/auth');

module.exports = (pool) => {
    const router = express.Router();

    router.post('/', requireAuth, async (req, res) => {
        const { subject, message } = req.body;

        if (
            typeof subject !== 'string' ||
            subject.length < 3 ||
            subject.length > 200 ||
            typeof message !== 'string' ||
            message.length < 5 ||
            message.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: 'اطلاعات تیکت معتبر نیست.'
            });
        }

        const result = await pool.query(
            `INSERT INTO tickets (user_id, subject, message)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [
                req.session.user.id,
                subject,
                message
            ]
        );

        res.status(201).json({
            success: true,
            ticket: result.rows[0]
        });
    });

    router.get('/my', requireAuth, async (req, res) => {
        const result = await pool.query(
            `SELECT *
             FROM tickets
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [req.session.user.id]
        );

        res.json({
            success: true,
            tickets: result.rows
        });
    });

    router.get('/admin/all', requireAdmin, async (req, res) => {
        const result = await pool.query(
            `SELECT t.*, u.username
             FROM tickets t
             JOIN users u ON u.id = t.user_id
             ORDER BY t.created_at DESC`
        );

        res.json({
            success: true,
            tickets: result.rows
        });
    });

    return router;
};

const express = require('express');
const { requireAuth } = require('../middleware/auth');

module.exports = (pool) => {
    const router = express.Router();

    router.post('/create', requireAuth, async (req, res) => {
        const { orderId } = req.body;

        if (!Number.isSafeInteger(Number(orderId))) {
            return res.status(400).json({
                success: false
            });
        }

        const order = await pool.query(
            `SELECT id, price
             FROM orders
             WHERE id = $1
             AND user_id = $2
             AND status = 'pending'`,
            [orderId, req.session.user.id]
        );

        if (!order.rows.length) {
            return res.status(404).json({
                success: false,
                message: 'سفارش پیدا نشد.'
            });
        }

        const payment = await pool.query(
            `INSERT INTO payments
            (order_id, user_id, amount)
            VALUES ($1, $2, $3)
            RETURNING id, amount, status`,
            [
                orderId,
                req.session.user.id,
                order.rows[0].price
            ]
        );

        res.status(201).json({
            success: true,
            payment: payment.rows[0],
            message: 'درگاه پرداخت هنوز متصل نشده است.'
        });
    });

    router.get('/my', requireAuth, async (req, res) => {
        const result = await pool.query(
            `SELECT id, order_id, amount, status, created_at
             FROM payments
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [req.session.user.id]
        );

        res.json({
            success: true,
            payments: result.rows
        });
    });

    return router;
};

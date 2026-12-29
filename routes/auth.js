const express = require('express');
const bcrypt = require('bcryptjs');
const { z } = require('zod');

module.exports = (pool) => {
    const router = express.Router();

    const registerSchema = z.object({
        username: z.string().min(3).max(50),
        email: z.string().email().max(255),
        password: z.string().min(10).max(72)
    });

    router.post('/register', async (req, res) => {
        try {
            const data = registerSchema.parse(req.body);

            const hash = await bcrypt.hash(data.password, 12);

            const result = await pool.query(
                `INSERT INTO users
                (username, email, password_hash)
                VALUES ($1, $2, $3)
                RETURNING id, username, email, role`,
                [
                    data.username,
                    data.email.toLowerCase(),
                    hash
                ]
            );

            req.session.user = result.rows[0];

            res.status(201).json({
                success: true,
                user: result.rows[0]
            });

        } catch (error) {
            if (error.code === '23505') {
                return res.status(409).json({
                    success: false,
                    message: 'نام کاربری یا ایمیل قبلاً ثبت شده است.'
                });
            }

            res.status(400).json({
                success: false,
                message: 'اطلاعات ثبت‌نام معتبر نیست.'
            });
        }
    });

    router.post('/login', async (req, res) => {
        try {
            const { email, password } = req.body;

            if (
                typeof email !== 'string' ||
                typeof password !== 'string'
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'اطلاعات ورود نامعتبر است.'
                });
            }

            const result = await pool.query(
                'SELECT * FROM users WHERE email = $1',
                [email.toLowerCase()]
            );

            const user = result.rows[0];

            if (
                !user ||
                !(await bcrypt.compare(password, user.password_hash))
            ) {
                return res.status(401).json({
                    success: false,
                    message: 'ایمیل یا رمز عبور اشتباه است.'
                });
            }

            req.session.regenerate((error) => {
                if (error) {
                    return res.status(500).json({
                        success: false
                    });
                }

                req.session.user = {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    role: user.role
                };

                res.json({
                    success: true,
                    user: req.session.user
                });
            });

        } catch {
            res.status(500).json({
                success: false,
                message: 'خطا در ورود.'
            });
        }
    });

    router.post('/logout', (req, res) => {
        req.session.destroy(() => {
            res.clearCookie('iran_server_sid');

            res.json({
                success: true
            });
        });
    });

    router.get('/me', (req, res) => {
        res.json({
            success: true,
            user: req.session.user || null
        });
    });

    return router;
};

require('dotenv').config();

const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const PgSession = require('connect-pg-simple')(session);
const { Pool } = require('pg');
const crypto = require('crypto');

const app = express();

const PORT = process.env.PORT || 3000;
const production = process.env.NODE_ENV === 'production';

if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) {
    throw new Error('Database or session configuration missing.');
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: production ? { rejectUnauthorized: false } : false
});

app.set('trust proxy', production ? 1 : false);
app.disable('x-powered-by');

app.use(helmet());

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({
    extended: false,
    limit: '100kb'
}));

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 150,
    standardHeaders: true,
    legacyHeaders: false
}));

app.use(session({
    name: 'iran_server_sid',
    store: new PgSession({
        pool,
        tableName: 'user_sessions',
        createTableIfMissing: true
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: production,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
}));

// CSRF protection

app.get('/api/csrf-token', (req, res) => {
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    }

    res.json({
        token: req.session.csrfToken
    });
});

app.use('/api', (req, res, next) => {
    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (safeMethods.includes(req.method)) {
        return next();
    }

    const token = req.headers['x-csrf-token'];

    if (
        !token ||
        !req.session.csrfToken ||
        token !== req.session.csrfToken
    ) {
        return res.status(403).json({
            success: false,
            message: 'درخواست معتبر نیست.'
        });
    }

    next();
});

// Routes

app.use('/api/auth', require('./routes/auth')(pool));
app.use('/api/games', require('./routes/games')(pool));
app.use('/api/orders', require('./routes/orders')(pool));
app.use('/api/advertisements', require('./routes/advertisements')(pool));
app.use('/api/payments', require('./routes/payments')(pool));
app.use('/api/tickets', require('./routes/tickets')(pool));

// Health check

app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.json({
            success: true,
            platform: 'Iran Server',
            database: 'connected'
        });
    } catch {
        res.status(503).json({
            success: false,
            database: 'disconnected'
        });
    }
});

// Frontend

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(require('path').join(__dirname, 'public', 'index.html'));
});

// 404

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'صفحه موردنظر پیدا نشد.'
    });
});

// Error handler

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: 'خطای داخلی سرور.'
    });
});

// Start

async function start() {
    try {
        await pool.query('SELECT 1');

        app.listen(PORT, () => {
            console.log('============================');
            console.log('       IRAN SERVER');
            console.log(' Gaming Hosting Platform');
            console.log('============================');
            console.log(`Port: ${PORT}`);
        });
    } catch (error) {
        console.error('Startup failed:', error);
        process.exit(1);
    }
}

start();

const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const config = require('./src/config');
const { log } = require('./src/utils');
const { notFound, errorHandler } = require('./src/middleware/errors');

const healthRouter = require('./src/routes/health');
const contactRouter = require('./src/routes/contact');
const newsletterRouter = require('./src/routes/newsletter');
const chatRouter = require('./src/routes/chat');
const adminRouter = require('./src/routes/admin');
const bookingRouter = require('./src/routes/booking');

const app = express();
const isProd = config.env === 'production';

app.set('trust proxy', 1);

app.use(helmet({
    contentSecurityPolicy: false
}));
app.use(cors());

app.use(express.json({ limit: '100kb' }));

// Never expose sensitive files (data/, src/, .env, package.json, etc.) via static
const BLOCKED = [
    '/data/', '/src/', '/node_modules/', '/.env',
    '/package.json', '/package-lock.json', '/server.js',
    '/railway.json', '/vercel.json', '/.git/'
];
app.use((req, res, next) => {
    if (BLOCKED.some((p) => req.path.toLowerCase().startsWith(p))) {
        return res.status(404).end();
    }
    next();
});
// Static frontend: the built React app (public)
const DIST_DIR = path.join(__dirname, 'public');
app.use(express.static(DIST_DIR, { index: 'index.html', dotfiles: 'deny' }));

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: false,
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({ error: 'Too many requests, please try again later.' })
});

const formLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 10,
    standardHeaders: false,
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({ error: 'Too many submissions, please try again later.' })
});

app.use('/api', apiLimiter);
app.use('/api/contact', formLimiter);
app.use('/api/newsletter', formLimiter);
app.use('/api/booking', formLimiter);

app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);
app.use('/api/newsletter', newsletterRouter);
app.use('/api/chat', chatRouter);
app.use('/api/admin', adminRouter);
app.use('/api/booking', bookingRouter);

app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'admin.html')));

app.use('/api', notFound);

// SPA fallback: serve the React app for any GET that is not an API call,
// not a real file (already handled by express.static) and not an extension path.
app.get('*', (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    if (req.path.startsWith('/api')) return next();
    if (path.extname(req.path)) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'), (err) => {
        if (err) return next(err);
    });
});

if (!isProd) {
    app.use((req, res, next) => {
        log('DEBUG', `${req.method} ${req.originalUrl}`);
        next();
    });
}

app.use(errorHandler);

// Bind a real HTTP server only when run directly (node server.js).
// On Vercel / serverless the exported Express app is invoked instead.
if (require.main === module && process.env.VERCEL !== '1') {
    const server = app.listen(config.port, () => {
        log('INFO', `Moldrivo backend running at http://localhost:${config.port} (${config.env})`);
    });
    const shutdown = (signal) => {
        log('INFO', `${signal} received, shutting down...`);
        server.close(() => {
            log('INFO', 'Server closed gracefully');
            process.exit(0);
        });
        setTimeout(() => process.exit(1), 10000).unref();
    };
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
}

module.exports = app;
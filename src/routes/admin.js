const express = require('express');
const crypto = require('crypto');
const config = require('../config');
const { listLeads, listSubscribers, listMeetings, setArchived, adminLog, listAdminLogs, emailOf } = require('../db');
const { asyncHandler } = require('../utils');

const router = express.Router();

// In-memory token store (resets on server restart — acceptable for this use case)
const tokenExpiry = new Map();
const TOKEN_TTL = 1000 * 60 * 60 * 8; // 8 hours

function makeToken() {
    const token = crypto.randomBytes(24).toString('hex');
    tokenExpiry.set(token, Date.now() + TOKEN_TTL);
    return token;
}

function isValidToken(req) {
    const header = req.headers['authorization'] || '';
    const token = header.startsWith('Bearer ')
        ? header.slice(7)
        : (req.headers['x-admin-token'] || '');
    if (!token || !tokenExpiry.has(token)) return false;
    if (Date.now() > tokenExpiry.get(token)) {
        tokenExpiry.delete(token);
        return false;
    }
    return true;
}

function requireAdmin(req, res, next) {
    if (!isValidToken(req)) return res.status(401).json({ error: 'Unauthorized' });
    next();
}

const getArchived = (req) => (req.query.archived === '1' ? 1 : 0);

router.post('/login', asyncHandler(async (req, res) => {
    const { username, password } = req.body || {};
    if (username === config.adminUser && password === config.adminPass) {
        await adminLog('login', `Signed in as ${username}`);
        return res.json({ token: makeToken() });
    }
    await adminLog('login_failed', `Failed login attempt for "${username}"`);
    res.status(401).json({ error: 'Invalid username or password' });
}));

router.post('/logout', requireAdmin, asyncHandler(async (req, res) => {
    const header = req.headers['authorization'] || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : (req.headers['x-admin-token'] || '');
    tokenExpiry.delete(token);
    await adminLog('logout', 'Signed out');
    res.json({ success: true });
}));

router.get('/leads', requireAdmin, asyncHandler(async (req, res) => {
    res.json({ leads: await listLeads(getArchived(req)) });
}));

router.get('/subscribers', requireAdmin, asyncHandler(async (req, res) => {
    res.json({ subscribers: await listSubscribers(getArchived(req)) });
}));

router.get('/meetings', requireAdmin, asyncHandler(async (req, res) => {
    res.json({ meetings: await listMeetings(getArchived(req)) });
}));

router.get('/logs', requireAdmin, asyncHandler(async (req, res) => {
    res.json({ logs: await listAdminLogs(100) });
}));

// Soft delete (archive) + restore for each table
[['leads', 'lead'], ['subscribers', 'subscriber'], ['meetings', 'meeting']].forEach(([table, label]) => {
    router.delete(`/${table}/:id`, requireAdmin, asyncHandler(async (req, res) => {
        const email = await emailOf(table, req.params.id);
        await setArchived(table, req.params.id, true);
        await adminLog(`${label}_archived`, email || req.params.id);
        res.json({ success: true, archived: true });
    }));

    router.post(`/${table}/:id/restore`, requireAdmin, asyncHandler(async (req, res) => {
        const email = await emailOf(table, req.params.id);
        await setArchived(table, req.params.id, false);
        await adminLog(`${label}_restored`, email || req.params.id);
        res.json({ success: true, archived: false });
    }));
});

module.exports = router;
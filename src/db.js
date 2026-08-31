const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const TURSO_URL = process.env.TURSO_URL || '';
const TURSO_AUTH_TOKEN = process.env.TURSO_AUTH_TOKEN || '';
const useTurso = Boolean(TURSO_URL && TURSO_AUTH_TOKEN);

let client = null;      // @libsql/client (async) when Turso
let local = null;       // node:sqlite DatabaseSync (local fallback)

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT DEFAULT '',
    budget TEXT DEFAULT '',
    service TEXT NOT NULL,
    message TEXT NOT NULL,
    source TEXT DEFAULT 'unknown',
    ip TEXT,
    archived INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS subscribers (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    source TEXT DEFAULT 'unknown',
    archived INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS meetings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    notes TEXT DEFAULT '',
    status TEXT DEFAULT 'requested',
    source TEXT DEFAULT 'unknown',
    archived INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS admin_logs (
    id TEXT PRIMARY KEY,
    action TEXT NOT NULL,
    detail TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );`
];

async function init() {
    if (useTurso) {
        if (client) return client;
        const { createClient } = require('@libsql/client');
        client = createClient({ url: TURSO_URL, authToken: TURSO_AUTH_TOKEN });
        for (const sql of SCHEMA_STATEMENTS) {
            await client.execute(sql);
        }
        await ensureColumn(client, 'leads', 'archived', 'INTEGER DEFAULT 0');
        await ensureColumn(client, 'subscribers', 'archived', 'INTEGER DEFAULT 0');
        await ensureColumn(client, 'meetings', 'archived', 'INTEGER DEFAULT 0');
        return client;
    }

    if (local) return local;
    const { DatabaseSync } = require('node:sqlite');
    const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
    const DB_FILE = path.join(DATA_DIR, 'moldrivo.db');
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    local = new DatabaseSync(DB_FILE);
    for (const sql of SCHEMA_STATEMENTS) {
        local.exec(sql);
    }
    ensureColumnSync(local, 'leads', 'archived', 'INTEGER DEFAULT 0');
    ensureColumnSync(local, 'subscribers', 'archived', 'INTEGER DEFAULT 0');
    ensureColumnSync(local, 'meetings', 'archived', 'INTEGER DEFAULT 0');
    return local;
}

// PRAGMA-based migration helpers (async for Turso, sync for local)
async function ensureColumn(c, table, column, ddl) {
    const { rows } = await c.execute(`PRAGMA table_info(${table})`);
    if (!rows.some((r) => r.name === column)) {
        await c.execute(`ALTER TABLE ${table} ADD COLUMN ${column} ${ddl}`);
    }
}

function ensureColumnSync(c, table, column, ddl) {
    const cols = c.prepare(`PRAGMA table_info(${table})`).all();
    if (!cols.some((r) => r.name === column)) {
        c.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${ddl}`);
    }
}

// Unified async query helpers
async function run(sql, params = []) {
    if (useTurso) {
        await (await init()).execute({ sql, args: params });
        return;
    }
    (await init()).prepare(sql).run(...params);
}

async function getRow(sql, params = []) {
    if (useTurso) {
        const { rows } = await (await init()).execute({ sql, args: params });
        return rows[0] || null;
    }
    return (await init()).prepare(sql).get(...params) || null;
}

async function allRows(sql, params = []) {
    if (useTurso) {
        const { rows } = await (await init()).execute({ sql, args: params });
        return rows;
    }
    return (await init()).prepare(sql).all(...params);
}

async function createLead(lead) {
    const id = crypto.randomUUID();
    await run(
        `INSERT INTO leads (id, name, email, company, budget, service, message, source, ip, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, lead.name, lead.email, lead.company, lead.budget, lead.service, lead.message, lead.source, lead.ip, lead.createdAt]
    );
    return { ...lead, id };
}

async function createSubscriber(subscriber) {
    const id = crypto.randomUUID();
    await run(
        `INSERT INTO subscribers (id, email, source, created_at) VALUES (?, ?, ?, ?)`,
        [id, subscriber.email, subscriber.source, subscriber.createdAt]
    );
    return { ...subscriber, id };
}

async function findSubscriberByEmail(email) {
    return getRow('SELECT * FROM subscribers WHERE email = ?', [email]);
}

async function createMeeting(meeting) {
    const id = crypto.randomUUID();
    await run(
        `INSERT INTO meetings (id, name, email, date, time, notes, status, source, created_at)
         VALUES (?, ?, ?, ?, ?, ?, 'requested', ?, ?)`,
        [id, meeting.name, meeting.email, meeting.date, meeting.time, meeting.notes, meeting.source, meeting.createdAt]
    );
    return { ...meeting, id };
}

async function listLeads(archived = 0) {
    return allRows('SELECT * FROM leads WHERE archived = ? ORDER BY created_at DESC', [archived]);
}

async function listSubscribers(archived = 0) {
    return allRows('SELECT * FROM subscribers WHERE archived = ? ORDER BY created_at DESC', [archived]);
}

async function listMeetings(archived = 0) {
    return allRows('SELECT * FROM meetings WHERE archived = ? ORDER BY created_at DESC', [archived]);
}

async function setArchived(table, id, archived) {
    await run(`UPDATE ${table} SET archived = ? WHERE id = ?`, [archived ? 1 : 0, String(id)]);
}

async function findDuplicate(table, email, conditions) {
    const keys = Object.keys(conditions || {});
    if (!keys.length) return null;
    const where = keys.map((k) => `${k} = ?`).join(' AND ');
    const params = [email, ...keys.map((k) => conditions[k])];
    return getRow(`SELECT id FROM ${table} WHERE email = ? AND ${where} AND archived = 0`, params);
}

async function emailOf(table, id) {
    try {
        const row = await getRow(`SELECT email FROM ${table} WHERE id = ?`, [String(id)]);
        return row ? row.email : '';
    } catch (e) {
        return '';
    }
}

async function adminLog(action, detail) {
    await run(
        `INSERT INTO admin_logs (id, action, detail, created_at) VALUES (?, ?, ?, ?)`,
        [crypto.randomUUID(), action, String(detail || ''), new Date().toISOString()]
    );
}

async function listAdminLogs(limit = 100) {
    return allRows('SELECT * FROM admin_logs ORDER BY created_at DESC LIMIT ?', [limit]);
}

async function countLeads() {
    const row = await getRow('SELECT COUNT(*) AS total FROM leads');
    return row ? row.total : 0;
}

async function countSubscribers() {
    const row = await getRow('SELECT COUNT(*) AS total FROM subscribers');
    return row ? row.total : 0;
}

async function countMeetings() {
    const row = await getRow('SELECT COUNT(*) AS total FROM meetings');
    return row ? row.total : 0;
}

module.exports = {
    init,
    createLead,
    createSubscriber,
    findSubscriberByEmail,
    createMeeting,
    findDuplicate,
    emailOf,
    listLeads,
    listSubscribers,
    listMeetings,
    setArchived,
    adminLog,
    listAdminLogs,
    countLeads,
    countSubscribers,
    countMeetings
};
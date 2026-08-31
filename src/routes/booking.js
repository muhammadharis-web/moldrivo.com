const express = require('express');

const { createMeeting, findDuplicate } = require('../db');
const { isValidEmail, cleanText, asyncHandler } = require('../utils');

const router = express.Router();

router.post('/', asyncHandler(async (req, res) => {
    const { name, email, date, time, notes = '' } = req.body || {};

    const cleanName = cleanText(name);
    const cleanEmail = cleanText(email);
    const cleanDate = cleanText(date);
    const cleanTime = cleanText(time);
    const cleanNotes = cleanText(notes);

    if (!cleanName) return res.status(400).json({ error: 'Name is required' });
    if (!isValidEmail(cleanEmail)) return res.status(400).json({ error: 'A valid email is required' });
    if (!cleanDate) return res.status(400).json({ error: 'Please select a date' });
    if (!cleanTime) return res.status(400).json({ error: 'Please select a time' });

    const dup = await findDuplicate('meetings', cleanEmail, { date: cleanDate, time: cleanTime });
    if (dup) return res.status(409).json({ error: 'You already have a booking at this date & time.' });

    const meeting = {
        name: cleanName,
        email: cleanEmail,
        date: cleanDate,
        time: cleanTime,
        notes: cleanNotes,
        createdAt: new Date().toISOString(),
        source: req.get('referer') || 'unknown'
    };

    const saved = await createMeeting(meeting);
    res.status(201).json({ success: true, id: saved.id });
}));

module.exports = router;
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { nama, email, password } = req.body;
    try {
        if (!nama || !email || !password) {
            return res.status(400).json({ message: 'Semua field wajib diisi' });
        }

    const existing = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ message: 'Email sudah terdaftar' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        // Logic insert
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }

};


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
        const result = await db.query(
            'INSERT INTO users (nama, email, password) VALUES ($1, $2, $3) RETURNING id',
            [nama, email, hashedPassword]
        );

        res.status(201).json({
            status: 'success',
            message: 'Registrasi berhasil',
            userId: result.rows[0].id
        });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }

};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Email tidak ditemukan' });
        }

        const user = result.rows[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Password salah' });
        }
                const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            status: 'success',
            message: 'Login berhasil',
            token,
            user: {
                id: user.id,
                nama: user.nama,
                email: user.email,
                tinggi_badan: user.tinggi_badan,
                target_kalori: user.target_kalori
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};
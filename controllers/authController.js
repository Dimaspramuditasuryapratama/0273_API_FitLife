const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const fullName = req.body.full_name || req.body.nama;
  const { email, password } = req.body;
  try {
    if (!fullName || !email || !password) {
      return res.status(400).json({ success: false, message: 'Semua field wajib diisi', data: null });
    }

    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Email sudah terdaftar', data: null });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)',
      [fullName, email, hashedPassword]
    );

    const userId = result.insertId;
    const token = jwt.sign(
      { id: userId, email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      data: {
        token,
        user: { id: userId, full_name: fullName, email }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Email tidak ditemukan', data: null });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Password salah', data: null });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(200).json({
      success: true,
      message: 'Login berhasil',
      data: {
        token,
        user: { id: user.id, full_name: user.full_name, email: user.email }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.getMe = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, full_name, email FROM users WHERE id = ?', [req.user.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan', data: null });
    }
    res.status(200).json({ success: true, message: 'OK', data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};
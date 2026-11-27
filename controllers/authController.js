const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { nama, email, password } = req.body;
    try {
        if (!nama || !email || !password) {
            return res.status(400).json({ message: 'Semua field wajib diisi' });
        }
        // Logic selanjutnya
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }

};


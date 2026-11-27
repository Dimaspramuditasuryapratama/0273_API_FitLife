const db = require('../config/db');

exports.hitungIMT = async (req, res) => {
    const { berat_badan, tinggi_badan, userId } = req.body;
    try {
        if (!berat_badan || !tinggi_badan) {
            return res.status(400).json({ message: 'Berat dan tinggi badan wajib diisi' });
        }
        // Logic kalkulasi
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};
const db = require('../config/db');

exports.tambahKalori = async (req, res) => {
    const { userId, nama_makanan, kalori } = req.body;
    try {
        if (!userId || !nama_makanan || !kalori) {
            return res.status(400).json({ message: 'Data tidak lengkap' });
        }
        // Logic insert
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};
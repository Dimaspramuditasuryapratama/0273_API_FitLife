const db = require('../config/db');

exports.tambahKalori = async (req, res) => {
    const { userId, nama_makanan, kalori } = req.body;
    // Logic tambah kalori
};
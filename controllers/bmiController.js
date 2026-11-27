const db = require('../config/db');

exports.hitungIMT = async (req, res) => {
    const { berat_badan, tinggi_badan, userId } = req.body;
    // Logic kalkulasi
};
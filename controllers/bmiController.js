const db = require('../config/db');

exports.hitungIMT = async (req, res) => {
    const { berat_badan, tinggi_badan, userId } = req.body;
    try {
        if (!berat_badan || !tinggi_badan) {
            return res.status(400).json({ message: 'Berat dan tinggi badan wajib diisi' });
        }

        const tinggiMeter = tinggi_badan / 100;
        const nilaiImt = (berat_badan / (tinggiMeter * tinggiMeter)).toFixed(2);

        let kategori = '';
        if (nilaiImt < 18.5) kategori = 'Kurus';
        else if (nilaiImt >= 18.5 && nilaiImt < 25) kategori = 'Normal';
        else if (nilaiImt >= 25 && nilaiImt < 30) kategori = 'Gemuk';
        else kategori = 'Obesitas';
        // Logic simpan & response
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};
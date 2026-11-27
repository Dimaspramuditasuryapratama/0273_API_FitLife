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
                if (userId) {
            await db.query(
                'INSERT INTO bmi_records (user_id, berat_badan, tinggi_badan, nilai_imt, kategori) VALUES ($1, $2, $3, $4, $5)',
                [userId, berat_badan, tinggi_badan, nilaiImt, kategori]
            );
        }

        res.status(200).json({
            status: 'success',
            data: {
                berat_badan,
                tinggi_badan,
                nilai_imt: parseFloat(nilaiImt),
                kategori
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};

exports.getRiwayatIMT = async (req, res) => {
    const { userId } = req.params;
    try {
        const result = await db.query(
            'SELECT * FROM bmi_records WHERE user_id = $1 ORDER BY created_at DESC',
            [userId]
        );
        res.status(200).json({ status: 'success', data: result.rows });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};
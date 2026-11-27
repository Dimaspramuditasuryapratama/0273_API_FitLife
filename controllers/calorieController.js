const db = require('../config/db');

exports.tambahKalori = async (req, res) => {
    const { userId, nama_makanan, kalori } = req.body;
    try {
        if (!userId || !nama_makanan || !kalori) {
            return res.status(400).json({ message: 'Data tidak lengkap' });
        }
                const tanggal = new Date().toISOString().split('T')[0];
        const result = await db.query(
            'INSERT INTO calorie_records (user_id, nama_makanan, kalori, tanggal) VALUES ($1, $2, $3, $4) RETURNING id',
            [userId, nama_makanan, kalori, tanggal]
        );

        res.status(201).json({
            status: 'success',
            message: 'Kalori berhasil ditambahkan',
            id: result.rows[0].id
        });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};

exports.getKaloriHariIni = async (req, res) => {
    const { userId } = req.params;
    try {
        const tanggal = new Date().toISOString().split('T')[0];
        const result = await db.query(
            'SELECT * FROM calorie_records WHERE user_id = $1 AND tanggal = $2',
            [userId, tanggal]
        );
        const totalKalori = result.rows.reduce((sum, item) => sum + item.kalori, 0);
        res.status(200).json({
            status: 'success',
            data: result.rows,
            total_kalori: totalKalori
        });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};

exports.hapusKalori = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM calorie_records WHERE id = $1', [id]);
        res.status(200).json({ status: 'success', message: 'Data kalori dihapus' });
    } catch (error) {
        res.status(500).json({ message: 'Error server', error: error.message });
    }
};
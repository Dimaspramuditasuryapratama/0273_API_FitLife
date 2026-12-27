const db = require('../config/db');

exports.getWeightLogs = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, user_id, weight_kg, entry_date FROM weight_entries WHERE user_id = ? ORDER BY entry_date ASC',
      [req.user.id]
    );
    const data = rows.map(r => ({
      id: r.id,
      user_id: r.user_id,
      weight_kg: r.weight_kg,
      log_date: typeof r.entry_date === 'string' ? r.entry_date.slice(0, 10) : r.entry_date.toISOString().slice(0, 10)
    }));
    res.status(200).json({ success: true, message: 'OK', data });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.createWeightLog = async (req, res) => {
  const { weight_kg, log_date } = req.body;
  const entryDate = log_date || new Date().toISOString().split('T')[0];
  try {
    await db.query(
      `INSERT INTO weight_entries (user_id, weight_kg, entry_date)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE weight_kg = VALUES(weight_kg)`,
      [req.user.id, weight_kg, entryDate]
    );
    const [rows] = await db.query(
      'SELECT id, user_id, weight_kg, entry_date FROM weight_entries WHERE user_id = ? AND entry_date = ?',
      [req.user.id, entryDate]
    );
    const r = rows[0];
    res.status(201).json({
      success: true,
      message: 'Berat badan disimpan',
      data: {
        id: r.id,
        user_id: r.user_id,
        weight_kg: r.weight_kg,
        log_date: entryDate
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.deleteWeightLog = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM weight_entries WHERE id = ? AND user_id = ?', [id, req.user.id]);
    res.status(200).json({ success: true, message: 'Catatan berat dihapus', data: null });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};
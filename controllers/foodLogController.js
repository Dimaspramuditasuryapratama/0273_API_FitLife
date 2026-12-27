const db = require('../config/db');

const mealMap = { sarapan: 1, makan_siang: 2, makan_malam: 3, camilan: 4 };
const mealReverse = { 1: 'sarapan', 2: 'makan_siang', 3: 'makan_malam', 4: 'camilan' };

exports.getFoodLogs = async (req, res) => {
  const date = req.query.date || new Date().toISOString().split('T')[0];
  try {
    const [rows] = await db.query(
      `SELECT id, user_id, meal_type_id, name, calories_per_serving, entry_date
       FROM food_entries
       WHERE user_id = ? AND entry_date = ?
       ORDER BY id ASC`,
      [req.user.id, date]
    );
    const data = rows.map(r => ({
      id: r.id,
      user_id: r.user_id,
      food_name: r.name,
      calories: r.calories_per_serving,
      meal_type: mealReverse[r.meal_type_id] || 'sarapan',
      log_date: typeof r.entry_date === 'string' ? r.entry_date.slice(0, 10) : r.entry_date.toISOString().slice(0, 10)
    }));
    res.status(200).json({ success: true, message: 'OK', data });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.createFoodLog = async (req, res) => {
  const { food_name, calories, meal_type, log_date } = req.body;
  const normalizedMeal = (meal_type || 'sarapan').toLowerCase().trim().replace(/\s+/g, '_');
  const mealTypeId = mealMap[normalizedMeal] || 1;
  const entryDate = log_date || new Date().toISOString().split('T')[0];
  try {
    const [result] = await db.query(
      `INSERT INTO food_entries (user_id, meal_type_id, name, calories_per_serving, servings, entry_date)
       VALUES (?, ?, ?, ?, 1.0, ?)`,
      [req.user.id, mealTypeId, food_name, Math.round(Number(calories)), entryDate]
    );
    res.status(201).json({
      success: true,
      message: 'Makanan ditambahkan',
      data: {
        id: result.insertId,
        user_id: req.user.id,
        food_name,
        calories: Math.round(Number(calories)),
        meal_type: mealReverse[mealTypeId],
        log_date: entryDate
      }
    });
  } catch (error) {
    console.error('Error createFoodLog:', error);
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.updateFoodLog = async (req, res) => {
  const { id } = req.params;
  const { food_name, calories, meal_type, log_date } = req.body;
  const mealTypeId = mealMap[(meal_type || 'sarapan').toLowerCase()] || 1;
  try {
    await db.query(
      `UPDATE food_entries
       SET name = ?, calories_per_serving = ?, meal_type_id = ?, entry_date = ?
       WHERE id = ? AND user_id = ?`,
      [food_name, calories, mealTypeId, log_date, id, req.user.id]
    );
    res.status(200).json({
      success: true,
      message: 'Makanan diperbarui',
      data: { id: Number(id), user_id: req.user.id, food_name, calories, meal_type, log_date }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.deleteFoodLog = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM food_entries WHERE id = ? AND user_id = ?', [id, req.user.id]);
    res.status(200).json({ success: true, message: 'Makanan dihapus', data: null });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};
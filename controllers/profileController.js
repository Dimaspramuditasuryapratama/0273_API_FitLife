const db = require('../config/db');

exports.getProfile = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT p.user_id, p.sex, p.age, p.height_cm, p.activity_level_id, p.goal_id,
              (SELECT w.weight_kg FROM weight_entries w WHERE w.user_id = p.user_id ORDER BY w.entry_date DESC LIMIT 1) AS weight_kg
       FROM user_profiles p
       WHERE p.user_id = ?`,
      [req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Profil belum dilengkapi', data: null });
    }
    const p = rows[0];
    res.status(200).json({
      success: true,
      message: 'OK',
      data: {
        user_id: p.user_id,
        gender: p.sex.toLowerCase(),
        age: p.age,
        height_cm: p.height_cm,
        weight_kg: p.weight_kg || 0,
        activity_level_id: p.activity_level_id,
        goal_id: p.goal_id
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};

exports.updateProfile = async (req, res) => {
  const { gender, age, height_cm, weight_kg, activity_level_id, goal_id } = req.body;
  const sex = (gender || 'PRIA').toUpperCase();
  try {
    await db.query(
      `INSERT INTO user_profiles (user_id, sex, age, height_cm, activity_level_id, goal_id)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         sex = VALUES(sex),
         age = VALUES(age),
         height_cm = VALUES(height_cm),
         activity_level_id = VALUES(activity_level_id),
         goal_id = VALUES(goal_id)`,
      [req.user.id, sex, age, height_cm, activity_level_id, goal_id]
    );

    if (weight_kg) {
      const today = new Date().toISOString().split('T')[0];
      await db.query(
        `INSERT INTO weight_entries (user_id, weight_kg, entry_date)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE weight_kg = VALUES(weight_kg)`,
        [req.user.id, weight_kg, today]
      );
    }

    res.status(200).json({
      success: true,
      message: 'Profil berhasil disimpan',
      data: {
        user_id: req.user.id,
        gender: sex.toLowerCase(),
        age,
        height_cm,
        weight_kg,
        activity_level_id,
        goal_id
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error server: ' + error.message, data: null });
  }
};
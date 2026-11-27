const express = require('express');
const router = express.Router();
const calorieController = require('../controllers/calorieController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, calorieController.tambahKalori);
router.get('/:userId/hari-ini', auth, calorieController.getKaloriHariIni);
router.delete('/:id', auth, calorieController.hapusKalori);

module.exports = router;
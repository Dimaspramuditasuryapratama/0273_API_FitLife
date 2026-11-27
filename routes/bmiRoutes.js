const express = require('express');
const router = express.Router();
const bmiController = require('../controllers/bmiController');
const auth = require('../middleware/authMiddleware');

router.post('/hitung', auth, bmiController.hitungIMT);
router.get('/riwayat/:userId', auth, bmiController.getRiwayatIMT);

module.exports = router;
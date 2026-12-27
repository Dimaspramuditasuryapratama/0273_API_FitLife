const express = require('express');
const router = express.Router();
const weightLogController = require('../controllers/weightLogController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, weightLogController.getWeightLogs);
router.post('/', auth, weightLogController.createWeightLog);
router.delete('/:id', auth, weightLogController.deleteWeightLog);

module.exports = router;
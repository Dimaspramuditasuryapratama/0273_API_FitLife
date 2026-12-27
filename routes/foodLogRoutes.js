const express = require('express');
const router = express.Router();
const foodLogController = require('../controllers/foodLogController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, foodLogController.getFoodLogs);
router.post('/', auth, foodLogController.createFoodLog);
router.put('/:id', auth, foodLogController.updateFoodLog);
router.delete('/:id', auth, foodLogController.deleteFoodLog);

module.exports = router;
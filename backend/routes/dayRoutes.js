const express = require('express');
const router = express.Router();
const { getDayInfo } = require('../controllers/dayController');

// Поддерживаем два варианта:
// 1. /api/day?month=12&day=10
// 2. /api/day/12/10
router.get('/', getDayInfo);
router.get('/:month/:day', getDayInfo);

module.exports = router;
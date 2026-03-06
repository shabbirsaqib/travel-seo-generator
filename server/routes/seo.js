const express = require('express');
const router = express.Router();
const seoController = require('../controllers/seoController');

router.post('/analyze', seoController.analyzeContent);
router.post('/improve', seoController.improveContent);

module.exports = router;

const express = require('express');
const router = express.Router();
const tourController = require('../controllers/tourController');

router.post('/generate', tourController.generateTourContent);
router.post('/semantic-keywords', tourController.getSemanticKeywords);
router.post('/faq', tourController.generateFAQ);

module.exports = router;

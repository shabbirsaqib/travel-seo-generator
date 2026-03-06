const tourGenerator = require('../services/tourGeneratorService');

async function generateTourContent(req, res) {
  try {
    const { focusKeyword, tourIntro, duration, location, category } = req.body;

    if (!focusKeyword || !tourIntro) {
      return res.status(400).json({ error: 'Focus keyword and tour intro are required' });
    }

    const result = await tourGenerator.generateTourContent({
      focusKeyword: focusKeyword.trim(),
      tourIntro: tourIntro.trim(),
      duration: duration || '',
      location: location || '',
      category: category || ''
    });

    res.json(result);
  } catch (err) {
    console.error('Tour generation error:', err);
    res.status(500).json({
      error: err.message || 'Failed to generate tour content'
    });
  }
}

async function getSemanticKeywords(req, res) {
  try {
    const { focusKeyword, context } = req.body;

    if (!focusKeyword) {
      return res.status(400).json({ error: 'Focus keyword is required' });
    }

    const keywords = await tourGenerator.getSemanticKeywords(
      focusKeyword.trim(),
      context || ''
    );

    res.json({ keywords: Array.isArray(keywords) ? keywords : [keywords] });
  } catch (err) {
    console.error('Semantic keywords error:', err);
    res.status(500).json({
      error: err.message || 'Failed to extract semantic keywords'
    });
  }
}

async function generateFAQ(req, res) {
  try {
    const { focusKeyword, tourIntro, duration } = req.body;

    if (!focusKeyword) {
      return res.status(400).json({ error: 'Focus keyword is required' });
    }

    const questions = await tourGenerator.generateFAQ(
      focusKeyword.trim(),
      tourIntro || '',
      duration || ''
    );

    res.json({ questions: Array.isArray(questions) ? questions : [questions] });
  } catch (err) {
    console.error('FAQ generation error:', err);
    res.status(500).json({
      error: err.message || 'Failed to generate FAQ'
    });
  }
}

module.exports = {
  generateTourContent,
  getSemanticKeywords,
  generateFAQ
};

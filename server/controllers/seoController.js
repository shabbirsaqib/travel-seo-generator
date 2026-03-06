const seoAnalyzer = require('../utils/seoAnalyzer');
const contentImprover = require('../services/contentImproverService');

async function analyzeContent(req, res) {
  try {
    const { content, focusKeyword } = req.body;

    const result = seoAnalyzer.analyzeContent(
      content || '',
      focusKeyword || ''
    );

    res.json(result);
  } catch (err) {
    console.error('SEO analysis error:', err);
    res.status(500).json({
      error: err.message || 'Failed to analyze content'
    });
  }
}

async function improveContent(req, res) {
  try {
    const { content, focusKeyword } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const improved = await contentImprover.improveContent(
      content.trim(),
      focusKeyword || ''
    );

    res.json({ improvedContent: improved });
  } catch (err) {
    console.error('Content improvement error:', err);
    res.status(500).json({
      error: err.message || 'Failed to improve content'
    });
  }
}

module.exports = {
  analyzeContent,
  improveContent
};

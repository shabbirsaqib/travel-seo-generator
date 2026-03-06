/**
 * SEO Analyzer - Evaluates content quality for travel tour pages
 * Scoring: 0-100 based on multiple factors
 */

function analyzeContent(content, focusKeyword) {
  if (!content || typeof content !== 'string') {
    return getEmptyResult();
  }

  const keyword = (focusKeyword || '').toLowerCase().trim();
  const text = content.toLowerCase();
  const words = content.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // 1. Keyword density (target 1-2%, max 15 points)
  const keywordMatches = (text.match(new RegExp(escapeRegex(keyword), 'gi')) || []).length;
  const density = keyword ? (keywordMatches / Math.max(wordCount, 1)) * 100 : 0;
  const densityScore = keyword
    ? Math.min(15, Math.max(0, Math.round(density >= 0.5 && density <= 2.5 ? 15 : density < 0.5 ? density * 15 : Math.max(0, 15 - (density - 2.5) * 2))))
    : 0;

  // 2. Keyword in first paragraph (max 15 points)
  const firstParagraph = content.split(/\n\n+/)[0] || content.substring(0, 300);
  const firstParaScore = keyword && firstParagraph.toLowerCase().includes(keyword) ? 15 : 0;

  // 3. Heading structure (max 15 points)
  const headings = content.match(/^#+\s+.+$/gm) || content.match(/<h[1-6][^>]*>.+?<\/h[1-6]>/gi) || [];
  const hasH1 = content.includes('<h1') || content.match(/^#\s+/m);
  const headingScore = hasH1 ? 10 : 5;
  const structureBonus = headings.length >= 2 ? 5 : headings.length >= 1 ? 2 : 0;

  // 4. Content length (target 400+, ideal 600+, max 20 points)
  let lengthScore = 0;
  if (wordCount >= 800) lengthScore = 20;
  else if (wordCount >= 600) lengthScore = 18;
  else if (wordCount >= 400) lengthScore = 15;
  else if (wordCount >= 300) lengthScore = 10;
  else if (wordCount >= 200) lengthScore = 5;

  // 5. Semantic keywords (basic check - related terms, max 10 points)
  const semanticTerms = ['tour', 'visit', 'experience', 'explore', 'discover', 'private', 'guide', 'sightseeing'];
  const foundSemantic = semanticTerms.filter(t => text.includes(t)).length;
  const semanticScore = Math.min(10, Math.round((foundSemantic / semanticTerms.length) * 10));

  // 6. Readability (sentence length variety, max 10 points)
  const sentences = content.split(/[.!?]+/).filter(Boolean);
  const avgWordsPerSentence = sentences.length ? wordCount / sentences.length : 0;
  const readabilityScore = avgWordsPerSentence >= 15 && avgWordsPerSentence <= 25 ? 10 : avgWordsPerSentence >= 10 && avgWordsPerSentence <= 30 ? 7 : 5;

  // 7. Internal linking opportunities (mentions of places/attractions, max 10 points)
  const placeMentions = (content.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(Temple|Shrine|Market|Park|Tower|Museum|Castle)\b/g) || []).length;
  const linkScore = Math.min(10, placeMentions * 2);

  // 8. Keyword placement (title, meta) - not in content analysis, skip for content-only

  const totalScore = Math.max(0, Math.min(100, Math.round(
    densityScore + firstParaScore + headingScore + structureBonus + lengthScore + semanticScore + readabilityScore + linkScore
  )));

  const suggestions = buildSuggestions({
    keyword,
    density,
    firstParaScore,
    wordCount,
    hasH1,
    headings: headings.length,
    foundSemantic,
    placeMentions
  });

  return {
    score: totalScore,
    metrics: {
      keywordDensity: Math.round(density * 100) / 100,
      keywordInFirstParagraph: firstParaScore > 0,
      wordCount,
      headingCount: headings.length,
      semanticScore,
      readabilityScore
    },
    suggestions,
    grade: getGrade(totalScore)
  };
}

function buildSuggestions(data) {
  const s = [];

  if (data.keyword && data.density < 0.5) {
    s.push('Add focus keyword to first paragraph and body for better density');
  }
  if (data.keyword && data.firstParaScore === 0) {
    s.push('Add focus keyword to the first paragraph');
  }
  if (data.wordCount < 400) {
    s.push(`Increase content length to at least 400 words (current: ${data.wordCount}). Target 600+ for better SEO.`);
  } else if (data.wordCount < 600) {
    s.push(`Consider expanding to 600+ words for stronger SEO`);
  }
  if (data.keyword && data.foundSemantic < 3) {
    s.push('Add related semantic keywords (e.g., sightseeing tour, day tour, private guide)');
  }
  if (!data.hasH1 && data.headings === 0) {
    s.push('Add H1 heading and subheadings (H2, H3) for structure');
  }
  if (data.headings < 2) {
    s.push('Add more subheadings to break up content');
  }
  if (data.placeMentions < 2) {
    s.push('Mention specific attractions/places for internal linking opportunities');
  }
  if (s.length === 0) {
    s.push('Content looks good! Consider adding an FAQ section for featured snippets.');
  }

  return s;
}

function getGrade(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getEmptyResult() {
  return {
    score: 0,
    metrics: { keywordDensity: 0, keywordInFirstParagraph: false, wordCount: 0, headingCount: 0, semanticScore: 0, readabilityScore: 0 },
    suggestions: ['Paste content to analyze'],
    grade: 'F'
  };
}

module.exports = { analyzeContent };

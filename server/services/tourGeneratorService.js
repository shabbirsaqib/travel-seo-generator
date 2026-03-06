const { chatCompletion } = require('./openaiService');

async function generateTourContent(input) {
  const {
    focusKeyword,
    tourIntro,
    duration,
    location,
    category
  } = input;

  const systemPrompt = `You are an expert SEO content writer for a travel tour website. Generate professional, human-sounding content that is optimized for search engines while remaining engaging for readers. Always output valid JSON.`;

  const userPrompt = `Generate complete tour content for the admin panel. Use this information:
- Focus keyword: ${focusKeyword}
- Tour intro: ${tourIntro}
- Duration: ${duration || 'Not specified'}
- Location: ${location || 'Not specified'}
- Category: ${category || 'Not specified'}

Return a JSON object with exactly these keys (no extra keys, valid JSON only):
{
  "title": "SEO optimized tour title including focus keyword (max 70 chars)",
  "slug": "seo-friendly-url-slug-lowercase-with-hyphens-only",
  "subtitle": "Short engaging subtitle (1 sentence)",
  "shortName": "Short tour label for homepage buttons (2-5 words)",
  "description": "SEO optimized tour description, 400-600 words, human sounding",
  "itinerary": [
    {"name": "Attraction Name", "description": "One sentence description of the attraction and what visitors experience"}
  ],
  "highlights": ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4", "Highlight 5"],
  "included": ["Item 1", "Item 2", "Item 3"],
  "notIncluded": ["Item 1", "Item 2"],
  "meetingLocation": "Default pickup description including districts/areas covered",
  "accessibility": ["Tag 1", "Tag 2", "Tag 3"],
  "metaTitle": "Meta title max 60 characters with focus keyword",
  "metaDescription": "Meta description max 160 characters compelling and keyword-rich",
  "metaKeywords": "keyword1, keyword2, keyword3, keyword4, keyword5"
}

Generate 5-7 realistic itinerary stops based on the location. Generate 5-7 highlights. Generate 3-5 included items, 2-4 not included items. Generate 4-6 accessibility tags.`;

  const content = await chatCompletion(
    [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
    { max_tokens: 4096 }
  );

  return parseGeneratedJson(content);
}

async function getSemanticKeywords(focusKeyword, context = '') {
  const systemPrompt = `You are an SEO keyword research expert. Extract related semantic keywords that a travel website would use. Return valid JSON only.`;

  const userPrompt = `Focus keyword: "${focusKeyword}"
${context ? `Context: ${context}` : ''}

Return a JSON array of 5-8 related semantic keywords (strings only). Example format:
["Tokyo sightseeing tour", "Tokyo private guide", "Tokyo day tour", "Tokyo city tour"]`;

  const content = await chatCompletion(
    [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
    { temperature: 0.5 }
  );

  try {
    const parsed = JSON.parse(extractJson(content));
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    return parseKeywordsFromText(content);
  }
}

async function generateFAQ(focusKeyword, tourIntro, duration) {
  const systemPrompt = `You are an SEO expert. Generate FAQ questions that are SEO-friendly and answer common traveler questions. Return valid JSON only.`;

  const userPrompt = `Focus keyword: ${focusKeyword}
Tour intro: ${tourIntro}
Duration: ${duration || 'Not specified'}

Generate 5-7 FAQ questions as a JSON array of strings. Each question should:
- Include the focus keyword or related terms naturally
- Address common traveler concerns (what's included, duration, customization, booking, etc.)
Example: ["What is included in the Tokyo private car tour?", "How long is the Tokyo sightseeing tour?"]`;

  const content = await chatCompletion(
    [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
    { temperature: 0.6 }
  );

  try {
    const parsed = JSON.parse(extractJson(content));
    return Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    return parseKeywordsFromText(content);
  }
}

function parseGeneratedJson(content) {
  const jsonStr = extractJson(content);
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    throw new Error('Failed to parse generated content. Please try again.');
  }
}

function extractJson(str) {
  const match = str.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
  return match ? match[0] : str;
}

function parseKeywordsFromText(text) {
  const lines = text.split(/\n/).map(s => s.replace(/^[-*\d.)\s]+/, '').trim()).filter(Boolean);
  const keywords = lines.filter(l => l.length < 80 && !l.startsWith('{'));
  return keywords.slice(0, 8);
}

module.exports = {
  generateTourContent,
  getSemanticKeywords,
  generateFAQ
};

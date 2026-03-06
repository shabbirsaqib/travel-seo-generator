const { chatCompletion } = require('./openaiService');

async function improveContent(content, focusKeyword) {
  const systemPrompt = `You are an expert SEO content editor for travel websites. Rewrite content to:
1. Improve keyword distribution naturally (include focus keyword in first paragraph, throughout body)
2. Improve readability (varied sentence length, clear structure)
3. Expand thin content where needed
4. Fix weak or generic sections
5. Add semantic related keywords naturally
6. Keep the tone human and engaging
7. Do NOT add headings or markdown unless the original had them
8. Output only the improved text, no explanations or JSON`;

  const userPrompt = `Focus keyword: "${focusKeyword || 'tour'}"

Improve this content for SEO and readability. Return only the improved text:

---
${content}
---`;

  const improved = await chatCompletion(
    [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
    { temperature: 0.6, max_tokens: 4096 }
  );

  return improved.trim();
}

module.exports = { improveContent };

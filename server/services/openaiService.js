const OpenAI = require('openai');

let _openai = null;
function getOpenAI() {
  if (!_openai) {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error('OPENAI_API_KEY environment variable is required');
    _openai = new OpenAI({ apiKey: key });
  }
  return _openai;
}

async function chatCompletion(messages, options = {}) {
  const openai = getOpenAI();
  const response = await openai.chat.completions.create({
    model: options.model || 'gpt-4o-mini',
    messages,
    temperature: options.temperature ?? 0.7,
    max_tokens: options.max_tokens ?? 2048
  });
  return response.choices[0]?.message?.content?.trim() || '';
}

module.exports = { getOpenAI, chatCompletion };

const API = '/api';

async function request(path, method = 'GET', body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  if (body && (method === 'POST' || method === 'PUT')) {
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(`${API}${path}`, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

export const tourApi = {
  generate: (payload) => request('/tour/generate', 'POST', payload),
  semanticKeywords: (payload) => request('/tour/semantic-keywords', 'POST', payload),
  faq: (payload) => request('/tour/faq', 'POST', payload)
};

export const seoApi = {
  analyze: (payload) => request('/seo/analyze', 'POST', payload),
  improve: (payload) => request('/seo/improve', 'POST', payload)
};

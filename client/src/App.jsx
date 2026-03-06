import { useState } from 'react';
import { tourApi, seoApi } from './api';
import CopyField from './components/CopyField';
import './App.css';

export default function App() {
  const [form, setForm] = useState({
    focusKeyword: '',
    tourIntro: '',
    duration: '',
    location: '',
    category: ''
  });
  const [generated, setGenerated] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState('');

  // SEO Analyzer state
  const [analyzeContent, setAnalyzeContent] = useState('');
  const [analyzeKeyword, setAnalyzeKeyword] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [improvedContent, setImprovedContent] = useState('');

  // Semantic keywords & FAQ
  const [semanticKeywords, setSemanticKeywords] = useState([]);
  const [faqQuestions, setFaqQuestions] = useState([]);

  const updateForm = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleGenerate = async () => {
    setLoading('generate');
    setError('');
    try {
      const data = await tourApi.generate(form);
      setGenerated(data);
    } catch (e) {
      setError(e.message || 'Generation failed');
      setGenerated(null);
    } finally {
      setLoading(null);
    }
  };

  const handleAnalyze = async () => {
    setLoading('analyze');
    setError('');
    try {
      const data = await seoApi.analyze({ content: analyzeContent, focusKeyword: analyzeKeyword });
      setAnalysis(data);
    } catch (e) {
      setError(e.message || 'Analysis failed');
      setAnalysis(null);
    } finally {
      setLoading(null);
    }
  };

  const handleImprove = async () => {
    if (!analyzeContent.trim()) {
      setError('Paste content first to improve');
      return;
    }
    setLoading('improve');
    setError('');
    try {
      const { improvedContent: improved } = await seoApi.improve({
        content: analyzeContent,
        focusKeyword: analyzeKeyword || form.focusKeyword
      });
      setImprovedContent(improved);
    } catch (e) {
      setError(e.message || 'Improvement failed');
      setImprovedContent('');
    } finally {
      setLoading(null);
    }
  };

  const handleSemanticKeywords = async () => {
    const kw = form.focusKeyword || analyzeKeyword;
    if (!kw.trim()) {
      setError('Enter focus keyword first');
      return;
    }
    setLoading('semantic');
    setError('');
    try {
      const { keywords } = await tourApi.semanticKeywords({ focusKeyword: kw, context: form.tourIntro });
      setSemanticKeywords(keywords || []);
    } catch (e) {
      setError(e.message || 'Failed');
      setSemanticKeywords([]);
    } finally {
      setLoading(null);
    }
  };

  const handleGenerateFAQ = async () => {
    const kw = form.focusKeyword || analyzeKeyword;
    if (!kw.trim()) {
      setError('Enter focus keyword first');
      return;
    }
    setLoading('faq');
    setError('');
    try {
      const { questions } = await tourApi.faq({
        focusKeyword: kw,
        tourIntro: form.tourIntro,
        duration: form.duration
      });
      setFaqQuestions(questions || []);
    } catch (e) {
      setError(e.message || 'Failed');
      setFaqQuestions([]);
    } finally {
      setLoading(null);
    }
  };

  const formatItinerary = (arr) =>
    Array.isArray(arr)
      ? arr.map((i) => (typeof i === 'object' ? `${i.name}\n${i.description || ''}` : i)).join('\n\n')
      : '';

  const formatList = (arr) => (Array.isArray(arr) ? arr.join('\n') : String(arr || ''));

  return (
    <div className="app">
      <header className="header">
        <h1>Travel SEO Generator & Analyzer</h1>
        <p>Generate and optimize tour content for your admin panel</p>
      </header>

      <main className="main">
        {/* Input Section */}
        <section className="card input-section">
          <h2>Input</h2>
          <div className="form-grid">
            <div className="field">
              <label>Focus Keyword</label>
              <input
                value={form.focusKeyword}
                onChange={(e) => updateForm('focusKeyword', e.target.value)}
                placeholder="e.g. Tokyo private car tour"
              />
            </div>
            <div className="field full">
              <label>Tour Short Intro</label>
              <textarea
                value={form.tourIntro}
                onChange={(e) => updateForm('tourIntro', e.target.value)}
                placeholder="Explore Tokyo's top attractions in a private vehicle with an English speaking chauffeur."
                rows={3}
              />
            </div>
            <div className="field">
              <label>Tour Duration</label>
              <input
                value={form.duration}
                onChange={(e) => updateForm('duration', e.target.value)}
                placeholder="e.g. 8 hours"
              />
            </div>
            <div className="field">
              <label>Tour Location</label>
              <input
                value={form.location}
                onChange={(e) => updateForm('location', e.target.value)}
                placeholder="e.g. Tokyo"
              />
            </div>
            <div className="field">
              <label>Tour Category</label>
              <input
                value={form.category}
                onChange={(e) => updateForm('category', e.target.value)}
                placeholder="e.g. Private tours"
              />
            </div>
          </div>
          <div className="action-buttons">
            <button onClick={handleGenerate} disabled={loading || !form.focusKeyword || !form.tourIntro} className="btn btn-primary">
              {loading === 'generate' ? 'Generating…' : 'Generate Tour Content'}
            </button>
          </div>
        </section>

        {/* Generated Content Output */}
        {generated && (
          <section className="card output-section">
            <h2>Generated Tour Content</h2>
            <div className="output-grid">
              <CopyField label="Title" value={generated.title} />
              <CopyField label="Slug" value={generated.slug} />
              <CopyField label="Subtitle" value={generated.subtitle} />
              <CopyField label="Short Name" value={generated.shortName} />
              <CopyField label="Description" value={generated.description} multiline />
              <CopyField label="Itinerary" value={formatItinerary(generated.itinerary)} multiline />
              <CopyField label="Highlights" value={formatList(generated.highlights)} multiline />
              <CopyField label="What's Included" value={formatList(generated.included)} multiline />
              <CopyField label="What's Not Included" value={formatList(generated.notIncluded)} multiline />
              <CopyField label="Meeting Location" value={generated.meetingLocation} multiline />
              <CopyField label="Accessibility" value={formatList(generated.accessibility)} multiline />
              <CopyField label="Meta Title" value={generated.metaTitle} />
              <CopyField label="Meta Description" value={generated.metaDescription} multiline />
              <CopyField label="Meta Keywords" value={generated.metaKeywords} />
            </div>
          </section>
        )}

        {/* SEO Analyzer */}
        <section className="card">
          <h2>SEO Analyzer</h2>
          <div className="analyzer-inputs">
            <div className="field">
              <label>Focus Keyword (for analysis)</label>
              <input value={analyzeKeyword} onChange={(e) => setAnalyzeKeyword(e.target.value)} placeholder="Focus keyword" />
            </div>
            <div className="field full">
              <label>Content to Analyze</label>
              <textarea
                value={analyzeContent}
                onChange={(e) => setAnalyzeContent(e.target.value)}
                placeholder="Paste your tour description or page content here…"
                rows={6}
              />
            </div>
          </div>
          <div className="action-buttons">
            <button onClick={handleAnalyze} disabled={loading || !analyzeContent} className="btn btn-secondary">
              {loading === 'analyze' ? 'Analyzing…' : 'Analyze SEO'}
            </button>
            <button onClick={handleImprove} disabled={loading || !analyzeContent} className="btn btn-accent">
              {loading === 'improve' ? 'Improving…' : 'Improve Content With AI'}
            </button>
          </div>

          {analysis && (
            <div className="analysis-result">
              <div className="score-section">
                <div className="score-circle" data-grade={analysis.grade}>
                  <span className="score-value">{analysis.score}</span>
                  <span className="score-grade">{analysis.grade}</span>
                </div>
                <div className="score-metrics">
                  <div className="metric-bar">
                    <label>Keyword Density</label>
                    <div className="bar-wrap">
                      <div className="bar" style={{ width: `${Math.min(100, analysis.metrics.keywordDensity * 50)}%` }} />
                    </div>
                    <span>{analysis.metrics.keywordDensity}%</span>
                  </div>
                  <div className="metric-row">
                    <span>Word Count</span>
                    <strong>{analysis.metrics.wordCount}</strong>
                  </div>
                  <div className="metric-row">
                    <span>Keyword in 1st Paragraph</span>
                    <strong>{analysis.metrics.keywordInFirstParagraph ? 'Yes' : 'No'}</strong>
                  </div>
                </div>
              </div>
              <div className="suggestions">
                <h4>Suggestions</h4>
                <ul>
                  {analysis.suggestions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {improvedContent && (
            <div className="improved-section">
              <h4>Improved Content</h4>
              <CopyField label="Improved text" value={improvedContent} multiline />
            </div>
          )}
        </section>

        {/* Semantic Keywords & FAQ */}
        <section className="card">
          <h2>Semantic Keywords & FAQ</h2>
          <div className="action-buttons">
            <button
              onClick={handleSemanticKeywords}
              disabled={loading || !(form.focusKeyword || analyzeKeyword)}
              className="btn btn-secondary"
            >
              {loading === 'semantic' ? 'Extracting…' : 'Extract Semantic Keywords'}
            </button>
            <button
              onClick={handleGenerateFAQ}
              disabled={loading || !(form.focusKeyword || analyzeKeyword)}
              className="btn btn-secondary"
            >
              {loading === 'faq' ? 'Generating…' : 'Generate FAQ'}
            </button>
          </div>
          {semanticKeywords.length > 0 && (
            <div className="result-block">
              <h4>Related Keywords</h4>
              <CopyField label="Keywords" value={semanticKeywords.join(', ')} />
            </div>
          )}
          {faqQuestions.length > 0 && (
            <div className="result-block">
              <h4>FAQ Questions</h4>
              <CopyField label="Questions" value={faqQuestions.join('\n')} multiline />
            </div>
          )}
        </section>

        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}
      </main>
    </div>
  );
}

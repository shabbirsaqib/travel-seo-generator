import { useState } from 'react';

export default function CopyField({ label, value, multiline = false }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(typeof value === 'string' ? value : JSON.stringify(value, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const display = Array.isArray(value)
    ? value.map((v, i) => (typeof v === 'object' && v?.name ? `${v.name}\n${v.description || ''}` : String(v))).join('\n\n')
    : typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value || '');

  return (
    <div className="copy-field">
      <div className="copy-field-header">
        <label>{label}</label>
        <button type="button" onClick={copy} className="copy-btn" disabled={!value}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      {value != null && (
        <div className={`copy-field-value ${multiline ? 'multiline' : ''}`}>
          {multiline ? (
            <pre>{display}</pre>
          ) : (
            <span>{display}</span>
          )}
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { ResultBox, TextInput } from '../../components/primitives';
import { slugify } from '../../utils/text';

export default function UrlSlugGenerator() {
  const [input, setInput] = useState('10 Easy Ways to Compress Images for the Web in 2026!');
  const [separator, setSeparator] = useState('-');
  const [lowercase, setLowercase] = useState(true);
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [batchMode, setBatchMode] = useState(false);
  const [maxLength, setMaxLength] = useState(80);
  const [baseUrl, setBaseUrl] = useState('https://example.com/blog/');

  const output = useMemo(() => {
    if (!batchMode) {
      return slugify(input, { separator, lowercase, removeStopWords, maxLength });
    }
    return input
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => slugify(line, { separator, lowercase, removeStopWords, maxLength }))
      .join('\n');
  }, [input, separator, lowercase, removeStopWords, batchMode, maxLength]);

  return (
    <div className="tool-stack">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <div className="pill-tabs">
          <button
            type="button"
            className={`pill-tab ${separator === '-' ? 'active' : ''}`}
            onClick={() => setSeparator('-')}
          >
            Hyphen (-)
          </button>
          <button
            type="button"
            className={`pill-tab ${separator === '_' ? 'active' : ''}`}
            onClick={() => setSeparator('_')}
          >
            Underscore (_)
          </button>
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} />
          Lowercase
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input type="checkbox" checked={removeStopWords} onChange={(e) => setRemoveStopWords(e.target.checked)} />
          Remove stop words
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input type="checkbox" checked={batchMode} onChange={(e) => setBatchMode(e.target.checked)} />
          Batch mode (one per line)
        </label>
      </div>

      <div className="tool-two-col">
        <TextInput
          id="slug-base-url"
          label="Base URL (for preview)"
          value={baseUrl}
          onChange={setBaseUrl}
        />
        <div className="field">
          <label htmlFor="slug-maxlen" className="field-label">
            Max Slug Length ({maxLength} chars)
          </label>
          <input
            id="slug-maxlen"
            type="number"
            min={10}
            max={200}
            className="input"
            value={maxLength}
            onChange={(e) => setMaxLength(Math.max(10, Math.min(200, Number(e.target.value) || 80)))}
          />
        </div>
      </div>

      <TextInput
        id="slug-input"
        label={batchMode ? 'Titles (one per line)' : 'Page title or phrase'}
        multiline={batchMode}
        rows={6}
        value={input}
        onChange={setInput}
        placeholder="Enter headline or phrase..."
      />

      {!batchMode && output && (
        <div className="info-banner" style={{ wordBreak: 'break-all' }}>
          <span>
            <strong>Full URL Preview:</strong> {baseUrl}
            {output}
          </span>
        </div>
      )}

      <ResultBox title="Generated Slug(s)" value={output} filename="url-slugs.txt" />
    </div>
  );
}

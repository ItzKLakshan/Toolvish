import { useMemo, useState } from 'react';
import { CopyButton, DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';
import { formatJsonString } from '../../utils/text';

const SAMPLE_JSON = `{"brand":"TOOLVISH","tagline":"Create. Convert. Optimize. Grow.","clientSideOnly":true,"launchTools":30,"categories":["YouTube","Video","Audio","Image","SEO"]}`;

export default function JsonFormatter() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState(2);
  const [minify, setMinify] = useState(false);
  const [sortKeys, setSortKeys] = useState(false);

  const result = useMemo(
    () => formatJsonString(input, { indent, minify, sortKeys }),
    [input, indent, minify, sortKeys]
  );

  return (
    <div className="tool-stack">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="pill-tabs">
          <button
            type="button"
            className={`pill-tab ${!minify && indent === 2 ? 'active' : ''}`}
            onClick={() => {
              setMinify(false);
              setIndent(2);
            }}
          >
            2 Spaces
          </button>
          <button
            type="button"
            className={`pill-tab ${!minify && indent === 4 ? 'active' : ''}`}
            onClick={() => {
              setMinify(false);
              setIndent(4);
            }}
          >
            4 Spaces
          </button>
          <button
            type="button"
            className={`pill-tab ${minify ? 'active' : ''}`}
            onClick={() => setMinify(true)}
          >
            Minify
          </button>
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={sortKeys}
            onChange={(e) => setSortKeys(e.target.checked)}
          />
          Sort keys alphabetically
        </label>
      </div>

      <div className="tool-two-col">
        <TextInput
          id="json-input"
          label="Raw JSON input"
          multiline
          rows={12}
          value={input}
          onChange={setInput}
          placeholder='{"hello": "world"}'
        />

        <div className="field">
          <div className="field-label">
            <span>Formatted JSON</span>
            {result.ok && (
              <span className="badge badge-green">
                Valid {result.type} ({result.keysCount} {result.type === 'Array' ? 'items' : 'keys'})
              </span>
            )}
          </div>
          <div className="result-box" style={{ flex: 1, minHeight: '286px', display: 'flex', flexDirection: 'column' }}>
            <div className="result-box-header">
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Output</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <CopyButton text={result.output} disabled={!result.ok} />
                <DownloadButton
                  text={result.output}
                  filename="formatted.json"
                  mimeType="application/json;charset=utf-8"
                  label="Download .json"
                  disabled={!result.ok}
                />
              </div>
            </div>
            {result.ok ? (
              <pre className="result-pre" style={{ overflowX: 'auto', maxHeight: '340px' }}>
                {result.output}
              </pre>
            ) : (
              <ErrorMessage message={result.error} />
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setInput(SAMPLE_JSON)}>
          Load Sample
        </button>
        <button type="button" className="btn btn-ghost btn-sm" disabled={!input} onClick={() => setInput('')}>
          Clear
        </button>
      </div>
    </div>
  );
}

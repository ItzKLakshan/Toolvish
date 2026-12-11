import { useMemo, useState } from 'react';
import { CopyButton, TextInput } from '../../components/primitives';
import { countTextStats } from '../../utils/text';

const LIMITS = [
  { name: 'SEO Meta Title', max: 60 },
  { name: 'YouTube Title', max: 100 },
  { name: 'SEO Meta Description', max: 160 },
  { name: 'X (Twitter) Post', max: 280 },
  { name: 'Instagram Caption', max: 2200 },
];

export default function CharacterCounter() {
  const [text, setText] = useState('Build fast, privacy-first tools directly in the browser.');
  const stats = useMemo(() => countTextStats(text), [text]);

  return (
    <div className="tool-stack">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.characters.toLocaleString()}</div>
          <div className="stat-label">Characters</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.charactersNoSpaces.toLocaleString()}</div>
          <div className="stat-label">Without spaces</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.bytes.toLocaleString()}</div>
          <div className="stat-label">UTF-8 Bytes</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.words.toLocaleString()}</div>
          <div className="stat-label">Words</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.lines.toLocaleString()}</div>
          <div className="stat-label">Lines</div>
        </div>
      </div>

      <TextInput
        id="char-counter-input"
        label="Text to measure"
        multiline
        rows={7}
        value={text}
        onChange={setText}
        placeholder="Type or paste any text..."
      />

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        <CopyButton text={text} label="Copy Text" />
        <button type="button" className="btn btn-ghost btn-sm" disabled={!text} onClick={() => setText('')}>
          Clear
        </button>
      </div>

      <div className="result-box">
        <div className="field-label" style={{ marginBottom: '0.85rem' }}>
          <span>Platform Character Limits</span>
        </div>
        <div className="tool-stack" style={{ gap: '0.85rem' }}>
          {LIMITS.map((limit) => {
            const pct = Math.min(100, Math.round((stats.characters / limit.max) * 100));
            const over = stats.characters > limit.max;
            return (
              <div key={limit.name}>
                <div className="field-label" style={{ marginBottom: '0.3rem', fontSize: '0.84rem' }}>
                  <span>{limit.name}</span>
                  <span style={{ color: over ? 'var(--color-danger)' : 'var(--text-secondary)' }}>
                    {stats.characters} / {limit.max} ({over ? `${stats.characters - limit.max} over` : `${limit.max - stats.characters} left`})
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${pct}%`,
                      background: over ? 'var(--color-danger)' : undefined,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { CopyButton, DownloadButton, TextInput } from '../../components/primitives';
import { countTextStats, formatDurationCompact } from '../../utils/text';

export default function WordCounter() {
  const [text, setText] = useState(
    'Toolvish processes your writing right inside your browser. Paste an article, script, or essay here to inspect word counts, reading time, and repeated keywords instantly.'
  );

  const stats = useMemo(() => countTextStats(text), [text]);

  return (
    <div className="tool-stack">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.words.toLocaleString()}</div>
          <div className="stat-label">Words</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.characters.toLocaleString()}</div>
          <div className="stat-label">Characters</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.charactersNoSpaces.toLocaleString()}</div>
          <div className="stat-label">Chars (no spaces)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.sentences.toLocaleString()}</div>
          <div className="stat-label">Sentences</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.paragraphs.toLocaleString()}</div>
          <div className="stat-label">Paragraphs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{formatDurationCompact(stats.readingTimeSeconds)}</div>
          <div className="stat-label">Reading time (225 wpm)</div>
        </div>
      </div>

      <TextInput
        id="word-counter-input"
        label="Your text"
        hint={`Speaking time: ~${formatDurationCompact(stats.speakingTimeSeconds)}`}
        multiline
        rows={8}
        value={text}
        onChange={setText}
        placeholder="Type or paste your text here..."
      />

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        <CopyButton text={text} label="Copy Text" />
        <DownloadButton text={text} filename="word-counter-text.txt" label="Download .txt" />
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          disabled={!text}
          onClick={() => setText('')}
        >
          Clear
        </button>
      </div>

      {stats.topKeywords.length > 0 && (
        <div className="result-box">
          <div className="field-label" style={{ marginBottom: '0.75rem' }}>
            <span>Top Repeated Keywords</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Excluding common stop words</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {stats.topKeywords.map((item) => (
              <span key={item.word} className="badge badge-violet">
                {item.word}: {item.count}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

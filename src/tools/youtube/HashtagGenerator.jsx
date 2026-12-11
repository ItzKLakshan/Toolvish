import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { ErrorMessage, ResultBox, TextInput } from '../../components/primitives';
import { shuffleWithSeed } from '../../utils/templates';

function toTagWord(str) {
  return str
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
}

const SUFFIXES = [
  '', 'Tips', 'Tutorial', 'Guide', 'Hacks', 'Workflow', 'Setup', 'ForBeginners',
  'Ideas', 'Mistakes', 'Pro', 'Secrets', 'Explained', 'Checklist', 'Review',
  'Tools', 'Community', 'Strategy', '2026', 'Creators', 'Life', 'Studio',
  'Daily', 'Mastery', 'Steps', 'Challenge', 'Comparison', 'Breakdown', 'Shorts', 'Growth',
];

export default function HashtagGenerator() {
  const [topic, setTopic] = useState('Desk Setup');
  const [subtopic, setSubtopic] = useState('Minimalist');
  const [format, setFormat] = useState('long'); // long | shorts
  const [lowercase, setLowercase] = useState(false);
  const [count, setCount] = useState(10);
  const [seed, setSeed] = useState(1);

  const trimmed = topic.trim();
  const error = !trimmed ? 'Enter a topic to generate hashtags.' : null;

  const hashtags = useMemo(() => {
    if (error) return [];
    const base = toTagWord(trimmed);
    const sub = toTagWord(subtopic);
    const year = String(new Date().getFullYear());

    const pool = SUFFIXES.map((suf) => `#${base}${suf === '2026' ? year : suf}`);
    if (sub) {
      pool.unshift(`#${sub}${base}`, `#${sub}`, `#${base}${sub}`);
    }
    if (format === 'shorts') {
      pool.unshift('#Shorts', '#YouTubeShorts', `#${base}Shorts`);
    }

    const unique = [...new Set(pool)];
    const picked = [
      unique[0],
      ...shuffleWithSeed(unique.slice(1), seed),
    ].slice(0, count);

    return picked.map((tag) => (lowercase ? tag.toLowerCase() : tag));
  }, [trimmed, subtopic, format, lowercase, count, seed, error]);

  const output = hashtags.join(' ');

  return (
    <div className="tool-stack">
      <div className="tool-two-col">
        <TextInput
          id="yt-hash-topic"
          label="Main Topic *"
          value={topic}
          onChange={setTopic}
          placeholder="e.g., Street Photography"
        />
        <TextInput
          id="yt-hash-sub"
          label="Subtopic / Niche (optional)"
          value={subtopic}
          onChange={setSubtopic}
          placeholder="e.g., Fujifilm"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="pill-tabs">
          <button
            type="button"
            className={`pill-tab ${format === 'long' ? 'active' : ''}`}
            onClick={() => setFormat('long')}
          >
            Standard Video
          </button>
          <button
            type="button"
            className={`pill-tab ${format === 'shorts' ? 'active' : ''}`}
            onClick={() => setFormat('shorts')}
          >
            YouTube Shorts
          </button>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <select
            className="select"
            aria-label="Number of hashtags"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            style={{ width: 'auto' }}
          >
            <option value={3}>3 tags (Above title)</option>
            <option value={8}>8 tags (Balanced)</option>
            <option value={12}>12 tags (Description)</option>
          </select>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
            <input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} />
            lowercase
          </label>

          <button type="button" className="btn btn-primary btn-sm" onClick={() => setSeed((s) => s + 1)}>
            <RefreshCw size={15} aria-hidden="true" />
            Regenerate
          </button>
        </div>
      </div>

      <ErrorMessage message={error} />
      {output && <ResultBox title="Generated Hashtags" value={output} filename="youtube-hashtags.txt" />}
    </div>
  );
}

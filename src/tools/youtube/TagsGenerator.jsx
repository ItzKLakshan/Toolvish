import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CopyButton, DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';
import { interpolateTemplate, shuffleWithSeed } from '../../utils/templates';

const TAG_PATTERNS = [
  '{keyword}',
  '{keyword} tutorial',
  '{keyword} for beginners',
  'how to {keyword}',
  '{keyword} {year}',
  '{keyword} tips',
  '{keyword} guide',
  'best {keyword}',
  '{keyword} step by step',
  '{keyword} workflow',
  '{keyword} mistakes',
  '{keyword} setup',
  '{keyword} explained',
  '{keyword} {niche}',
  '{niche} {keyword}',
  '{keyword} review',
  '{keyword} walkthrough',
  '{keyword} tricks',
  'learn {keyword}',
  '{keyword} checklist',
  '{keyword} examples',
  '{keyword} strategy',
  'easy {keyword}',
  '{keyword} secrets',
  '{keyword} fast',
  '{keyword} at home',
  '{keyword} tools',
  '{keyword} pro tips',
  '{keyword} ideas',
  '{keyword} comparison',
  '{niche} tips',
  '{niche} tutorial {year}',
];

export default function TagsGenerator() {
  const [keyword, setKeyword] = useState('podcast editing');
  const [niche, setNiche] = useState('audacity');
  const [seed, setSeed] = useState(1);
  const [excluded, setExcluded] = useState(new Set());

  const trimmed = keyword.trim();
  const error = !trimmed
    ? 'Enter a topic to generate YouTube tags.'
    : trimmed.length > 60
      ? 'Keep your primary topic under 60 characters.'
      : null;

  const tags = useMemo(() => {
    if (error) return [];
    const year = new Date().getFullYear();
    const cleanNiche = niche.trim() || 'creator';
    const raw = shuffleWithSeed(TAG_PATTERNS, seed).map((p) =>
      interpolateTemplate(p, { keyword: trimmed.toLowerCase(), niche: cleanNiche.toLowerCase(), year })
    );

    const unique = [...new Set(raw)];
    const withinBudget = [];
    let runningLen = 0;
    for (const tag of unique) {
      const nextLen = runningLen + (withinBudget.length > 0 ? 2 : 0) + tag.length;
      if (nextLen <= 495) {
        withinBudget.push(tag);
        runningLen = nextLen;
      }
    }
    return withinBudget;
  }, [trimmed, niche, seed, error]);

  const activeTags = tags.filter((t) => !excluded.has(t));
  const commaString = activeTags.join(', ');

  const toggleTag = (tag) => {
    setExcluded((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  };

  return (
    <div className="tool-stack">
      <div className="tool-two-col">
        <TextInput
          id="yt-tags-keyword"
          label="Primary Video Topic *"
          value={keyword}
          onChange={(v) => {
            setKeyword(v);
            setExcluded(new Set());
          }}
          placeholder="e.g., color grading"
        />
        <TextInput
          id="yt-tags-niche"
          label="Niche / Software / Tool (optional)"
          value={niche}
          onChange={(v) => {
            setNiche(v);
            setExcluded(new Set());
          }}
          placeholder="e.g., davinci resolve"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setExcluded(new Set());
            setSeed((s) => s + 1);
          }}
        >
          <RefreshCw size={16} aria-hidden="true" />
          Shuffle Tag Variations
        </button>

        <span
          className={`badge ${commaString.length <= 500 ? 'badge-green' : 'badge-amber'}`}
        >
          {commaString.length} / 500 YouTube tag characters
        </span>
      </div>

      <ErrorMessage message={error} />

      {tags.length > 0 && (
        <>
          <div className="field">
            <span className="field-label">Click any tag to toggle it on/off ({activeTags.length} selected)</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {tags.map((tag) => {
                const isOff = excluded.has(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`pill-tab ${!isOff ? 'active' : ''}`}
                    style={{ opacity: isOff ? 0.45 : 1, textDecoration: isOff ? 'line-through' : 'none' }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="result-box">
            <div className="result-box-header">
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Comma-Separated Tags (Ready for YouTube Studio)
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <CopyButton text={commaString} label="Copy Tags" />
                <DownloadButton text={commaString} filename="youtube-tags.txt" label="Download .txt" />
              </div>
            </div>
            <pre className="result-pre">{commaString || 'Select at least one tag above.'}</pre>
          </div>
        </>
      )}
    </div>
  );
}

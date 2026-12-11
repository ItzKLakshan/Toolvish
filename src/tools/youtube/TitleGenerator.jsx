import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CopyButton, DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';
import { generateFromPatterns } from '../../utils/templates';

const YOUTUBE_TITLE_PATTERNS = [
  'How to {keyword} in {year} (Step-by-Step for {audience})',
  '{number} {keyword} Mistakes Ruining Your Results (Fix Them Fast)',
  'I Tested {keyword} for 30 Days — Here Is What Happened',
  'The ONLY {keyword} Guide You Need in {year}',
  '{number} {keyword} Tips Every {audience} Should Know',
  'Stop Doing {keyword} Wrong — Try This Simple System Instead',
  'How {audience} Can Master {keyword} in Under {number} Minutes',
  '{keyword} Explained Simply (Zero Fluff Tutorial)',
  'Why Most {audience} Quit {keyword} — And How to Win',
  '{number} Pro {keyword} Tricks Nobody Talks About',
  'Before You Try {keyword}, Watch This First!',
  '{keyword} vs. The Old Way: What Actually Works in {year}?',
  'From Beginner to Confident: My Complete {keyword} Workflow',
  '{number} Things I Wish I Knew Before Starting {keyword}',
  'How to {keyword} Without Spending a Fortune',
  'The Truth About {keyword} in {year} (Honest Breakdown)',
  '{number} Fast {keyword} Hacks That Instantly Save Hours',
  'Can You Really {keyword} as a Beginner? Let’s Test It',
  'My Exact {keyword} Setup for {year} (Full Walkthrough)',
  'Don’t Ignore This {keyword} Rule in {year}',
  '{keyword} Masterclass: {number} Lessons in One Video',
  'What Happens When You Upgrade Your {keyword} Strategy?',
  '{number} Signs Your {keyword} Needs an Immediate Fix',
  'How to {keyword} Step by Step (Even With Zero Experience)',
  'The Smartest Way for {audience} to Approach {keyword}',
  '{number} Free {keyword} Resources Worth Bookmarking',
  'Why Simple {keyword} Beats Complex Gear Every Time',
  'A Realistic {keyword} Routine for Busy {audience}',
  'Fix Your {keyword} Results in {number} Easy Steps',
  '{keyword} Q&A: Answering Your Top {number} Questions',
  'The {year} {keyword} Checklist You Can Follow Today',
  'How I Cut My {keyword} Time in Half With This Trick',
];

export default function TitleGenerator() {
  const [keyword, setKeyword] = useState('Home Video Lighting');
  const [audience, setAudience] = useState('Solo Creators');
  const [seed, setSeed] = useState(1);

  const trimmed = keyword.trim();
  const error = !trimmed
    ? 'Please enter a video topic or keyword.'
    : trimmed.length > 80
      ? 'Topic must be 80 characters or fewer.'
      : null;

  const titles = useMemo(() => {
    if (error) return [];
    return generateFromPatterns({
      patterns: YOUTUBE_TITLE_PATTERNS,
      slots: { keyword: trimmed, audience: audience.trim() || 'Creators' },
      seed,
      limit: 12,
    });
  }, [trimmed, audience, seed, error]);

  const allText = titles.join('\n');

  return (
    <div className="tool-stack">
      <div className="tool-two-col">
        <TextInput
          id="yt-title-keyword"
          label="Video Topic / Keyword *"
          value={keyword}
          onChange={setKeyword}
          placeholder="e.g., Video Editing, Notion Setup"
        />
        <TextInput
          id="yt-title-audience"
          label="Target Audience (optional)"
          value={audience}
          onChange={setAudience}
          placeholder="e.g., Beginners, Freelancers"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <button type="button" className="btn btn-primary" onClick={() => setSeed((s) => s + 1)}>
          <RefreshCw size={16} aria-hidden="true" />
          Regenerate Titles
        </button>

        {titles.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <CopyButton text={allText} label="Copy All" />
            <DownloadButton text={allText} filename="youtube-titles.txt" label="Download .txt" />
          </div>
        )}
      </div>

      <ErrorMessage message={error} />

      <div className="tool-stack" style={{ gap: '0.75rem' }}>
        {titles.map((title, idx) => (
          <div
            key={idx}
            className="result-box"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}
          >
            <div>
              <div style={{ fontWeight: 600 }}>{title}</div>
              <div
                style={{
                  fontSize: '0.78rem',
                  color: title.length <= 65 ? 'var(--color-success)' : 'var(--color-warning)',
                  marginTop: '0.2rem',
                }}
              >
                {title.length} / 100 chars {title.length <= 65 ? '• Mobile-safe length' : '• May wrap on mobile'}
              </div>
            </div>
            <CopyButton text={title} />
          </div>
        ))}
      </div>
    </div>
  );
}

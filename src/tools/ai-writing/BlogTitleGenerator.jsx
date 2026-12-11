import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CopyButton, DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';
import { generateFromPatterns } from '../../utils/templates';

const BLOG_TITLE_PATTERNS = [
  'How to {keyword} in {year} (A Practical Guide for {audience})',
  '{number} Proven Ways to {keyword} Without Wasting Time',
  'The Complete {keyword} Checklist for {audience}',
  '{keyword}: {number} Common Mistakes and How to Avoid Them',
  'Why Most {audience} Struggle With {keyword} (And What Works Instead)',
  'A Step-by-Step Blueprint for {keyword} to {benefit}',
  '{number} {keyword} Examples That Actually Deliver Results',
  '{keyword} vs. Traditional Workflows: Which One Fits {audience}?',
  'What Nobody Tells You About {keyword} in {year}',
  'From Zero to Confident: Learning {keyword} in {number} Simple Steps',
  '{number} Essential {keyword} Tools Every {audience} Should Know',
  'How {audience} Can Use {keyword} to {benefit}',
  'Is {keyword} Worth It in {year}? An Honest Breakdown',
  'The Beginner-Friendly Guide to {keyword} That Skips the Fluff',
  '{number} Quick {keyword} Wins You Can Apply Today',
  'Stop Guessing: A Data-Backed Approach to {keyword}',
  'How to Fix Broken {keyword} Habits in Under {number} Minutes',
  '{keyword} Explained Simply: Core Principles for {audience}',
  '{number} Lessons Learned After Testing {keyword} for 90 Days',
  'Before You Start {keyword}, Read These {number} Rules',
  'How to Build a Repeatable {keyword} System That Scales',
  'The {year} {keyword} Playbook for Busy {audience}',
  '{number} Myths About {keyword} That Hold {audience} Back',
  'Why Simple {keyword} Workflows Beat Complex Setups Every Time',
  'Comparing the Best {keyword} Strategies for {audience}',
  'A Practical {keyword} Template You Can Copy Right Now',
  'How to Audit Your {keyword} Strategy in {number} Easy Checks',
  '{keyword} for {audience}: What Changed in {year}',
  '{number} Smart Shortcuts to {keyword} Faster',
  'The Real Cost of Ignoring {keyword} (And How to {benefit})',
  'Mastering {keyword}: {number} Habits of Top {audience}',
  'How to Turn {keyword} Into a Weekly Habit',
  '{number} Underrated {keyword} Ideas Worth Trying in {year}',
  'Case Study: Using {keyword} to {benefit}',
];

export default function BlogTitleGenerator() {
  const [keyword, setKeyword] = useState('Client-Side SEO');
  const [audience, setAudience] = useState('Indie Makers');
  const [benefit, setBenefit] = useState('Boost Organic Traffic');
  const [seed, setSeed] = useState(1);

  const trimmed = keyword.trim();
  const error =
    !trimmed
      ? 'Enter a topic or keyword to generate blog titles.'
      : trimmed.length > 90
        ? 'Keep your core topic under 90 characters for readable headlines.'
        : null;

  const titles = useMemo(() => {
    if (error) return [];
    return generateFromPatterns({
      patterns: BLOG_TITLE_PATTERNS,
      slots: {
        keyword: trimmed,
        audience: audience.trim() || 'Creators',
        benefit: benefit.trim() || 'Save Hours Every Week',
      },
      seed,
      limit: 12,
    });
  }, [trimmed, audience, benefit, seed, error]);

  const allText = titles.join('\n');

  return (
    <div className="tool-stack">
      <div className="tool-two-col">
        <TextInput
          id="blog-keyword"
          label="Core Topic or Keyword *"
          value={keyword}
          onChange={setKeyword}
          placeholder="e.g., Email Marketing, React Hooks"
        />
        <TextInput
          id="blog-audience"
          label="Target Audience (optional)"
          value={audience}
          onChange={setAudience}
          placeholder="e.g., Freelancers, Small Teams"
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <TextInput
            id="blog-benefit"
            label="Desired Outcome / Benefit (optional)"
            value={benefit}
            onChange={setBenefit}
            placeholder="e.g., Save 5 Hours a Week"
          />
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setSeed((s) => s + 1)}>
          <RefreshCw size={16} aria-hidden="true" />
          Regenerate Ideas
        </button>
      </div>

      <ErrorMessage message={error} />

      {titles.length > 0 && (
        <div className="tool-stack" style={{ gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
              {titles.length} Template-Based Headline Ideas
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <CopyButton text={allText} label="Copy All" />
              <DownloadButton text={allText} filename="blog-titles.txt" label="Download .txt" />
            </div>
          </div>

          {titles.map((title, idx) => (
            <div
              key={idx}
              className="result-box"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.98rem' }}>{title}</div>
                <div style={{ fontSize: '0.78rem', color: title.length <= 62 ? 'var(--color-success)' : 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {title.length} characters {title.length <= 62 ? '• Fits SEO meta title' : ''}
                </div>
              </div>
              <CopyButton text={title} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

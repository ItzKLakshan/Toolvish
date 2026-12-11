import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CopyButton, DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';
import { generateFromPatterns } from '../../utils/templates';

const CAPTION_PATTERNS = {
  instagram: [
    'Stop scrolling if you care about {keyword}.\n\nHere are {number} small shifts that helped me {benefit}.\n\n{cta}',
    'Real talk about {keyword}: consistency beats perfection every single week.\n\nSave this post for your next session. {cta}',
    'Behind the scenes of my {keyword} workflow—no gatekeeping.\n\nWhich step do you struggle with most? {cta}',
    'I used to overthink {keyword} until I simplified it down to 3 habits. {cta}',
    'Bookmark this {keyword} reminder before your next project.\n\n{cta}',
    'What I wish someone told me sooner about {keyword} to {benefit}.\n\n{cta}',
    'Day in the life working on {keyword}. Slow progress still counts. {cta}',
    'Here is your sign to try a cleaner approach to {keyword} today. {cta}',
    '3 lessons from testing {keyword} all month long:\n1. Start small\n2. Track what works\n3. Stay patient\n\n{cta}',
    'Most creators complicate {keyword}—keep the fundamentals sharp and watch what happens. {cta}',
  ],
  tiktok: [
    'POV: You finally fixed your {keyword} routine in {number} minutes. {cta}',
    'Nobody talks about this {keyword} trick—try it before your next upload! {cta}',
    'Stop making this rookie {keyword} mistake if you want to {benefit}. {cta}',
    'Watch till the end for the easiest {keyword} shortcut. {cta}',
    'Rating my old {keyword} setup vs. the new streamlined version. {cta}',
    'Wait—did you know {keyword} could be this simple? {cta}',
    'Quick 15-second {keyword} breakdown you can copy right now. {cta}',
    'Replying to everyone asking how I approach {keyword} to {benefit}. {cta}',
  ],
  linkedin: [
    'Over the past {number} months, one lesson stood out in {keyword}:\n\nClarity outperforms complexity every time.\n\nInstead of chasing every new trend, focus on fundamentals that help you {benefit}.\n\nWhat is one rule you swear by for {keyword}? {cta}',
    'A practical takeaway on {keyword} for busy teams:\n\n• Document the repeatable steps\n• Cut unnecessary friction\n• Measure what actually moves the needle\n\n{cta}',
    'Unpopular opinion on {keyword}: simpler workflows age better than flashy tools.\n\nHow is your team approaching {keyword} this year? {cta}',
    'Here is a 3-step checklist we used to {benefit} with {keyword}.\n\nFeel free to adapt it for your own workflow. {cta}',
    'Mistake I made early on with {keyword}: trying to optimize everything at once.\n\nPick one bottleneck, fix it cleanly, then move to the next. {cta}',
    'Small improvements in {keyword} compound quickly over a quarter.\n\n{cta}',
  ],
  x: [
    'The fastest way to {benefit} with {keyword}: simplify the first step and stay consistent. {cta}',
    '{number} lessons from working on {keyword} every week:\n- Keep it simple\n- Ship early\n- Measure results\n\n{cta}',
    'Most {keyword} problems are clarity problems, not tool problems. {cta}',
    'Quick tip for anyone working on {keyword}: cut the fluff and focus on what helps you {benefit}. {cta}',
    'Hot take: a clean 20-minute {keyword} checklist beats a 2-hour brainstorm. {cta}',
    'If you’re starting {keyword} today, start smaller than you think you should. {cta}',
  ],
};

export default function CaptionGenerator() {
  const [topic, setTopic] = useState('desk productivity');
  const [benefit, setBenefit] = useState('stay focused longer');
  const [cta, setCta] = useState('Drop your thoughts below!');
  const [platform, setPlatform] = useState('instagram');
  const [seed, setSeed] = useState(1);

  const trimmed = topic.trim();
  const error = !trimmed ? 'Enter a post topic or keyword.' : null;

  const captions = useMemo(() => {
    if (error) return [];
    const pool = CAPTION_PATTERNS[platform] || CAPTION_PATTERNS.instagram;
    return generateFromPatterns({
      patterns: pool,
      slots: {
        keyword: trimmed,
        benefit: benefit.trim() || 'get better results',
        cta: cta.trim(),
      },
      seed,
      limit: pool.length,
      numbersPool: [3, 5, 7, 10],
    });
  }, [trimmed, benefit, cta, platform, seed, error]);

  const allText = captions.join('\n\n---\n\n');

  return (
    <div className="tool-stack">
      <div className="field">
        <span className="field-label">Platform</span>
        <div className="pill-tabs">
          {[
            { id: 'instagram', label: 'Instagram' },
            { id: 'tiktok', label: 'TikTok' },
            { id: 'linkedin', label: 'LinkedIn' },
            { id: 'x', label: 'X (Twitter)' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              className={`pill-tab ${platform === p.id ? 'active' : ''}`}
              onClick={() => setPlatform(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-two-col">
        <TextInput id="cap-topic" label="Post Topic *" value={topic} onChange={setTopic} />
        <TextInput id="cap-benefit" label="Outcome / Benefit" value={benefit} onChange={setBenefit} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <TextInput id="cap-cta" label="Call to Action (optional)" value={cta} onChange={setCta} />
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setSeed((s) => s + 1)}>
          <RefreshCw size={16} aria-hidden="true" />
          Regenerate Captions
        </button>
      </div>

      <ErrorMessage message={error} />

      {captions.length > 0 && (
        <div className="tool-stack" style={{ gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
              {captions.length} Template-Based Captions
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <CopyButton text={allText} label="Copy All" />
              <DownloadButton text={allText} filename={`${platform}-captions.txt`} label="Download .txt" />
            </div>
          </div>

          {captions.map((cap, idx) => (
            <div
              key={idx}
              className="result-box"
              style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.85rem' }}
            >
              <div style={{ flex: 1 }}>
                <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.55 }}>{cap}</p>
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: platform === 'x' && cap.length > 280 ? 'var(--color-danger)' : 'var(--text-muted)',
                    marginTop: '0.35rem',
                  }}
                >
                  {cap.length} characters{platform === 'x' ? ' / 280 max' : ''}
                </div>
              </div>
              <CopyButton text={cap} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

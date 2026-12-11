import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { ErrorMessage, ResultBox, TextInput } from '../../components/primitives';
import { interpolateTemplate, shuffleWithSeed } from '../../utils/templates';

const INTRO_TEMPLATES = [
  'In this video, we break down {keyword} step by step so {audience} can {benefit} without guesswork.',
  'Want to improve your {keyword} workflow? Today you will learn practical ways to {benefit} starting right away.',
  'Here is everything you need to know about {keyword}—from core fundamentals to actionable tips to {benefit}.',
  'Struggling with {keyword}? Follow this complete walkthrough designed for {audience} who want to {benefit}.',
];

const BODY_TEMPLATES = [
  'What you will learn:\n• The core setup behind {keyword}\n• Common pitfalls to avoid\n• How to {benefit} consistently',
  'Key takeaways in this episode:\n1. Why {keyword} matters most right now\n2. Practical examples you can apply today\n3. Next steps to {benefit}',
];

export default function DescriptionGenerator() {
  const [keyword, setKeyword] = useState('YouTube Audio Mixing');
  const [audience, setAudience] = useState('solo video creators');
  const [benefit, setBenefit] = useState('get crisp, broadcast-ready voice audio');
  const [cta, setCta] = useState('Subscribe for weekly creator workflow guides!');
  const [includeChapters, setIncludeChapters] = useState(true);
  const [seed, setSeed] = useState(1);

  const trimmed = keyword.trim();
  const error = !trimmed
    ? 'Please enter your video topic.'
    : trimmed.length > 100
      ? 'Keep the video topic under 100 characters.'
      : null;

  const output = useMemo(() => {
    if (error) return '';
    const slots = {
      keyword: trimmed,
      audience: audience.trim() || 'creators',
      benefit: benefit.trim() || 'get better results faster',
    };
    const intro = interpolateTemplate(shuffleWithSeed(INTRO_TEMPLATES, seed)[0], slots);
    const body = interpolateTemplate(shuffleWithSeed(BODY_TEMPLATES, seed + 5)[0], slots);
    const cleanTag = trimmed.replace(/[^a-zA-Z0-9]/g, '');

    const sections = [intro, '', body];
    if (includeChapters) {
      sections.push(
        '',
        '⏱️ Timestamps:',
        '00:00 Hook & overview',
        `00:45 Getting started with ${trimmed}`,
        '03:15 Step-by-step walkthrough',
        '06:30 Common mistakes & pro tips',
        '08:45 Wrap-up & next steps'
      );
    }
    if (cta.trim()) {
      sections.push('', `👉 ${cta.trim()}`);
    }
    sections.push('', `#${cleanTag || 'CreatorTips'} #YouTubeTips #Tutorial`);
    return sections.join('\n');
  }, [trimmed, audience, benefit, cta, includeChapters, seed, error]);

  return (
    <div className="tool-stack">
      <div className="tool-two-col">
        <TextInput
          id="yt-desc-topic"
          label="Video Topic *"
          value={keyword}
          onChange={setKeyword}
        />
        <TextInput
          id="yt-desc-audience"
          label="Target Audience"
          value={audience}
          onChange={setAudience}
        />
      </div>

      <div className="tool-two-col">
        <TextInput
          id="yt-desc-benefit"
          label="Main Payoff / Benefit"
          value={benefit}
          onChange={setBenefit}
        />
        <TextInput
          id="yt-desc-cta"
          label="Call to Action / Link Note"
          value={cta}
          onChange={setCta}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input
            type="checkbox"
            checked={includeChapters}
            onChange={(e) => setIncludeChapters(e.target.checked)}
          />
          Include chapter timestamp placeholders (00:00)
        </label>

        <button type="button" className="btn btn-primary" onClick={() => setSeed((s) => s + 1)}>
          <RefreshCw size={16} aria-hidden="true" />
          Shuffle Template Intro
        </button>
      </div>

      <ErrorMessage message={error} />
      {output && (
        <ResultBox
          title={`Formatted Description (${output.length} / 5,000 chars)`}
          value={output}
          filename="youtube-description.txt"
        />
      )}
    </div>
  );
}

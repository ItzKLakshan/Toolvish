import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CopyButton, DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';
import { generateFromPatterns } from '../../utils/templates';

const HOOK_PATTERNS = [
  'If you’re struggling with {mistake}, stop doing what everyone else tells you about {keyword}.',
  'Most people spend hours on {keyword} and still miss the one step that gets {result}.',
  'In the next {number} minutes, I’m going to show you the exact {keyword} system I use to get {result}.',
  'What if everything you’ve been told about {keyword} is actually slowing down {result}?',
  'Here is the uncomfortable truth: {mistake} is the real reason your {keyword} isn’t working.',
  'I tested {number} different approaches to {keyword} so you don’t have to waste weeks guessing.',
  'Watch closely—because changing just one detail in {keyword} helped me achieve {result}.',
  'Before you spend another dollar on {keyword}, let me show you what actually moves the needle.',
  'This looks simple, right? Yet almost every beginner makes {mistake} on their very first {keyword} attempt.',
  'By the end of this video, you’ll have a repeatable {keyword} checklist to unlock {result}.',
  'No long intro—here are the {number} rules of {keyword} that consistently deliver {result}.',
  'Six months ago, I kept running into {mistake}. Today, my {keyword} workflow delivers {result} automatically.',
  'Stop scrolling tutorials that overcomplicate {keyword}. Here is the clean, fast version.',
  'There is a hidden bottleneck inside almost every {keyword} setup—let’s fix it in 60 seconds.',
  'You don’t need expensive gear to master {keyword}; you just need to eliminate {mistake}.',
  'Let’s settle the debate around {keyword} once and for all with a real side-by-side test.',
  'Most {keyword} guides skip step two—and that’s the exact step responsible for {result}.',
  'If I had to restart {keyword} from scratch today, here are the only {number} things I would focus on.',
  'Don’t click away if you’ve dealt with {mistake}—this quick adjustment changes everything.',
  'Here is a 10-second sanity check to tell whether your {keyword} is set up for {result}.',
  'Every pro I’ve studied treats {keyword} differently from beginners. Here is the difference.',
  'Imagine cutting your {keyword} effort in half while still getting {result}. Let’s break down how.',
  'This one {keyword} habit took me way too long to learn, and it fixes {mistake} immediately.',
  'Everyone talks about {keyword}, but nobody shows the boring middle step that creates {result}.',
  'Wait—before you publish your next {keyword} project, check whether you’re making {mistake}.',
  'Let’s turn {keyword} from frustrating guesswork into a predictable 3-part routine.',
  'Quick question: how much time did {mistake} cost you last week? Here is the fix.',
  'Three weeks ago I threw out my old {keyword} process. The result? {result}.',
  'You’re about to see why doing less with {keyword} often beats doing more.',
  'Stick around for the final tip—it’s the easiest shortcut to {result} in {keyword}.',
];

export default function HookGenerator() {
  const [keyword, setKeyword] = useState('thumbnail design');
  const [mistake, setMistake] = useState('cluttered text');
  const [result, setResult] = useState('higher click-through rates');
  const [seed, setSeed] = useState(1);

  const trimmed = keyword.trim();
  const error = !trimmed ? 'Enter your video topic to generate opening hooks.' : null;

  const hooks = useMemo(() => {
    if (error) return [];
    return generateFromPatterns({
      patterns: HOOK_PATTERNS,
      slots: {
        keyword: trimmed,
        mistake: mistake.trim() || 'this common mistake',
        result: result.trim() || 'better results',
      },
      seed,
      limit: 10,
      numbersPool: [3, 5, 7, 10],
    });
  }, [trimmed, mistake, result, seed, error]);

  const allText = hooks.join('\n\n');

  return (
    <div className="tool-stack">
      <div className="tool-two-col">
        <TextInput
          id="yt-hook-topic"
          label="Video Topic *"
          value={keyword}
          onChange={setKeyword}
        />
        <TextInput
          id="yt-hook-mistake"
          label="Common Mistake / Pain Point"
          value={mistake}
          onChange={setMistake}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
        <div style={{ flex: 1, minWidth: '240px' }}>
          <TextInput
            id="yt-hook-result"
            label="Promised Payoff / Result"
            value={result}
            onChange={setResult}
          />
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setSeed((s) => s + 1)}>
          <RefreshCw size={16} aria-hidden="true" />
          Regenerate Hooks
        </button>
      </div>

      <ErrorMessage message={error} />

      {hooks.length > 0 && (
        <div className="tool-stack" style={{ gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
              Spoken 5–15s Opening Hooks
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <CopyButton text={allText} label="Copy All" />
              <DownloadButton text={allText} filename="youtube-hooks.txt" label="Download .txt" />
            </div>
          </div>

          {hooks.map((hook, idx) => (
            <div
              key={idx}
              className="result-box"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}
            >
              <p style={{ lineHeight: 1.55 }}>{hook}</p>
              <CopyButton text={hook} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

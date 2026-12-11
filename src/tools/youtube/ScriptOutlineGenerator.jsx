import { useMemo, useState } from 'react';
import { ErrorMessage, ResultBox, TextInput } from '../../components/primitives';

function formatMMSS(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.round(totalSeconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function ScriptOutlineGenerator() {
  const [title, setTitle] = useState('How to Build a Clean Home Desk Studio');
  const [durationMins, setDurationMins] = useState(8);
  const [pointsCount, setPointsCount] = useState(4);
  const [format, setFormat] = useState('tutorial');
  const [cta, setCta] = useState('Download the checklist linked below');

  const trimmed = title.trim();
  const error = !trimmed ? 'Enter a video topic or working title.' : null;

  const outline = useMemo(() => {
    if (error) return '';
    const totalSec = durationMins * 60;
    const hookSec = Math.min(25, Math.round(totalSec * 0.05));
    const introSec = Math.min(45, Math.round(totalSec * 0.08));
    const outroSec = Math.min(45, Math.round(totalSec * 0.08));
    const bodySec = Math.max(60, totalSec - hookSec - introSec - outroSec);
    const perPoint = Math.round(bodySec / pointsCount);

    let cursor = 0;
    const lines = [
      `VIDEO TITLE: ${trimmed}`,
      `FORMAT: ${format.toUpperCase()} • TARGET RUNTIME: ~${durationMins} min`,
      '==================================================',
      '',
      `[${formatMMSS(cursor)} - ${formatMMSS(hookSec)}] 1. OPENING HOOK`,
      '• Visual: Tight shot / show finished result immediately',
      `• Line: Address the viewer's core problem with ${trimmed}`,
      '',
    ];
    cursor += hookSec;

    lines.push(
      `[${formatMMSS(cursor)} - ${formatMMSS(cursor + introSec)}] 2. CONTEXT & PROMISE`,
      '• Briefly explain who this is for and what they will walk away with',
      '• Pattern interrupt: Quick B-roll or on-screen roadmap',
      ''
    );
    cursor += introSec;

    for (let i = 1; i <= pointsCount; i++) {
      const end = cursor + perPoint;
      lines.push(
        `[${formatMMSS(cursor)} - ${formatMMSS(end)}] ${i + 2}. CORE BEAT #${i}`,
        `• Key idea / step ${i}: [Fill in concrete example]`,
        '• Proof / Demo: Show screen recording or hands-on demo',
        '• Bridge line: Why this sets up the next step',
        ''
      );
      cursor = end;
    }

    lines.push(
      `[${formatMMSS(cursor)} - ${formatMMSS(totalSec)}] ${pointsCount + 3}. RECAP & CALL TO ACTION`,
      '• Summarize the single biggest takeaway in 1–2 sentences',
      `• Next video / CTA: ${cta.trim() || 'Suggest the next logical video to watch'}`
    );

    return lines.join('\n');
  }, [trimmed, durationMins, pointsCount, format, cta, error]);

  return (
    <div className="tool-stack">
      <TextInput
        id="yt-outline-title"
        label="Working Video Title or Topic *"
        value={title}
        onChange={setTitle}
      />

      <div className="tool-two-col">
        <div className="field">
          <label htmlFor="yt-outline-format" className="field-label">
            Video Format
          </label>
          <select
            id="yt-outline-format"
            className="select"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          >
            <option value="tutorial">Step-by-Step Tutorial</option>
            <option value="listicle">Listicle / Tips Breakdown</option>
            <option value="review">Product Review / Comparison</option>
            <option value="case-study">Case Study / Story</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="yt-outline-duration" className="field-label">
            Target Video Length
          </label>
          <select
            id="yt-outline-duration"
            className="select"
            value={durationMins}
            onChange={(e) => setDurationMins(Number(e.target.value))}
          >
            <option value={3}>3 minutes (Short / Quick Guide)</option>
            <option value={8}>8 minutes (Standard Tutorial)</option>
            <option value={12}>12 minutes (Deep Dive)</option>
            <option value={20}>20 minutes (Masterclass)</option>
          </select>
        </div>
      </div>

      <div className="tool-two-col">
        <div className="field">
          <label htmlFor="yt-outline-points" className="field-label">
            Main Talking Points: {pointsCount}
          </label>
          <input
            id="yt-outline-points"
            type="range"
            min={2}
            max={7}
            value={pointsCount}
            onChange={(e) => setPointsCount(Number(e.target.value))}
          />
        </div>

        <TextInput
          id="yt-outline-cta"
          label="Outro Call to Action"
          value={cta}
          onChange={setCta}
        />
      </div>

      <ErrorMessage message={error} />
      {outline && <ResultBox title="Timed Script Outline" value={outline} filename="youtube-script-outline.txt" />}
    </div>
  );
}

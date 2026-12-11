import { useMemo, useState } from 'react';
import { ResultBox, TextInput } from '../../components/primitives';
import { countTextStats, summarizeTextExtractive } from '../../utils/text';

const SAMPLE_ARTICLE = `Client-side web applications have evolved rapidly thanks to WebAssembly and modern browser APIs. Instead of uploading private videos or large images to external servers, users can now compress photos, inspect audio waveforms, and extract MP3 tracks right inside their own device memory. This shift eliminates server queue delays and significantly improves user privacy because files never cross the network. At the same time, transparent tool design remains important for creators and writers. Rule-based extractive summarizers score existing sentences by keyword density and document position rather than inventing new text. By keeping algorithms deterministic and fast, static web utilities can stay free, reliable, and offline-friendly for everyday work.`;

export default function TextSummarizer() {
  const [input, setInput] = useState(SAMPLE_ARTICLE);
  const [sentenceCount, setSentenceCount] = useState(3);

  const result = useMemo(
    () => summarizeTextExtractive(input, { sentenceCount }),
    [input, sentenceCount]
  );

  const inStats = useMemo(() => countTextStats(input), [input]);
  const outStats = useMemo(() => countTextStats(result.summary), [result.summary]);
  const reduction =
    inStats.words > 0
      ? Math.max(0, Math.round(((inStats.words - outStats.words) / inStats.words) * 100))
      : 0;

  return (
    <div className="tool-stack">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">
            {result.selectedSentences.length} / {result.totalSentences}
          </div>
          <div className="stat-label">Sentences Extracted</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{inStats.words} → {outStats.words}</div>
          <div className="stat-label">Words</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{reduction}%</div>
          <div className="stat-label">Length Reduction</div>
        </div>
      </div>

      <div className="field" style={{ maxWidth: '340px' }}>
        <label htmlFor="summary-sentences" className="field-label">
          <span>Target Summary Sentences: {sentenceCount}</span>
        </label>
        <input
          id="summary-sentences"
          type="range"
          min={1}
          max={8}
          value={sentenceCount}
          onChange={(e) => setSentenceCount(Number(e.target.value))}
        />
      </div>

      <div className="tool-two-col">
        <TextInput
          id="summarizer-input"
          label="Source Text"
          multiline
          rows={9}
          value={input}
          onChange={setInput}
          placeholder="Paste an article, transcript, or notes (4+ sentences recommended)..."
        />
        <ResultBox
          title="Extractive Summary (Key Sentences)"
          value={result.summary}
          filename="extractive-summary.txt"
        />
      </div>
    </div>
  );
}

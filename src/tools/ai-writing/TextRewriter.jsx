import { useMemo, useState } from 'react';
import { ResultBox, TextInput } from '../../components/primitives';
import { countTextStats, rewriteTextRuleBased } from '../../utils/text';

const MODES = [
  { id: 'concise', label: 'Concise (Cut Filler)' },
  { id: 'formal', label: 'Formal (Expand Contractions)' },
  { id: 'casual', label: 'Casual (Conversational)' },
  { id: 'simplify', label: 'Simplify (Plain English)' },
];

export default function TextRewriter() {
  const [input, setInput] = useState(
    'In order to launch quickly, we are actually able to utilize a large number of browser tools. Due to the fact that files stay local, users do not have to wait.'
  );
  const [mode, setMode] = useState('concise');

  const result = useMemo(() => rewriteTextRuleBased(input, mode), [input, mode]);
  const inStats = useMemo(() => countTextStats(input), [input]);
  const outStats = useMemo(() => countTextStats(result.output), [result.output]);

  return (
    <div className="tool-stack">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{result.changesCount}</div>
          <div className="stat-label">Rule Substitutions Applied</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{inStats.words} → {outStats.words}</div>
          <div className="stat-label">Word Count</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{inStats.characters} → {outStats.characters}</div>
          <div className="stat-label">Character Count</div>
        </div>
      </div>

      <div className="field">
        <span className="field-label">Rule-Based Rewrite Mode</span>
        <div className="pill-tabs">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`pill-tab ${mode === m.id ? 'active' : ''}`}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-two-col">
        <TextInput
          id="rewriter-input"
          label="Original Draft"
          multiline
          rows={8}
          value={input}
          onChange={setInput}
          placeholder="Paste text to rewrite using deterministic rules..."
        />
        <ResultBox
          title="Rule-Based Rewritten Output"
          value={result.output}
          filename="rewritten-text.txt"
        />
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { ResultBox } from '../../components/primitives';
import { generateLoremIpsum } from '../../utils/text';

export default function LoremIpsumGenerator() {
  const [unit, setUnit] = useState('paragraphs');
  const [count, setCount] = useState(3);
  const [startWithClassic, setStartWithClassic] = useState(true);
  const [wrapHtml, setWrapHtml] = useState(false);
  const [seed, setSeed] = useState(42);

  const output = useMemo(
    () => generateLoremIpsum({ unit, count, startWithClassic, wrapHtml, seed }),
    [unit, count, startWithClassic, wrapHtml, seed]
  );

  return (
    <div className="tool-stack">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
        <div className="field" style={{ minWidth: '170px' }}>
          <label htmlFor="lorem-unit" className="field-label">
            Unit
          </label>
          <select
            id="lorem-unit"
            className="select"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </div>

        <div className="field" style={{ width: '130px' }}>
          <label htmlFor="lorem-count" className="field-label">
            Count (1–50)
          </label>
          <input
            id="lorem-count"
            type="number"
            min={1}
            max={50}
            className="input"
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
          />
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setSeed((s) => s + 17)}
        >
          <RefreshCw size={16} aria-hidden="true" />
          Regenerate
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input
            type="checkbox"
            checked={startWithClassic}
            onChange={(e) => setStartWithClassic(e.target.checked)}
          />
          Start with "Lorem ipsum dolor sit amet..."
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input
            type="checkbox"
            checked={wrapHtml}
            onChange={(e) => setWrapHtml(e.target.checked)}
          />
          Wrap in HTML &lt;p&gt; tags
        </label>
      </div>

      <ResultBox title="Generated Placeholder Text" value={output} filename="lorem-ipsum.txt" />
    </div>
  );
}

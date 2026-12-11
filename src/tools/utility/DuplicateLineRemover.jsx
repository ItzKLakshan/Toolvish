import { useMemo, useState } from 'react';
import { ResultBox, TextInput } from '../../components/primitives';
import { removeDuplicateLines } from '../../utils/text';

const SAMPLE_LINES = `youtube seo
video to mp3
YouTube SEO
image compressor
video to mp3

json formatter
image compressor`;

export default function DuplicateLineRemover() {
  const [input, setInput] = useState(SAMPLE_LINES);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [sortOrder, setSortOrder] = useState('none');

  const result = useMemo(
    () =>
      removeDuplicateLines(input, {
        caseSensitive,
        trimLines,
        removeEmpty,
        sortOrder,
      }),
    [input, caseSensitive, trimLines, removeEmpty, sortOrder]
  );

  return (
    <div className="tool-stack">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{result.originalCount}</div>
          <div className="stat-label">Original Lines</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{result.uniqueCount}</div>
          <div className="stat-label">Unique Kept</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{result.removedCount}</div>
          <div className="stat-label">Removed</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input type="checkbox" checked={caseSensitive} onChange={(e) => setCaseSensitive(e.target.checked)} />
          Case sensitive
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input type="checkbox" checked={trimLines} onChange={(e) => setTrimLines(e.target.checked)} />
          Trim whitespace
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.9rem' }}>
          <input type="checkbox" checked={removeEmpty} onChange={(e) => setRemoveEmpty(e.target.checked)} />
          Remove empty lines
        </label>

        <select
          className="select"
          aria-label="Sort order"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{ width: 'auto', minWidth: '185px' }}
        >
          <option value="none">Keep original order</option>
          <option value="asc">Sort A → Z</option>
          <option value="desc">Sort Z → A</option>
        </select>
      </div>

      <div className="tool-two-col">
        <TextInput
          id="dup-input"
          label="Input lines"
          multiline
          rows={9}
          value={input}
          onChange={setInput}
          placeholder="Paste one item per line..."
        />
        <ResultBox title="Deduplicated Output" value={result.output} filename="unique-lines.txt" />
      </div>
    </div>
  );
}

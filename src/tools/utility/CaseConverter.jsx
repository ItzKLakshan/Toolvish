import { useMemo, useState } from 'react';
import { ResultBox, TextInput } from '../../components/primitives';
import { convertCase } from '../../utils/text';

const MODES = [
  { id: 'title', label: 'Title Case' },
  { id: 'sentence', label: 'Sentence case' },
  { id: 'upper', label: 'UPPERCASE' },
  { id: 'lower', label: 'lowercase' },
  { id: 'camel', label: 'camelCase' },
  { id: 'pascal', label: 'PascalCase' },
  { id: 'snake', label: 'snake_case' },
  { id: 'kebab', label: 'kebab-case' },
  { id: 'constant', label: 'CONSTANT_CASE' },
  { id: 'alternating', label: 'aLtErNaTiNg' },
];

export default function CaseConverter() {
  const [input, setInput] = useState('create convert optimize grow with toolvish');
  const [mode, setMode] = useState('title');

  const output = useMemo(() => convertCase(input, mode), [input, mode]);

  return (
    <div className="tool-stack">
      <div className="field">
        <span className="field-label">Select case format</span>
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

      <TextInput
        id="case-input"
        label="Input text"
        multiline
        rows={5}
        value={input}
        onChange={setInput}
        placeholder="Enter text or variable names..."
      />

      <ResultBox title={`Converted (${MODES.find((m) => m.id === mode)?.label})`} value={output} filename="converted-case.txt" />
    </div>
  );
}

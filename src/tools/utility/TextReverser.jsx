import { useMemo, useState } from 'react';
import { ResultBox, TextInput } from '../../components/primitives';
import { reverseText } from '../../utils/text';

export default function TextReverser() {
  const [input, setInput] = useState('Toolvish makes browser utilities fast');
  const [mode, setMode] = useState('chars');

  const output = useMemo(() => reverseText(input, mode), [input, mode]);

  const isPalindrome = useMemo(() => {
    const clean = input.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (clean.length < 2) return false;
    return clean === [...clean].reverse().join('');
  }, [input]);

  return (
    <div className="tool-stack">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
        <div className="pill-tabs">
          <button
            type="button"
            className={`pill-tab ${mode === 'chars' ? 'active' : ''}`}
            onClick={() => setMode('chars')}
          >
            Reverse Characters
          </button>
          <button
            type="button"
            className={`pill-tab ${mode === 'words' ? 'active' : ''}`}
            onClick={() => setMode('words')}
          >
            Reverse Word Order
          </button>
          <button
            type="button"
            className={`pill-tab ${mode === 'lines' ? 'active' : ''}`}
            onClick={() => setMode('lines')}
          >
            Reverse Line Order
          </button>
        </div>

        {isPalindrome && <span className="badge badge-cyan">Palindrome detected!</span>}
      </div>

      <TextInput
        id="reverse-input"
        label="Input text"
        multiline
        rows={5}
        value={input}
        onChange={setInput}
        placeholder="Type text or paste lines to reverse..."
      />

      <ResultBox title="Reversed Output" value={output} filename="reversed-text.txt" />
    </div>
  );
}

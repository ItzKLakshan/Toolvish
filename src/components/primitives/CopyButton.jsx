import { Check, Copy } from 'lucide-react';
import { useCopy } from '../../hooks/useCopy';

export default function CopyButton({ text, label = 'Copy', copiedLabel = 'Copied!', className = 'btn btn-secondary btn-sm', disabled = false }) {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      className={className}
      disabled={disabled || !text}
      onClick={() => copy(text)}
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

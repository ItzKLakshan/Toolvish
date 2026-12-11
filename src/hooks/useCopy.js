import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopy(resetDelayMs = 1800) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text) => {
      if (text == null || text === '') return false;
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(String(text));
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = String(text);
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), resetDelayMs);
        return true;
      } catch {
        setCopied(false);
        return false;
      }
    },
    [resetDelayMs]
  );

  return { copied, copy };
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'in', 'is', 'it', 'its', 'of', 'on', 'or', 'that', 'the', 'to', 'was', 'were',
  'will', 'with', 'this', 'but', 'they', 'have', 'had', 'what', 'when', 'where',
  'who', 'which', 'why', 'how', 'your', 'you', 'we', 'our', 'can', 'not', 'all',
]);

export function countTextStats(text) {
  const raw = String(text ?? '');
  const trimmed = raw.trim();
  const characters = raw.length;
  const charactersNoSpaces = raw.replace(/\s/g, '').length;
  const bytes = new TextEncoder().encode(raw).length;
  const lines = raw === '' ? 0 : raw.split(/\r?\n/).length;
  const wordsList = trimmed === '' ? [] : trimmed.split(/\s+/);
  const words = wordsList.length;
  const sentences =
    trimmed === ''
      ? 0
      : trimmed
          .split(/[.!?]+(?:\s|$)/)
          .map((s) => s.trim())
          .filter(Boolean).length;
  const paragraphs =
    trimmed === ''
      ? 0
      : trimmed
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean).length;

  const readingTimeSeconds = words === 0 ? 0 : Math.ceil((words / 225) * 60);
  const speakingTimeSeconds = words === 0 ? 0 : Math.ceil((words / 140) * 60);

  const freq = new Map();
  for (const w of wordsList) {
    const clean = w.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '');
    if (clean.length > 2 && !STOP_WORDS.has(clean)) {
      freq.set(clean, (freq.get(clean) || 0) + 1);
    }
  }
  const topKeywords = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 6)
    .map(([word, count]) => ({ word, count }));

  return {
    words,
    characters,
    charactersNoSpaces,
    bytes,
    lines,
    sentences,
    paragraphs,
    readingTimeSeconds,
    speakingTimeSeconds,
    topKeywords,
  };
}

export function formatDurationCompact(seconds) {
  if (!seconds || seconds <= 0) return '0 sec';
  if (seconds < 60) return `${seconds} sec`;
  const mins = Math.floor(seconds / 60);
  const rem = seconds % 60;
  return rem === 0 ? `${mins} min` : `${mins} min ${rem} sec`;
}

export function convertCase(text, mode) {
  const input = String(text ?? '');
  if (!input) return '';

  const splitWords = (str) =>
    str
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

  switch (mode) {
    case 'upper':
      return input.toUpperCase();
    case 'lower':
      return input.toLowerCase();
    case 'title': {
      const minor = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);
      return input
        .toLowerCase()
        .replace(/\b([a-z0-9]+)\b/g, (word, _p1, offset) => {
          if (offset > 0 && minor.has(word)) return word;
          return word.charAt(0).toUpperCase() + word.slice(1);
        });
    }
    case 'sentence':
      return input
        .toLowerCase()
        .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase());
    case 'camel': {
      const words = splitWords(input);
      return words
        .map((w, i) =>
          i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
        .join('');
    }
    case 'pascal': {
      const words = splitWords(input);
      return words
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join('');
    }
    case 'snake':
      return splitWords(input)
        .map((w) => w.toLowerCase())
        .join('_');
    case 'kebab':
      return splitWords(input)
        .map((w) => w.toLowerCase())
        .join('-');
    case 'constant':
      return splitWords(input)
        .map((w) => w.toUpperCase())
        .join('_');
    case 'alternating':
      return [...input]
        .map((ch, idx) => (idx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
        .join('');
    default:
      return input;
  }
}

export function reverseText(text, mode = 'chars') {
  const input = String(text ?? '');
  if (!input) return '';
  switch (mode) {
    case 'words':
      return input
        .split(/\r?\n/)
        .map((line) => line.trim().split(/\s+/).reverse().join(' '))
        .join('\n');
    case 'lines':
      return input.split(/\r?\n/).reverse().join('\n');
    case 'chars':
    default:
      return [...input].reverse().join('');
  }
}

export function removeDuplicateLines(
  text,
  { caseSensitive = true, trimLines = true, removeEmpty = false, sortOrder = 'none' } = {}
) {
  const rawLines = String(text ?? '').split(/\r?\n/);
  const seen = new Set();
  const kept = [];
  let removedCount = 0;

  for (const originalLine of rawLines) {
    const processed = trimLines ? originalLine.trim() : originalLine;
    if (removeEmpty && processed === '') {
      removedCount += 1;
      continue;
    }
    const key = caseSensitive ? processed : processed.toLowerCase();
    if (seen.has(key)) {
      removedCount += 1;
    } else {
      seen.add(key);
      kept.push(processed);
    }
  }

  if (sortOrder === 'asc') {
    kept.sort((a, b) => a.localeCompare(b));
  } else if (sortOrder === 'desc') {
    kept.sort((a, b) => b.localeCompare(a));
  }

  return {
    output: kept.join('\n'),
    originalCount: rawLines.length === 1 && rawLines[0] === '' ? 0 : rawLines.length,
    uniqueCount: kept.length,
    removedCount,
  };
}

const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'viverra', 'maecenas',
  'accumsan', 'lacus', 'vel', 'facilisis', 'volutpat', 'diam', 'mauris', 'vitae',
  'erat', 'pellentesque', 'habitant', 'morbi', 'tristique', 'senectus', 'netus',
];

const CLASSIC_OPENING =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

function seededNumber(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateLoremIpsum({
  unit = 'paragraphs',
  count = 3,
  startWithClassic = true,
  wrapHtml = false,
  seed = 42,
} = {}) {
  const safeCount = Math.max(1, Math.min(50, Number(count) || 1));
  const rand = seededNumber(seed);

  const makeSentence = (wordTarget = 12) => {
    const words = [];
    for (let i = 0; i < wordTarget; i++) {
      words.push(LOREM_WORDS[Math.floor(rand() * LOREM_WORDS.length)]);
    }
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    return `${words.join(' ')}.`;
  };

  if (unit === 'words') {
    const words = [];
    const base = ['lorem', 'ipsum', 'dolor', 'sit', 'amet'];
    for (let i = 0; i < safeCount; i++) {
      if (startWithClassic && i < base.length) {
        words.push(base[i]);
      } else {
        words.push(LOREM_WORDS[Math.floor(rand() * LOREM_WORDS.length)]);
      }
    }
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    const out = words.join(' ');
    return wrapHtml ? `<p>${out}</p>` : out;
  }

  if (unit === 'sentences') {
    const sentences = [];
    for (let i = 0; i < safeCount; i++) {
      if (startWithClassic && i === 0) {
        sentences.push(CLASSIC_OPENING);
      } else {
        sentences.push(makeSentence(9 + Math.floor(rand() * 8)));
      }
    }
    const out = sentences.join(' ');
    return wrapHtml ? `<p>${out}</p>` : out;
  }

  const paragraphs = [];
  for (let p = 0; p < safeCount; p++) {
    const sentenceCount = 4 + Math.floor(rand() * 3);
    const sentences = [];
    for (let s = 0; s < sentenceCount; s++) {
      if (startWithClassic && p === 0 && s === 0) {
        sentences.push(CLASSIC_OPENING);
      } else {
        sentences.push(makeSentence(9 + Math.floor(rand() * 9)));
      }
    }
    const para = sentences.join(' ');
    paragraphs.push(wrapHtml ? `<p>${para}</p>` : para);
  }
  return paragraphs.join('\n\n');
}

function sortJsonKeys(value) {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeys);
  }
  if (value !== null && typeof value === 'object') {
    return Object.keys(value)
      .sort((a, b) => a.localeCompare(b))
      .reduce((acc, k) => {
        acc[k] = sortJsonKeys(value[k]);
        return acc;
      }, {});
  }
  return value;
}

export function formatJsonString(text, { indent = 2, minify = false, sortKeys = false } = {}) {
  const input = String(text ?? '').trim();
  if (!input) {
    return { ok: false, error: 'Please paste some JSON to validate or format.', output: '' };
  }
  try {
    let parsed = JSON.parse(input);
    if (sortKeys) {
      parsed = sortJsonKeys(parsed);
    }
    const output = minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
    return {
      ok: true,
      output,
      error: null,
      type: Array.isArray(parsed) ? 'Array' : typeof parsed,
      keysCount:
        parsed && typeof parsed === 'object'
          ? Array.isArray(parsed)
            ? parsed.length
            : Object.keys(parsed).length
          : 0,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      output: '',
    };
  }
}

export function slugify(
  text,
  { separator = '-', lowercase = true, removeStopWords = false, maxLength = 80 } = {}
) {
  let cleaned = String(text ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '');
  if (lowercase) cleaned = cleaned.toLowerCase();

  const words = cleaned
    .replace(/[^a-zA-Z0-9\s_-]+/g, ' ')
    .trim()
    .split(/[\s_-]+/)
    .filter(Boolean);

  const filtered = removeStopWords
    ? words.filter((w) => !STOP_WORDS.has(w.toLowerCase()))
    : words;

  const finalWords = filtered.length > 0 ? filtered : words;
  let result = finalWords.join(separator);

  if (maxLength > 0 && result.length > maxLength) {
    result = result.slice(0, maxLength);
    if (result.endsWith(separator)) {
      result = result.slice(0, -separator.length);
    }
  }
  return result;
}

export function estimatePixelWidth(text, font = '20px Arial') {
  const str = String(text ?? '');
  if (!str) return 0;
  const isJsdom = typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent || '');
  if (typeof document !== 'undefined' && !isJsdom) {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.font = font;
        const measured = ctx.measureText(str).width;
        if (measured > 0) return Math.round(measured);
      }
    } catch {
      // Fallback below for test environments without canvas
    }
  }
  const sizeMatch = font.match(/(\d+)px/);
  const fontSize = sizeMatch ? Number(sizeMatch[1]) : 16;
  const avgFactor = fontSize >= 18 ? 0.56 : 0.52;
  let width = 0;
  for (const ch of str) {
    if ('ilIjtf1.,:;|! '.includes(ch)) width += fontSize * 0.28;
    else if ('mwMWGOQ@#%&'.includes(ch)) width += fontSize * 0.78;
    else if (ch >= 'A' && ch <= 'Z') width += fontSize * 0.65;
    else width += fontSize * avgFactor;
  }
  return Math.round(width);
}

/**
 * Rule-based extractive text summarizer (word-frequency + position scoring).
 * Explicitly rule-based, not an AI model.
 */
export function summarizeTextExtractive(text, { sentenceCount = 3 } = {}) {
  const raw = String(text ?? '').trim();
  if (!raw) {
    return { summary: '', selectedSentences: [], totalSentences: 0 };
  }

  const sentences = raw
    .replace(/\r?\n+/g, ' ')
    .match(/[^.!?]+[.!?]+|[^.!?]+$/g)
    ?.map((s) => s.trim())
    .filter((s) => s.length > 10) || [raw];

  if (sentences.length <= sentenceCount) {
    return {
      summary: sentences.join(' '),
      selectedSentences: sentences,
      totalSentences: sentences.length,
    };
  }

  const wordFreq = new Map();
  for (const sentence of sentences) {
    const tokens = sentence.toLowerCase().match(/[a-z0-9]{3,}/g) || [];
    for (const token of tokens) {
      if (!STOP_WORDS.has(token)) {
        wordFreq.set(token, (wordFreq.get(token) || 0) + 1);
      }
    }
  }

  const maxFreq = Math.max(1, ...wordFreq.values());
  const scored = sentences.map((sentence, index) => {
    const tokens = sentence.toLowerCase().match(/[a-z0-9]{3,}/g) || [];
    let score = 0;
    for (const token of tokens) {
      score += (wordFreq.get(token) || 0) / maxFreq;
    }
    const normalized = tokens.length > 0 ? score / Math.sqrt(tokens.length) : 0;
    const positionBonus = index === 0 ? 0.25 : index === sentences.length - 1 ? 0.1 : 0;
    return { index, sentence, score: normalized + positionBonus };
  });

  const topIndices = new Set(
    scored
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.max(1, sentenceCount))
      .map((item) => item.index)
  );

  const selectedSentences = sentences.filter((_, idx) => topIndices.has(idx));
  return {
    summary: selectedSentences.join(' '),
    selectedSentences,
    totalSentences: sentences.length,
  };
}

const REWRITE_RULES = {
  concise: [
    [/\bin order to\b/gi, 'to'],
    [/\bdue to the fact that\b/gi, 'because'],
    [/\bat this point in time\b/gi, 'now'],
    [/\bfor the purpose of\b/gi, 'for'],
    [/\bin the event that\b/gi, 'if'],
    [/\bhas the ability to\b/gi, 'can'],
    [/\bis able to\b/gi, 'can'],
    [/\ba large number of\b/gi, 'many'],
    [/\bmake a decision\b/gi, 'decide'],
    [/\btake into consideration\b/gi, 'consider'],
    [/\bvery unique\b/gi, 'unique'],
    [/\bactually\b\s*/gi, ''],
    [/\bbasically\b\s*/gi, ''],
  ],
  formal: [
    [/\bcan't\b/gi, 'cannot'],
    [/\bwon't\b/gi, 'will not'],
    [/\bdon't\b/gi, 'do not'],
    [/\bdoesn't\b/gi, 'does not'],
    [/\bisn't\b/gi, 'is not'],
    [/\baren't\b/gi, 'are not'],
    [/\bwe're\b/gi, 'we are'],
    [/\bit's\b/gi, 'it is'],
    [/\ba lot of\b/gi, 'numerous'],
    [/\bget\b/gi, 'obtain'],
    [/\bshow\b/gi, 'demonstrate'],
    [/\bhelp\b/gi, 'assist'],
    [/\bfix\b/gi, 'resolve'],
    [/\bbig\b/gi, 'significant'],
  ],
  casual: [
    [/\bcannot\b/gi, "can't"],
    [/\bdo not\b/gi, "don't"],
    [/\bdoes not\b/gi, "doesn't"],
    [/\bwill not\b/gi, "won't"],
    [/\butilize\b/gi, 'use'],
    [/\bassist\b/gi, 'help'],
    [/\bnumerous\b/gi, 'lots of'],
    [/\bfurthermore\b/gi, 'plus'],
    [/\btherefore\b/gi, 'so'],
    [/\bobtain\b/gi, 'get'],
    [/\bdemonstrate\b/gi, 'show'],
  ],
  simplify: [
    [/\butilize\b/gi, 'use'],
    [/\bfacilitate\b/gi, 'help'],
    [/\bcommence\b/gi, 'start'],
    [/\bterminate\b/gi, 'end'],
    [/\bsubsequently\b/gi, 'later'],
    [/\bapproximately\b/gi, 'about'],
    [/\bconsequently\b/gi, 'so'],
    [/\bimplement\b/gi, 'set up'],
    [/\bprioritize\b/gi, 'focus on'],
    [/\bnevertheless\b/gi, 'still'],
  ],
};

function preserveCaseReplace(match, replacement) {
  if (!replacement) return '';
  if (match === match.toUpperCase() && match.length > 1) return replacement.toUpperCase();
  if (match[0] === match[0].toUpperCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

/**
 * Deterministic rule-based text rewriter.
 * Explicitly rule-based (pattern substitutions & sentence cleanup), not an AI model.
 */
export function rewriteTextRuleBased(text, mode = 'concise') {
  const input = String(text ?? '');
  if (!input.trim()) return { output: '', changesCount: 0 };

  const rules = REWRITE_RULES[mode] || REWRITE_RULES.concise;
  let result = input;
  let changesCount = 0;

  for (const [pattern, replacement] of rules) {
    result = result.replace(pattern, (m) => {
      changesCount += 1;
      return preserveCaseReplace(m, replacement);
    });
  }

  result = result
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([,.;!?])/g, '$1')
    .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) => m.toUpperCase())
    .trim();

  return { output: result, changesCount };
}

/**
 * Seeded template engine for Template-based generators.
 * Supports slots like {keyword}, {number}, {audience}, {year}, {tone}.
 */
export function createSeededRng(seed) {
  let s = (Number(seed) || 1) % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function hashString(str) {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return Math.abs(hash) || 1;
}

export function shuffleWithSeed(items, seed) {
  const copy = [...items];
  const rand = createSeededRng(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function interpolateTemplate(pattern, slots = {}) {
  return pattern.replace(/\{([a-zA-Z0-9_]+)\}/g, (full, key) => {
    const val = slots[key];
    return val !== undefined && val !== '' ? String(val) : full;
  });
}

export function generateFromPatterns({
  patterns,
  slots,
  seed = 1,
  limit = 12,
  numbersPool = [3, 5, 7, 10, 12, 15, 21],
}) {
  const rand = createSeededRng(seed + hashString(JSON.stringify(slots)));
  const shuffled = shuffleWithSeed(patterns, seed + hashString(slots.keyword || 'toolvish'));
  const currentYear = new Date().getFullYear();

  return shuffled.slice(0, limit).map((pattern) => {
    const randomNum = numbersPool[Math.floor(rand() * numbersPool.length)];
    return interpolateTemplate(pattern, {
      year: currentYear,
      number: randomNum,
      audience: 'Beginners',
      benefit: 'Save Time & Grow Faster',
      ...slots,
    });
  });
}

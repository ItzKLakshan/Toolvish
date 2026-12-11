import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { categories } from '../../data/categories';
import { tools, toolsBySlug } from '../../data/tools';
import ToolPageLayout from '../../layouts/ToolPageLayout';
import {
  convertCase,
  countTextStats,
  estimatePixelWidth,
  formatJsonString,
  generateLoremIpsum,
  removeDuplicateLines,
  reverseText,
  rewriteTextRuleBased,
  slugify,
  summarizeTextExtractive,
} from '../text';
import {
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildFaqJsonLd,
  buildToolJsonLd,
} from '../seo';
import { generateFromPatterns } from '../templates';

afterEach(() => {
  cleanup();
});

describe('utils/text', () => {
  it('counts words, characters, sentences, and paragraphs accurately', () => {
    const stats = countTextStats('Hello world.\n\nSecond paragraph here!');
    expect(stats.words).toBe(5);
    expect(stats.sentences).toBe(2);
    expect(stats.paragraphs).toBe(2);
    expect(stats.characters).toBe(36);
    expect(stats.charactersNoSpaces).toBe(31);
  });

  it('converts cases across editorial and developer modes', () => {
    expect(convertCase('hello world of tools', 'title')).toBe('Hello World of Tools');
    expect(convertCase('hello world', 'camel')).toBe('helloWorld');
    expect(convertCase('helloWorld', 'snake')).toBe('hello_world');
    expect(convertCase('hello_world', 'kebab')).toBe('hello-world');
    expect(convertCase('hello world', 'upper')).toBe('HELLO WORLD');
  });

  it('reverses characters, words, and lines', () => {
    expect(reverseText('abc', 'chars')).toBe('cba');
    expect(reverseText('one two three', 'words')).toBe('three two one');
    expect(reverseText('first\nsecond', 'lines')).toBe('second\nfirst');
  });

  it('removes duplicate lines with options', () => {
    const res = removeDuplicateLines('Apple\napple\n  Banana  \n\nBanana', {
      caseSensitive: false,
      trimLines: true,
      removeEmpty: true,
      sortOrder: 'asc',
    });
    expect(res.output).toBe('Apple\nBanana');
    expect(res.removedCount).toBe(3);
  });

  it('generates seeded lorem ipsum paragraphs and HTML tags', () => {
    const out = generateLoremIpsum({ unit: 'paragraphs', count: 2, wrapHtml: true, seed: 7 });
    expect(out.startsWith('<p>Lorem ipsum')).toBe(true);
    expect(out.split('\n\n')).toHaveLength(2);
  });

  it('formats, sorts keys, and validates JSON', () => {
    const ok = formatJsonString('{"b":1,"a":2}', { indent: 2, sortKeys: true });
    expect(ok.ok).toBe(true);
    expect(ok.output).toBe('{\n  "a": 2,\n  "b": 1\n}');

    const bad = formatJsonString('{bad json}');
    expect(bad.ok).toBe(false);
    expect(bad.error).toBeTruthy();
  });

  it('slugifies titles and strips stop words when requested', () => {
    expect(slugify('How to Build the Best Site in 2026!')).toBe('how-to-build-the-best-site-in-2026');
    expect(slugify('How to Build the Best Site', { removeStopWords: true })).toBe('build-best-site');
  });

  it('estimates pixel width cleanly', () => {
    const narrow = estimatePixelWidth('iiii', '20px Arial');
    const wide = estimatePixelWidth('WWWW', '20px Arial');
    expect(wide).toBeGreaterThan(narrow);
  });

  it('performs rule-based extractive summarization and rewriting', () => {
    const doc =
      'Browser tools protect privacy because files stay local. Local WebAssembly avoids server queues. Always resize large images before publishing. Good SEO titles stay under 60 characters.';
    const summary = summarizeTextExtractive(doc, { sentenceCount: 2 });
    expect(summary.selectedSentences).toHaveLength(2);

    const rewritten = rewriteTextRuleBased('In order to ship faster, we utilize local tools.', 'concise');
    expect(rewritten.output).toContain('To ship faster');
    expect(rewritten.changesCount).toBeGreaterThan(0);
  });
});

describe('utils/seo & utils/templates', () => {
  it('builds canonical URLs and JSON-LD schemas', () => {
    expect(buildCanonicalUrl('/tools/word-counter')).toBe('https://toolvish.netlify.app/tools/word-counter');
    const toolLd = buildToolJsonLd(toolsBySlug['word-counter']);
    expect(toolLd['@type']).toBe('WebApplication');
    const faqLd = buildFaqJsonLd(toolsBySlug['word-counter'].faq);
    expect(faqLd['@type']).toBe('FAQPage');
    const bcLd = buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }]);
    expect(bcLd['@type']).toBe('BreadcrumbList');
  });

  it('interpolates template patterns deterministically with seed', () => {
    const a = generateFromPatterns({
      patterns: ['How to {keyword} in {year}', '{number} Tips for {keyword}'],
      slots: { keyword: 'SEO' },
      seed: 10,
      limit: 2,
    });
    const b = generateFromPatterns({
      patterns: ['How to {keyword} in {year}', '{number} Tips for {keyword}'],
      slots: { keyword: 'SEO' },
      seed: 10,
      limit: 2,
    });
    expect(a).toEqual(b);
    expect(a.every((line) => line.includes('SEO'))).toBe(true);
  });
});

describe('Tool Registry & Render Verification (All 30 tools)', () => {
  it('has exactly 8 categories and 30 unique tools', () => {
    expect(categories).toHaveLength(8);
    expect(tools).toHaveLength(30);
    const slugs = new Set(tools.map((t) => t.slug));
    expect(slugs.size).toBe(30);
  });

  it.each(tools)('renders $name ($slug) inside ToolPageLayout without errors', async (tool) => {
    expect(tool.howTo.length).toBeGreaterThan(100);
    expect(tool.faq.length).toBeGreaterThanOrEqual(3);

    const mod = await tool.component();
    const ToolComponent = mod.default;

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/tools/${tool.slug}`]}>
          <ToolPageLayout tool={tool}>
            <ToolComponent />
          </ToolPageLayout>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByRole('heading', { level: 1, name: tool.name })).toBeTruthy();
    expect(screen.getByText(/Privacy guarantee:/i)).toBeTruthy();
  });

  it('verifies interactive state updates in Word Counter and JSON Formatter UI', async () => {
    const WordCounter = (await toolsBySlug['word-counter'].component()).default;
    render(<WordCounter />);
    const textarea = screen.getByLabelText(/Your text/i);
    fireEvent.change(textarea, { target: { value: 'One two three four five' } });
    expect(screen.getByText('5')).toBeTruthy();
    cleanup();

    const JsonFormatter = (await toolsBySlug['json-formatter'].component()).default;
    render(<JsonFormatter />);
    const jsonBox = screen.getByLabelText(/Raw JSON input/i);
    fireEvent.change(jsonBox, { target: { value: '{"invalid":' } });
    expect(screen.getByRole('alert')).toBeTruthy();
  });
});

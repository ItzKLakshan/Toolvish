export const categories = [
  {
    slug: 'youtube',
    name: 'YouTube Tools',
    shortName: 'YouTube',
    icon: 'Youtube',
    accent: 'violet',
    description:
      'Template-based title, description, tag, hashtag, hook, and script outline generators tailored for video creators.',
  },
  {
    slug: 'video',
    name: 'Video Tools',
    shortName: 'Video',
    icon: 'Film',
    accent: 'cyan',
    description:
      'Browser-based video to MP3/WAV extraction and read-only metadata inspection using FFmpeg.wasm on your own files.',
  },
  {
    slug: 'audio',
    name: 'Audio Tools',
    shortName: 'Audio',
    icon: 'Headphones',
    accent: 'cyan',
    description:
      'Convert audio formats to MP3, visually trim tracks with waveform previews, and inspect sample rates locally.',
  },
  {
    slug: 'ai-writing',
    name: 'Writing & Rewriting',
    shortName: 'Writing',
    icon: 'PenTool',
    accent: 'violet',
    description:
      'Honest, transparent template-based headline ideation and rule-based text rewriting and extractive summarizing.',
  },
  {
    slug: 'social-media',
    name: 'Social Media',
    shortName: 'Social',
    icon: 'Share2',
    accent: 'violet',
    description:
      'Template-powered caption builders and hashtag groupers for Instagram, TikTok, LinkedIn, and X.',
  },
  {
    slug: 'seo',
    name: 'SEO Tools',
    shortName: 'SEO',
    icon: 'SearchCheck',
    accent: 'cyan',
    description:
      'Live Google SERP pixel-width checkers for meta titles and descriptions, plus clean URL slug generation.',
  },
  {
    slug: 'image',
    name: 'Image Tools',
    shortName: 'Image',
    icon: 'Image',
    accent: 'cyan',
    description:
      'Off-thread Web Worker image compression, aspect-locked resizing, and crisp PNG/SVG QR code generation.',
  },
  {
    slug: 'utility',
    name: 'Text & Utilities',
    shortName: 'Utility',
    icon: 'Wrench',
    accent: 'violet',
    description:
      'Instant word and character counters, case converters, JSON validation, duplicate line removal, and dummy text.',
  },
];

export const categoriesBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));

export const tools = [
  // ======================== YOUTUBE (6) ========================
  {
    slug: 'youtube-title-generator',
    name: 'YouTube Title Generator',
    category: 'youtube',
    icon: 'Sparkles',
    engine: 'template',
    popular: true,
    description:
      'Generate high-clarity, clickable YouTube video title ideas from 40+ creator-tested templates using your topic, target audience, and angle.',
    keywords: ['youtube title', 'video title ideas', 'headline generator', 'ctr titles'],
    component: () => import('../tools/youtube/TitleGenerator'),
    howTo:
      'Enter your core video topic or keyword (for example, "home espresso setup" or "React performance") and optionally add your target audience and desired outcome. Click Generate or Regenerate to cycle through over 40 proven YouTube title patterns covering tutorials, mistake breakdowns, comparisons, and step-by-step guides. Each option displays a live character counter so you can keep key words inside YouTube’s ~60–70 character sweet spot before truncation on mobile feeds. Copy individual favorites, copy the full batch, or export the ideas as a plain .txt file. Because this generator is template-based rather than an AI model, your keywords stay strictly in your browser and patterns remain fast, predictable, and easy to customize in your own voice.',
    faq: [
      {
        q: 'How long should a YouTube video title be?',
        a: 'YouTube allows up to 100 characters, but keeping the core hook within 55–65 characters helps prevent truncation on mobile search and suggested feeds.',
      },
      {
        q: 'Is this tool powered by AI?',
        a: 'No. It uses a seeded, template-based pattern engine with 40+ tested creator structures so results are instant, honest, and 100% client-side.',
      },
      {
        q: 'Can I regenerate different title variations for the same topic?',
        a: 'Yes. Clicking Regenerate advances the random seed to shuffle in fresh title patterns and number variations.',
      },
    ],
    related: ['youtube-hook-generator', 'youtube-description-generator', 'youtube-tags-generator'],
  },
  {
    slug: 'youtube-description-generator',
    name: 'YouTube Description Generator',
    category: 'youtube',
    icon: 'FileText',
    engine: 'template',
    description:
      'Build structured YouTube video descriptions with an SEO-friendly lead paragraph, chapter placeholders, resources block, and call to action.',
    keywords: ['youtube description', 'video description template', 'chapters template'],
    component: () => import('../tools/youtube/DescriptionGenerator'),
    howTo:
      'Fill in your video topic, key takeaways, optional chapter timestamps, and your call-to-action link or social handle. Choose a structure style—Tutorial, Product Review, Podcast Episode, or Quick Tip—and the template builder assembles a clean, scannable description ready to paste into YouTube Studio. The top two lines are crafted to summarize the video clearly above the "Show more" fold while naturally including your main keyword. You can tweak any section directly, copy the full formatted text in one click, or download it as a .txt file for your production notes. All text assembly runs locally inside your browser without storing channel details.',
    faq: [
      {
        q: 'Why do the first two lines of a YouTube description matter most?',
        a: 'Viewers only see roughly the first 100–150 characters before clicking "more", and search snippets pull heavily from that opening summary.',
      },
      {
        q: 'How do YouTube timestamps create video chapters?',
        a: 'Start your timestamp list at 00:00 and include at least three timestamps in ascending order, each at least 10 seconds apart.',
      },
      {
        q: 'Are any links or channel names saved on a server?',
        a: 'No. Everything is formatted client-side in your browser session.',
      },
    ],
    related: ['youtube-title-generator', 'youtube-tags-generator', 'youtube-script-outline-generator'],
  },
  {
    slug: 'youtube-tags-generator',
    name: 'YouTube Tags Generator',
    category: 'youtube',
    icon: 'Tags',
    engine: 'template',
    description:
      'Generate relevant long-tail and broad YouTube tag sets from your topic and niche while staying within YouTube’s 500-character tag limit.',
    keywords: ['youtube tags', 'video tags', 'seo tags', 'comma separated tags'],
    component: () => import('../tools/youtube/TagsGenerator'),
    howTo:
      'Type your primary topic and an optional niche or format (such as "beginner guide", "2026 review", or "workflow"). The generator combines your inputs with 35+ search-intent modifiers—like tutorials, comparisons, tips, setups, and troubleshooting phrases—to produce a balanced mix of broad and long-tail tags. A live character meter tracks YouTube’s strict 500-character limit across comma-separated tags so you never hit a paste error in YouTube Studio. Toggle individual tags on or off, regenerate new combinations, and copy the clean comma-separated string with one click.',
    faq: [
      {
        q: 'What is the maximum character limit for YouTube tags?',
        a: 'YouTube allows up to 500 total characters across all tags on a video, including commas between multi-word tags.',
      },
      {
        q: 'Should I use single-word tags or multi-word phrases?',
        a: 'A mix works best: include your exact video topic phrase first, followed by 6–12 specific long-tail variations and a few broader category terms.',
      },
      {
        q: 'Does this tool scrape YouTube or third-party channels?',
        a: 'No. It expands your own topic and niche keywords locally using structured creator tag patterns.',
      },
    ],
    related: ['youtube-hashtag-generator', 'youtube-title-generator', 'youtube-description-generator'],
  },
  {
    slug: 'youtube-hashtag-generator',
    name: 'YouTube Hashtag Generator',
    category: 'youtube',
    icon: 'Hash',
    engine: 'template',
    description:
      'Create clean, Shorts-ready and long-form YouTube hashtag sets formatted in PascalCase or lowercase without spammy clutter.',
    keywords: ['youtube hashtags', 'shorts hashtags', 'video hashtags'],
    component: () => import('../tools/youtube/HashtagGenerator'),
    howTo:
      'Enter your video topic and optional subtopic or format (such as Shorts, Tutorial, or Vlog). Choose whether you want a compact 3-tag set for above-the-title display or a broader 10-tag discovery set for the bottom of your description. The template engine strips spaces and punctuation automatically, generates clean camelCase or lowercase hashtags across 30+ creator patterns, and warns you not to exceed YouTube’s spam thresholds. Click Copy to grab space-separated hashtags ready for YouTube Studio.',
    faq: [
      {
        q: 'How many hashtags should I add to a YouTube video?',
        a: 'YouTube displays up to 3 hashtags above your video title and recommends keeping total hashtags well under 15 per video (more than 60 causes all hashtags to be ignored).',
      },
      {
        q: 'Can I use spaces inside a hashtag?',
        a: 'No. Spaces break a hashtag, so this tool automatically joins multi-word topics cleanly.',
      },
      {
        q: 'Does it work for YouTube Shorts?',
        a: 'Yes, you can pick the Shorts format mode to include relevant #Shorts and niche discovery tags.',
      },
    ],
    related: ['social-hashtag-generator', 'youtube-tags-generator', 'youtube-description-generator'],
  },
  {
    slug: 'youtube-hook-generator',
    name: 'YouTube Hook Generator',
    category: 'youtube',
    icon: 'Zap',
    engine: 'template',
    description:
      'Craft compelling 5-to-15-second video opening hooks from 35+ proven retention templates for tutorials, stories, and reviews.',
    keywords: ['youtube hook', 'video intro script', 'retention hook', 'opening lines'],
    component: () => import('../tools/youtube/HookGenerator'),
    howTo:
      'Provide your video topic, the common mistake or pain point your viewer faces, and the payoff they get by watching. Pick a hook style—Curiosity Gap, Contrarian, Fast Proof, or Story—and generate crisp opening lines designed to be spoken in the first 10 seconds of your video. Use the Regenerate button to explore fresh variations, click any hook to copy it straight into your teleprompter or script, or export the full set to a .txt file. All patterns are template-based and run locally in your browser.',
    faq: [
      {
        q: 'How long should a YouTube video hook be?',
        a: 'Aim for 10 to 20 seconds (roughly 25–50 spoken words) so viewers immediately understand what the video delivers without a slow preamble.',
      },
      {
        q: 'Why avoid generic "Hey guys, welcome back" intros?',
        a: 'Opening directly with the viewer’s problem or promised result reduces early drop-off during the first 30 seconds.',
      },
      {
        q: 'Can I customize the placeholders?',
        a: 'Yes. Fill in the topic, mistake, and result fields to automatically tailor every pattern to your video.',
      },
    ],
    related: ['youtube-script-outline-generator', 'youtube-title-generator', 'caption-generator'],
  },
  {
    slug: 'youtube-script-outline-generator',
    name: 'YouTube Script Outline Generator',
    category: 'youtube',
    icon: 'ListOrdered',
    engine: 'template',
    description:
      'Plan structured video scripts with timed sections for Hook, Context, Core Beats, Pattern Interrupts, and Call to Action.',
    keywords: ['youtube script outline', 'video structure', 'script template', 'talking points'],
    component: () => import('../tools/youtube/ScriptOutlineGenerator'),
    howTo:
      'Enter your working video title or topic, target video length (3, 8, 12, or 20 minutes), format (Step-by-Step Tutorial, Listicle, Case Study, or Comparison), and how many main points you want to cover. The outline builder calculates recommended minute marks for your Hook, Intro, Main Sections, Visual/B-Roll cues, and Outro CTA so your pacing stays tight before you hit record. Copy the Markdown-style outline to Notion or Google Docs, or download it as a .txt file.',
    faq: [
      {
        q: 'Why outline instead of scripting word-for-word?',
        a: 'Beat-by-beat outlines keep your pacing structured and hit every key point while sounding natural on camera.',
      },
      {
        q: 'Does it include suggested timestamps?',
        a: 'Yes. Based on your chosen target duration, each section receives an estimated time budget.',
      },
      {
        q: 'Can I download the outline?',
        a: 'Yes, you can copy it to your clipboard or save it directly as a .txt file.',
      },
    ],
    related: ['youtube-hook-generator', 'youtube-description-generator', 'youtube-title-generator'],
  },

  // ======================== VIDEO (3) ========================
  {
    slug: 'video-to-mp3',
    name: 'Video to MP3 Converter',
    category: 'video',
    icon: 'Music',
    engine: 'ffmpeg',
    popular: true,
    description:
      'Extract clean MP3 audio from your own MP4, MOV, WebM, or MKV video files locally in your browser using FFmpeg.wasm.',
    keywords: ['video to mp3', 'extract audio from video', 'mp4 to mp3', 'ffmpeg wasm'],
    component: () => import('../tools/video/VideoToMp3'),
    howTo:
      'Drop or select a video file you own or have permission to convert (MP4, MOV, WebM, MKV, or AVI; recommended maximum 500 MB for browser memory). Choose your preferred MP3 bitrate—128 kbps for spoken voice, 192 kbps for balanced quality, or 320 kbps for music—and click Convert to MP3. On the first run, the single-threaded FFmpeg.wasm core (~25–30 MB) downloads and caches in your browser, after which conversion runs in a background Web Worker with live progress and a Cancel button. Your video never leaves your device.',
    faq: [
      {
        q: 'Are my videos uploaded to a server?',
        a: 'Never. FFmpeg.wasm runs completely inside your browser tab, so your media file stays on your own device.',
      },
      {
        q: 'What is the recommended maximum file size?',
        a: 'We recommend files up to 500 MB on desktop Chrome or Edge. Mobile browsers have tighter memory limits and may fail on large video files.',
      },
      {
        q: 'Can I paste a YouTube URL here?',
        a: 'No. Toolvish only converts video files you upload directly from your device and own or have permission to convert.',
      },
    ],
    related: ['video-to-wav', 'mp3-converter', 'video-metadata-inspector'],
  },
  {
    slug: 'video-to-wav',
    name: 'Video to WAV Converter',
    category: 'video',
    icon: 'AudioWaveform',
    engine: 'ffmpeg',
    description:
      'Extract uncompressed PCM WAV audio tracks from your local video files in the browser for DAWs and lossless editing.',
    keywords: ['video to wav', 'mp4 to wav', 'extract wav audio', 'uncompressed audio'],
    component: () => import('../tools/video/VideoToWav'),
    howTo:
      'Upload a video file you own or are authorized to edit (recommended up to 500 MB). Select your output sample rate—44.1 kHz (CD standard) or 48 kHz (standard video editing rate)—and start the extraction. FFmpeg.wasm decodes the audio track into uncompressed 16-bit PCM WAV directly in browser memory inside a worker thread, displaying live progress without uploading a single byte. Once complete, preview the extracted WAV right on the page and download it for Premiere, DaVinci Resolve, Audacity, or Logic Pro.',
    faq: [
      {
        q: 'Why choose WAV instead of MP3?',
        a: 'WAV is uncompressed PCM audio with zero generational loss, making it ideal for further editing, mastering, or transcription.',
      },
      {
        q: 'Which sample rate should I pick for video editing?',
        a: '48,000 Hz (48 kHz) is the standard sample rate for video production and matches most camera and screen recordings.',
      },
      {
        q: 'Why are WAV files larger than the original audio stream?',
        a: 'Uncompressed stereo 16-bit 48 kHz WAV uses roughly 10 MB per minute of audio.',
      },
    ],
    related: ['video-to-mp3', 'audio-trimmer', 'video-metadata-inspector'],
  },
  {
    slug: 'video-metadata-inspector',
    name: 'Video Metadata Inspector',
    category: 'video',
    icon: 'FileVideo',
    engine: 'ffmpeg',
    description:
      'Inspect video dimensions, aspect ratio, duration, container MIME type, estimated bitrate, and optional FFmpeg stream logs locally.',
    keywords: ['video metadata', 'video info', 'resolution checker', 'ffmpeg probe'],
    component: () => import('../tools/video/VideoMetadataInspector'),
    howTo:
      'Select or drop any video file from your computer to inspect its properties instantly without uploading it anywhere. By default, the inspector reads native browser media headers immediately to show filename, exact byte size, MIME type, pixel resolution (width × height), aspect ratio, duration, and estimated overall bitrate. Need deeper codec and audio stream details? Click "Run Deep FFmpeg Stream Probe" to lazily load FFmpeg.wasm and extract the raw container stream summary (codecs, pixel format, frame rate, and audio channels). You can copy the full inspection report as JSON or plain text.',
    faq: [
      {
        q: 'Does basic inspection download FFmpeg.wasm?',
        a: 'No. Basic resolution, duration, size, and aspect ratio appear instantly using native browser APIs. FFmpeg.wasm only loads if you request the deep stream probe.',
      },
      {
        q: 'Can it check if a file is true 1080p or 4K?',
        a: 'Yes. It reads the exact decoded videoWidth and videoHeight of the file.',
      },
      {
        q: 'Is my video modified or re-encoded?',
        a: 'No. This tool is strictly read-only.',
      },
    ],
    related: ['audio-inspector', 'video-to-mp3', 'video-to-wav'],
  },

  // ======================== AUDIO (3) ========================
  {
    slug: 'mp3-converter',
    name: 'MP3 Audio Converter',
    category: 'audio',
    icon: 'Disc3',
    engine: 'ffmpeg',
    description:
      'Convert WAV, OGG, M4A, FLAC, AAC, or WebM audio files into portable MP3 files right in your browser with selectable bitrates.',
    keywords: ['mp3 converter', 'wav to mp3', 'flac to mp3', 'm4a to mp3'],
    component: () => import('../tools/audio/Mp3Converter'),
    howTo:
      'Drop any common audio file you own (WAV, FLAC, M4A, AAC, OGG, AIFF, or WebM; recommended max 500 MB). Pick your target MP3 bitrate (128, 192, 256, or 320 kbps) and sample rate, then click Convert to MP3. FFmpeg.wasm loads lazily in a Web Worker and encodes the file locally on your device while reporting real progress percentage and allowing cancellation at any time. Preview the resulting MP3 in the built-in player, compare original vs. compressed size, and download the file immediately.',
    faq: [
      {
        q: 'Which input audio formats are supported?',
        a: 'WAV, FLAC, M4A, AAC, OGG, OPUS, WebM, and AIFF audio files that you own or have permission to convert.',
      },
      {
        q: 'What bitrate should I choose?',
        a: '128 kbps works great for podcasts and speech; 192 kbps or 320 kbps is better for music.',
      },
      {
        q: 'Does conversion work offline once loaded?',
        a: 'After FFmpeg.wasm core files are cached by your browser, conversions run entirely locally.',
      },
    ],
    related: ['audio-trimmer', 'audio-inspector', 'video-to-mp3'],
  },
  {
    slug: 'audio-trimmer',
    name: 'Audio Trimmer',
    category: 'audio',
    icon: 'Scissors',
    engine: 'ffmpeg',
    popular: true,
    description:
      'Visualize an audio waveform, pick exact start and end times, preview your selection, and trim MP3 or WAV clips locally.',
    keywords: ['audio trimmer', 'cut mp3', 'trim audio', 'audio cutter'],
    component: () => import('../tools/audio/AudioTrimmer'),
    howTo:
      'Upload an audio file (MP3, WAV, M4A, OGG, or FLAC) to render a clean waveform preview directly via the Web Audio API. Use the start and end sliders or precise second inputs to mark the segment you want to keep, click Play Selection to audition the cut before exporting, and choose either MP3 or lossless WAV output. Clicking Trim & Export runs FFmpeg.wasm in a worker thread to slice the exact segment without uploading your recording. Recommended file limit is 500 MB on desktop browsers.',
    faq: [
      {
        q: 'Can I preview the trimmed region before exporting?',
        a: 'Yes. The built-in Web Audio preview plays only your selected start-to-end range so you can verify clean cut points.',
      },
      {
        q: 'Will trimming lose audio quality?',
        a: 'Choose WAV output for lossless cuts, or MP3 at 192–320 kbps for compact sharing.',
      },
      {
        q: 'Are large files supported on mobile?',
        a: 'Short clips work on mobile, while long files over 100 MB perform best on desktop Chrome or Edge due to browser RAM limits.',
      },
    ],
    related: ['mp3-converter', 'audio-inspector', 'video-to-mp3'],
  },
  {
    slug: 'audio-inspector',
    name: 'Audio Inspector',
    category: 'audio',
    icon: 'Activity',
    engine: 'ffmpeg',
    description:
      'Analyze audio duration, sample rate, channel count, peak dBFS amplitude, estimated bitrate, and waveform locally in your browser.',
    keywords: ['audio inspector', 'audio analyzer', 'sample rate checker', 'waveform'],
    component: () => import('../tools/audio/AudioInspector'),
    howTo:
      'Select any local audio file (MP3, WAV, FLAC, M4A, OGG, or WebM) to run an instant, read-only technical inspection in your browser. Using the Web Audio API, Toolvish decodes the waveform graph and reports exact duration, sample rate (Hz), stereo/mono channel count, estimated bitrate, and peak amplitude level (helping you spot clipping near 0 dBFS). If you also want raw container and codec tags from FFmpeg, click "Run Deep FFmpeg Probe" to inspect stream headers without re-encoding or uploading anything.',
    faq: [
      {
        q: 'What does Peak Amplitude (dBFS) tell me?',
        a: 'Peak dBFS shows the loudest sample in your file relative to 0 dBFS digital maximum—values hitting 0.0 dBFS often indicate clipping.',
      },
      {
        q: 'Does this upload my unreleased track anywhere?',
        a: 'No. Both the Web Audio waveform decoder and optional FFmpeg probe run strictly inside your browser.',
      },
      {
        q: 'Can I export the inspection summary?',
        a: 'Yes, copy the structured summary directly to your clipboard with one click.',
      },
    ],
    related: ['audio-trimmer', 'mp3-converter', 'video-metadata-inspector'],
  },

  // ======================== AI WRITING / WRITING & REWRITING (3) ========================
  {
    slug: 'blog-title-generator',
    name: 'Blog Title Generator',
    category: 'ai-writing',
    icon: 'Newspaper',
    engine: 'template',
    description:
      'Template-based blog headline generator offering 40+ editorial structures (How-To, Listicles, Comparisons, Case Studies) with keyword slots.',
    keywords: ['blog title generator', 'article headline ideas', 'template headline generator'],
    component: () => import('../tools/ai-writing/BlogTitleGenerator'),
    howTo:
      'Enter your article’s core topic or target keyword, optional target reader (such as "freelancers" or "small teams"), and desired benefit. Select an editorial angle or generate across all patterns to produce 12 crisp, scannable blog headlines from a library of 40+ proven templates. Each headline displays its character length so you can spot titles that double cleanly as SEO meta titles under 60 characters. Toolvish honestly labels this tool as Template-based—no fake AI claims—and lets you regenerate seeds, copy individual picks, or download the full list as a .txt file.',
    faq: [
      {
        q: 'Is Blog Title Generator an AI tool?',
        a: 'No. In line with Toolvish’s transparency policy, this tool is explicitly Template-based, combining your inputs with 40+ curated editorial headline patterns.',
      },
      {
        q: 'Why does it show character counts next to each headline?',
        a: 'Keeping blog headlines near 50–60 characters helps them fit cleanly in Google search results without getting cut off.',
      },
      {
        q: 'Can I export all generated headlines?',
        a: 'Yes, use Copy All or Download .txt to save the batch.',
      },
    ],
    related: ['meta-title-checker', 'url-slug-generator', 'youtube-title-generator'],
  },
  {
    slug: 'text-rewriter',
    name: 'Rule-Based Text Rewriter',
    category: 'ai-writing',
    icon: 'RefreshCw',
    engine: 'rule-based',
    description:
      'Honest, deterministic rule-based rewriter that tightens wordy phrasing, adjusts formality, expands contractions, or simplifies jargon locally.',
    keywords: ['text rewriter', 'rule-based rewriter', 'concise writing', 'plain english'],
    component: () => import('../tools/ai-writing/TextRewriter'),
    howTo:
      'Paste a paragraph or draft email and pick one of four deterministic Rule-Based modes: Concise (cuts filler like "in order to" and "due to the fact that"), Formal (expands contractions and upgrades casual verbs), Casual (conversational phrasing), or Simplify (replaces heavy corporate words like "utilize" and "subsequently" with plain English). Unlike cloud LLMs, this tool never invents facts or sends your draft to an API—it applies transparent pattern rules locally and reports the exact number of phrase transformations made along with word-count savings.',
    faq: [
      {
        q: 'Does this Text Rewriter use generative AI?',
        a: 'No. Toolvish explicitly labels this as a Rule-based rewriter. It applies deterministic grammar, contraction, and plain-language substitution rules locally without calling an AI model.',
      },
      {
        q: 'Why use a rule-based rewriter instead of AI?',
        a: 'It is instant, offline-capable, 100% private, and never hallucinates or alters your factual meaning.',
      },
      {
        q: 'Is there a character limit?',
        a: 'You can process tens of thousands of characters instantaneously in your browser.',
      },
    ],
    related: ['text-summarizer', 'word-counter', 'case-converter'],
  },
  {
    slug: 'text-summarizer',
    name: 'Extractive Text Summarizer',
    category: 'ai-writing',
    icon: 'AlignLeft',
    engine: 'rule-based',
    popular: true,
    description:
      'Rule-based extractive summarizer that scores sentence relevance by keyword frequency and position to pull out key takeaways.',
    keywords: ['text summarizer', 'extractive summary', 'summarize article', 'rule-based'],
    component: () => import('../tools/ai-writing/TextSummarizer'),
    howTo:
      'Paste an article, meeting transcript, or essay and choose how many key sentences you want to extract (from 1 to 10). Our Rule-Based Extractive Summarizer tokenizes the text, filters out common English stop words, scores each sentence by keyword frequency density and structural position (giving slight weight to opening thesis and closing sentences), and returns the highest-scoring sentences in their original order. Because it extracts verbatim sentences rather than hallucinating new prose, every takeaway stays faithful to your source text and never leaves your browser.',
    faq: [
      {
        q: 'What is the difference between extractive and AI abstractive summarizing?',
        a: 'Extractive summarizing scores and selects the most informative existing sentences from your text using transparent frequency math, whereas abstractive AI generates brand-new sentences.',
      },
      {
        q: 'Is this labelled honestly as rule-based?',
        a: 'Yes. We do not market extractive scoring as AI—it is clearly marked Rule-based so you know exactly how the summary is produced.',
      },
      {
        q: 'How long should my input text be?',
        a: 'It works best on texts with at least 4–5 sentences, such as blog posts, documentation, or notes.',
      },
    ],
    related: ['text-rewriter', 'word-counter', 'character-counter'],
  },

  // ======================== SOCIAL MEDIA (2) ========================
  {
    slug: 'caption-generator',
    name: 'Social Caption Generator',
    category: 'social-media',
    icon: 'MessageSquareQuote',
    engine: 'template',
    description:
      'Template-based caption generator for Instagram, TikTok, LinkedIn, and X with customizable tone, hooks, and CTA lines.',
    keywords: ['caption generator', 'instagram captions', 'tiktok captions', 'linkedin post'],
    component: () => import('../tools/social-media/CaptionGenerator'),
    howTo:
      'Enter your post topic or announcement, choose a target platform (Instagram, TikTok, LinkedIn, or X), pick a tone (Educational, Behind-the-Scenes, Bold Hook, or Story), and optionally enter a call to action. The template engine draws from 35+ platform-tailored caption blueprints and enforces platform character guidance—such as keeping X posts under 280 characters or front-loading Instagram hooks before the "more" cut-off. Regenerate fresh angles anytime, copy individual captions, or export the batch as .txt.',
    faq: [
      {
        q: 'Are captions customized for each platform’s length?',
        a: 'Yes. Selecting X prioritizes concise 280-character-friendly structures, while Instagram and LinkedIn allow longer storytelling hooks and CTAs.',
      },
      {
        q: 'Is this template-based or AI?',
        a: 'It is transparently Template-based, using curated social media structures populated with your inputs.',
      },
      {
        q: 'Can I save or copy all generated options?',
        a: 'Yes, Copy buttons appear on every card alongside Copy All and Download .txt actions.',
      },
    ],
    related: ['social-hashtag-generator', 'youtube-hook-generator', 'character-counter'],
  },
  {
    slug: 'social-hashtag-generator',
    name: 'Social Hashtag Generator',
    category: 'social-media',
    icon: 'AtSign',
    engine: 'template',
    description:
      'Generate balanced niche, community, and broad social media hashtag groups for Instagram, TikTok, and LinkedIn from your keywords.',
    keywords: ['hashtag generator', 'instagram hashtags', 'tiktok hashtags', 'social tags'],
    component: () => import('../tools/social-media/SocialHashtagGenerator'),
    howTo:
      'Enter your core topic and optional niche or location (for example, "ui design" and "freelance"). Select a platform preset—Instagram (5–15 balanced tags), TikTok (4–6 focused tags), or LinkedIn (3–5 professional tags)—and click Generate. The template engine builds clean hashtags grouped by Niche Specific, Community/Audience, and Broad Discovery tiers so you avoid copying bloated 30-tag spam blocks. Toggle off any tag you do not want and copy the final space-separated string in one click.',
    faq: [
      {
        q: 'Why group hashtags into Niche, Community, and Broad?',
        a: 'Mixing specific niche tags with a couple of broader category tags helps algorithms categorize your post without drowning in ultra-competitive tags.',
      },
      {
        q: 'How many hashtags work best on Instagram and TikTok today?',
        a: 'Most creators see cleaner results with 3–6 focused hashtags on TikTok/LinkedIn and 5–12 relevant tags on Instagram.',
      },
      {
        q: 'Can I exclude specific generated hashtags before copying?',
        a: 'Yes. Click any tag chip to toggle it out of the active copy box.',
      },
    ],
    related: ['caption-generator', 'youtube-hashtag-generator', 'youtube-tags-generator'],
  },

  // ======================== SEO (3) ========================
  {
    slug: 'meta-title-checker',
    name: 'Meta Title Checker',
    category: 'seo',
    icon: 'Heading',
    engine: 'client',
    popular: true,
    description:
      'Check meta title character length and exact Google SERP pixel width (~580px target) with a live desktop and mobile search preview.',
    keywords: ['meta title checker', 'serp preview', 'title tag length', 'seo pixel width'],
    component: () => import('../tools/seo/MetaTitleChecker'),
    howTo:
      'Type or paste your candidate page `<title>` tag along with an optional site URL to see how Google renders it on both desktop and mobile search results. Instead of relying solely on character count, Toolvish measures the rendered pixel width of your exact characters using an HTML5 Canvas `20px Arial` font measurement—matching how wide letters like "W" and "M" take more horizontal space than "i" and "l". Keep your title within 50–60 characters and under 580 pixels for desktop so your brand name and primary keyword are not truncated with an ellipsis.',
    faq: [
      {
        q: 'Why does pixel width matter more than character count for SEO titles?',
        a: 'Google truncates titles by visual container width (roughly 580–600px on desktop), not a fixed character limit. Uppercase letters and wide characters fill that budget faster.',
      },
      {
        q: 'What is the ideal meta title length?',
        a: 'Aim for 50–60 characters and roughly 520–580 pixels so your full message appears cleanly without truncation.',
      },
      {
        q: 'Can I preview mobile vs. desktop SERP layouts?',
        a: 'Yes, both desktop and mobile snippet previews update live as you type.',
      },
    ],
    related: ['meta-description-checker', 'url-slug-generator', 'blog-title-generator'],
  },
  {
    slug: 'meta-description-checker',
    name: 'Meta Description Checker',
    category: 'seo',
    icon: 'Search',
    engine: 'client',
    description:
      'Validate meta description character counts (150–160) and pixel width (~920px desktop / ~680px mobile) with an interactive Google SERP preview.',
    keywords: ['meta description checker', 'serp snippet', 'seo description length'],
    component: () => import('../tools/seo/MetaDescriptionChecker'),
    howTo:
      'Enter your target page title, URL, and meta description draft to inspect real-time character count, word count, and rendered pixel width against Google’s ~920px desktop and ~680px mobile thresholds. A visual progress bar turns green when your description lands in the 140–160 character / under-920px sweet spot, amber when it is too short to sell the click, and red when it risks truncation. Copy the ready-to-paste HTML `<meta name="description">` tag directly into your codebase.',
    faq: [
      {
        q: 'How many characters fit in a Google meta description?',
        a: 'Desktop snippets typically display 150–160 characters (~920 pixels), while mobile snippets often wrap and cut off around 120 characters (~680 pixels).',
      },
      {
        q: 'Can I copy the HTML meta tag directly?',
        a: 'Yes, a one-click Copy HTML Tag button generates the escaped `<meta name="description" content="...">` snippet.',
      },
      {
        q: 'Does a longer meta description hurt rankings?',
        a: 'It does not directly hurt rankings, but overly long descriptions get cut off mid-sentence in search results, reducing click-through clarity.',
      },
    ],
    related: ['meta-title-checker', 'url-slug-generator', 'word-counter'],
  },
  {
    slug: 'url-slug-generator',
    name: 'URL Slug Generator',
    category: 'seo',
    icon: 'Link2',
    engine: 'client',
    description:
      'Convert article titles and messy strings into clean, lowercase, Unicode-normalized SEO URL slugs with optional stop-word removal.',
    keywords: ['url slug generator', 'permalink generator', 'slugify text', 'seo urls'],
    component: () => import('../tools/seo/UrlSlugGenerator'),
    howTo:
      'Paste a single article headline or switch on Batch Mode to turn multiple lines of titles into clean URL slugs at once. Configure your separator (`-` hyphen recommended for SEO or `_` underscore), toggle stop-word removal (strips filler like "the", "and", "of", "for"), set an optional max character length, and preview the full URL path live. Accented characters like `é` or `ü` are automatically normalized to ASCII equivalents so every generated permalink is safe and readable.',
    faq: [
      {
        q: 'Should SEO URL slugs use hyphens or underscores?',
        a: 'Google recommends hyphens (-) as word separators in URLs rather than underscores (_).',
      },
      {
        q: 'Should I remove stop words from URL slugs?',
        a: 'Removing filler words like "a", "the", and "in" keeps URLs shorter and easier to share, as long as the slug still reads naturally.',
      },
      {
        q: 'Does it support batch conversion?',
        a: 'Yes, enable Batch Mode to slugify dozens of titles line by line.',
      },
    ],
    related: ['meta-title-checker', 'meta-description-checker', 'case-converter'],
  },

  // ======================== IMAGE (3) ========================
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    category: 'image',
    icon: 'Minimize2',
    engine: 'client',
    popular: true,
    description:
      'Compress JPEG, PNG, and WebP photos off the main thread in a Web Worker using OffscreenCanvas with before/after size comparison.',
    keywords: ['image compressor', 'compress jpg', 'compress webp', 'reduce image size'],
    component: () => import('../tools/image/ImageCompressor'),
    howTo:
      'Drop up to 10 images (up to 25 MB each) into the dropzone. Choose your target output format (JPEG, WebP, or keep PNG) and slide the compression quality from 10% to 100% (80% is ideal for crisp web photos). Heavy pixel encoding runs inside a dedicated Web Worker using `OffscreenCanvas` (with automatic main-thread Canvas fallback on older browsers) so the page stays smooth and responsive. PNG transparency is cleanly composited onto white when exporting to JPEG, EXIF orientation is preserved via `createImageBitmap`, and you see exact before/after byte savings for every image.',
    faq: [
      {
        q: 'Do my photos leave my browser when compressing?',
        a: 'No. Every image is decoded and re-encoded locally on your device using Canvas and Web Workers.',
      },
      {
        q: 'What happens if I convert a transparent PNG to JPEG?',
        a: 'Because JPEG does not support transparency, Toolvish automatically fills transparent pixels with a clean white background instead of turning them black.',
      },
      {
        q: 'Why is there a 25 MB per-file limit?',
        a: 'Very large raw bitmaps can consume hundreds of megabytes of browser memory; capping at 25 MB prevents tab crashes on mobile and mid-range devices.',
      },
    ],
    related: ['image-resizer', 'qr-code-generator', 'video-metadata-inspector'],
  },
  {
    slug: 'image-resizer',
    name: 'Image Resizer',
    category: 'image',
    icon: 'Scaling',
    engine: 'client',
    description:
      'Resize images to exact pixel dimensions or social presets with aspect-ratio lock, Web Worker processing, and format export.',
    keywords: ['image resizer', 'resize photo', 'aspect ratio lock', 'social image size'],
    component: () => import('../tools/image/ImageResizer'),
    howTo:
      'Upload a JPEG, PNG, WebP, or GIF image (up to 25 MB) to read its original width and height automatically. Type your desired width or height—with Aspect Ratio Lock enabled, the paired dimension updates proportionally—or tap a quick preset such as 1920×1080 (Full HD), 1200×630 (Open Graph), 1080×1080 (Square), or 1080×1920 (Vertical Story). Select your output format and quality, click Resize Image to process in a Web Worker, and download the crisp resized image.',
    faq: [
      {
        q: 'How does Aspect Ratio Lock work?',
        a: 'When locked, changing either width or height automatically recalculates the other dimension to prevent stretching or squishing.',
      },
      {
        q: 'Does resizing preserve image orientation?',
        a: 'Yes, `createImageBitmap` respects EXIF orientation tags automatically.',
      },
      {
        q: 'Can I change image format while resizing?',
        a: 'Yes, export your resized image as PNG, JPEG, or WebP.',
      },
    ],
    related: ['image-compressor', 'qr-code-generator', 'meta-title-checker'],
  },
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    category: 'image',
    icon: 'QrCode',
    engine: 'client',
    popular: true,
    description:
      'Generate crisp, scannable QR codes for URLs, plain text, Wi-Fi networks, or emails with custom colors, error correction, and PNG/SVG export.',
    keywords: ['qr code generator', 'qr svg', 'wifi qr code', 'create qr code'],
    component: () => import('../tools/image/QrCodeGenerator'),
    howTo:
      'Pick a content mode—URL/Text, Wi-Fi credentials, or Email—and enter the data you want encoded. Customize the pixel size (128px to 1024px), error-correction level (L 7%, M 15%, Q 25%, or H 30% for resilience against scuffs or logos), and foreground/background colors while keeping strong contrast for reliable camera scanning. Your QR code renders live locally in your browser and can be downloaded immediately as a high-resolution PNG raster image or an infinitely scalable SVG vector file.',
    faq: [
      {
        q: 'Should I download PNG or SVG?',
        a: 'Use SVG for print materials, posters, and Figma/Illustrator designs because it scales infinitely without blur. Use PNG for quick web or slide sharing.',
      },
      {
        q: 'What does Error Correction Level (L/M/Q/H) mean?',
        a: 'Higher levels (Q or H) add redundant data blocks so the QR code remains scannable even if partially covered or printed on textured paper.',
      },
      {
        q: 'Do generated QR codes expire?',
        a: 'Never. These are direct static QR codes encoding your exact text or URL, with no tracking redirects.',
      },
    ],
    related: ['url-slug-generator', 'image-resizer', 'image-compressor'],
  },

  // ======================== UTILITY (7) ========================
  {
    slug: 'word-counter',
    name: 'Word Counter',
    category: 'utility',
    icon: 'Type',
    engine: 'client',
    popular: true,
    description:
      'Count words, characters, sentences, paragraphs, reading time, speaking time, and top repeated keywords in real time.',
    keywords: ['word counter', 'reading time calculator', 'keyword density', 'text stats'],
    component: () => import('../tools/utility/WordCounter'),
    howTo:
      'Paste or type your essay, blog draft, script, or homework directly into the editor. Every metric updates instantly on each keystroke: total words, characters (with and without spaces), sentences, paragraphs, estimated silent reading time (225 wpm), and spoken video/speech time (140 wpm). Below the editor, a Top Keywords breakdown helps you spot unintentionally overused words before publishing. Your text stays entirely in your browser tab and can be cleared or copied anytime.',
    faq: [
      {
        q: 'How are reading and speaking times calculated?',
        a: 'Reading time uses an average silent pace of 225 words per minute; speaking time uses a comfortable presenter pace of 140 words per minute.',
      },
      {
        q: 'Is my pasted document saved anywhere?',
        a: 'No. Calculations happen in memory in your browser and nothing is sent to a server.',
      },
      {
        q: 'Does Word Counter count hyphenated words accurately?',
        a: 'Whitespace-delimited tokens are counted cleanly, matching standard editorial word counters.',
      },
    ],
    related: ['character-counter', 'case-converter', 'text-summarizer'],
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    category: 'utility',
    icon: 'Hash',
    engine: 'client',
    description:
      'Track exact characters, characters without spaces, UTF-8 byte size, lines, and live progress bars against popular platform limits.',
    keywords: ['character counter', 'letter count', 'utf8 byte counter', 'tweet length'],
    component: () => import('../tools/utility/CharacterCounter'),
    howTo:
      'Paste or compose text to measure total characters, characters excluding whitespace, total lines, words, and exact UTF-8 byte length (important for emojis and database fields). Built-in live progress meters automatically compare your text length against common social and SEO limits—including X/Twitter (280), Meta Title (60), Meta Description (160), YouTube Title (100), and Instagram Caption (2,200)—so you know instantly if your copy fits before switching tabs.',
    faq: [
      {
        q: 'Why are UTF-8 bytes sometimes higher than character count?',
        a: 'Standard ASCII letters take 1 byte, while accented characters and emojis can take 2 to 4 bytes in UTF-8.',
      },
      {
        q: 'Can I see character count without spaces?',
        a: 'Yes, both with-spaces and without-spaces counts are displayed side by side.',
      },
      {
        q: 'Which platform limits are included?',
        a: 'Meta Title (60), Meta Description (160), YouTube Title (100), X Post (280), and Instagram Caption (2,200).',
      },
    ],
    related: ['word-counter', 'meta-title-checker', 'caption-generator'],
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    category: 'utility',
    icon: 'CaseSensitive',
    engine: 'client',
    description:
      'Transform text instantly between Title Case, Sentence case, UPPERCASE, lowercase, camelCase, PascalCase, snake_case, and kebab-case.',
    keywords: ['case converter', 'title case', 'snake case', 'camel case', 'uppercase'],
    component: () => import('../tools/utility/CaseConverter'),
    howTo:
      'Paste your headline, variable names, or list of phrases into the input box and click any of the 10 conversion modes: Title Case (respecting minor English words like "of" and "the"), Sentence case, UPPERCASE, lowercase, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, or aLtErNaTiNg cAsE. The converted result updates immediately and can be copied with one click or downloaded as a .txt file. Ideal for both writers fixing all-caps headings and developers converting identifier formats.',
    faq: [
      {
        q: 'Does Title Case keep small words like "and" or "in" lowercase?',
        a: 'Yes, standard minor words are kept lowercase unless they appear as the first word.',
      },
      {
        q: 'Can it convert snake_case or camelCase back into readable formats?',
        a: 'Yes. The converter splits camelCase boundaries, underscores, and hyphens cleanly before transforming.',
      },
      {
        q: 'Can I download the converted text?',
        a: 'Yes, use Download .txt or Copy to Clipboard.',
      },
    ],
    related: ['url-slug-generator', 'word-counter', 'duplicate-line-remover'],
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter & Validator',
    category: 'utility',
    icon: 'Braces',
    engine: 'client',
    popular: true,
    description:
      'Format, minify, validate, and sort keys in JSON payloads locally with instant syntax error messages and one-click download.',
    keywords: ['json formatter', 'json validator', 'minify json', 'pretty print json'],
    component: () => import('../tools/utility/JsonFormatter'),
    howTo:
      'Paste raw API responses, configuration files, or minified JSON into the editor. Choose your indentation (2 spaces, 4 spaces, or Minified), optionally enable Alphabetical Key Sorting for clean git diffs, and view the validated output alongside object/array root type and key count stats. If your JSON has a trailing comma, missing quote, or syntax typo, the validator surfaces the exact native parser error clearly so you can fix it fast. Copy the formatted output or save it directly as a `.json` file.',
    faq: [
      {
        q: 'Is it safe to paste API responses or config JSON here?',
        a: 'Yes. Parsing and formatting run 100% locally via your browser’s `JSON.parse` and `JSON.stringify`—nothing is logged or transmitted.',
      },
      {
        q: 'What does Sort Keys Alphabetically do?',
        a: 'It recursively sorts object keys in A–Z order while preserving array order, making diffs between two JSON files much easier to read.',
      },
      {
        q: 'Does it support minifying JSON?',
        a: 'Yes. Switch the mode to Minify to strip all unnecessary whitespace.',
      },
    ],
    related: ['duplicate-line-remover', 'character-counter', 'case-converter'],
  },
  {
    slug: 'duplicate-line-remover',
    name: 'Duplicate Line Remover',
    category: 'utility',
    icon: 'ListFilter',
    engine: 'client',
    description:
      'Clean up lists, CSV columns, keywords, or logs by removing duplicate lines with trim, case-sensitivity, empty-line, and sorting controls.',
    keywords: ['duplicate line remover', 'remove duplicates', 'deduplicate list', 'sort lines'],
    component: () => import('../tools/utility/DuplicateLineRemover'),
    howTo:
      'Paste any newline-separated list—such as email leads, keywords, URLs, or log entries—into the input field. Toggle options to match duplicates case-sensitively or case-insensitively, trim leading/trailing whitespace before comparing, drop blank lines, and optionally sort the remaining unique lines A–Z or Z–A. Live counters show your original line count, unique lines kept, and exact duplicates removed so you can verify the cleanup before copying or downloading as `.txt`.',
    faq: [
      {
        q: 'Does it preserve the original order of lines?',
        a: 'Yes, by default Sort Order is set to "Keep Original Order", keeping the first occurrence of every line.',
      },
      {
        q: 'How do I treat "Apple" and "apple" as the same line?',
        a: 'Turn off the Case Sensitive toggle to deduplicate regardless of capitalization.',
      },
      {
        q: 'Can it also remove blank lines?',
        a: 'Yes, check Remove Empty Lines to strip blank entries at the same time.',
      },
    ],
    related: ['case-converter', 'text-reverser', 'word-counter'],
  },
  {
    slug: 'text-reverser',
    name: 'Text Reverser',
    category: 'utility',
    icon: 'ArrowLeftRight',
    engine: 'client',
    description:
      'Reverse text character-by-character, reverse word order per line, or flip line order top-to-bottom with palindrome detection.',
    keywords: ['text reverser', 'reverse string', 'reverse lines', 'palindrome checker'],
    component: () => import('../tools/utility/TextReverser'),
    howTo:
      'Enter any word, sentence, or multi-line list and choose how to reverse it: Reverse Characters (mirrors every character cleanly, including Unicode symbols), Reverse Word Order (flips word sequence on each line), or Reverse Line Order (turns a list upside down). The tool also runs a live palindrome check (ignoring spaces and punctuation) when reversing short strings. Copy the flipped output in one click.',
    faq: [
      {
        q: 'Does character reversal break emojis or accented characters?',
        a: 'It spreads strings by Unicode code points (`[...input]`) to avoid splitting standard multi-byte characters.',
      },
      {
        q: 'How can I flip a chronological list upside down?',
        a: 'Choose the "Reverse Lines" mode to flip line order from bottom to top without scrambling words.',
      },
      {
        q: 'Does it detect palindromes?',
        a: 'Yes, single-line inputs are automatically checked to see if alphanumeric characters read the same forward and backward.',
      },
    ],
    related: ['duplicate-line-remover', 'case-converter', 'character-counter'],
  },
  {
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    category: 'utility',
    icon: 'Pilcrow',
    engine: 'client',
    description:
      'Generate clean placeholder paragraphs, sentences, or exact word counts with optional classic opening and HTML <p> tags.',
    keywords: ['lorem ipsum generator', 'dummy text', 'placeholder text', 'html paragraphs'],
    component: () => import('../tools/utility/LoremIpsumGenerator'),
    howTo:
      'Select whether you need Paragraphs, Sentences, or an exact number of Words, then adjust the count slider or number input (1 to 50). Toggle "Start with Lorem ipsum dolor sit amet" on or off, enable "Wrap in HTML <p> tags" if you are pasting straight into markup, and click Regenerate anytime for fresh sentence lengths. Copy the generated placeholder text with one click or download it as a `.txt` file for mockups and prototypes.',
    faq: [
      {
        q: 'Can I generate an exact number of words for UI cards?',
        a: 'Yes. Switch the unit to Words and enter the exact word count needed to test card truncation or layouts.',
      },
      {
        q: 'Can I output HTML paragraph tags directly?',
        a: 'Yes, toggle "Wrap in HTML <p> tags" to get copy-ready markup.',
      },
      {
        q: 'Does it work offline?',
        a: 'Yes, all text generation uses a seeded local word bank in the browser.',
      },
    ],
    related: ['word-counter', 'character-counter', 'case-converter'],
  },
];

export const toolsBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));

export function getToolsByCategory(categorySlug) {
  return tools.filter((t) => t.category === categorySlug);
}

export function searchTools(query) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return tools;
  return tools.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.keywords.some((k) => k.toLowerCase().includes(q))
  );
}

import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CopyButton, DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';
import { shuffleWithSeed } from '../../utils/templates';

function cleanSlugTag(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .join('');
}

const COMMUNITY_SUFFIXES = ['community', 'creators', 'tips', 'daily', 'workflow', 'inspiration', 'hacks', 'life', 'guide', 'tribe'];
const BROAD_TAGS = {
  instagram: ['#ContentCreator', '#DigitalWorkflow', '#CreativeProcess', '#LearnEveryday', '#CreatorEconomy', '#DailyTips'],
  tiktok: ['#LearnOnTikTok', '#CreatorTips', '#HowTo', '#FYP', '#WorkflowTips', '#ProductivityTok'],
  linkedin: ['#Productivity', '#ProfessionalGrowth', '#DigitalSkills', '#WorkSmart', '#CreatorEconomy', '#CareerTips'],
};

export default function SocialHashtagGenerator() {
  const [topic, setTopic] = useState('ui design');
  const [niche, setNiche] = useState('figma');
  const [platform, setPlatform] = useState('instagram');
  const [seed, setSeed] = useState(1);
  const [excluded, setExcluded] = useState(new Set());

  const trimmed = topic.trim();
  const error = !trimmed ? 'Enter a topic to build social hashtags.' : null;

  const groups = useMemo(() => {
    if (error) return { niche: [], community: [], broad: [] };
    const t = cleanSlugTag(trimmed);
    const n = cleanSlugTag(niche);

    const nicheList = [
      `#${t}`,
      `#${t}tips`,
      `#${t}tutorial`,
      ...(n ? [`#${n}`, `#${n}${t}`, `#${t}with${n}`] : [`#${t}guide`, `#${t}ideas`]),
    ];

    const communityList = shuffleWithSeed(COMMUNITY_SUFFIXES, seed)
      .slice(0, platform === 'instagram' ? 5 : 3)
      .map((s) => `#${t}${s}`);

    const broadList = shuffleWithSeed(BROAD_TAGS[platform] || BROAD_TAGS.instagram, seed + 3).slice(
      0,
      platform === 'instagram' ? 4 : 2
    );

    return {
      niche: [...new Set(nicheList)].slice(0, platform === 'instagram' ? 5 : 3),
      community: [...new Set(communityList)],
      broad: broadList,
    };
  }, [trimmed, niche, platform, seed, error]);

  const allTags = [...new Set([...groups.niche, ...groups.community, ...groups.broad])];
  const activeTags = allTags.filter((t) => !excluded.has(t));
  const output = activeTags.join(' ');

  const toggleTag = (tag) => {
    setExcluded((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  };

  return (
    <div className="tool-stack">
      <div className="field">
        <span className="field-label">Platform Preset</span>
        <div className="pill-tabs">
          {[
            { id: 'instagram', label: 'Instagram (10–14 tags)' },
            { id: 'tiktok', label: 'TikTok (6–8 tags)' },
            { id: 'linkedin', label: 'LinkedIn (5–7 tags)' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              className={`pill-tab ${platform === p.id ? 'active' : ''}`}
              onClick={() => {
                setPlatform(p.id);
                setExcluded(new Set());
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tool-two-col">
        <TextInput
          id="soc-hash-topic"
          label="Core Topic *"
          value={topic}
          onChange={(v) => {
            setTopic(v);
            setExcluded(new Set());
          }}
        />
        <TextInput
          id="soc-hash-niche"
          label="Sub-niche / Tool / Brand (optional)"
          value={niche}
          onChange={(v) => {
            setNiche(v);
            setExcluded(new Set());
          }}
        />
      </div>

      <div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setExcluded(new Set());
            setSeed((s) => s + 1);
          }}
        >
          <RefreshCw size={16} aria-hidden="true" />
          Regenerate Sets
        </button>
      </div>

      <ErrorMessage message={error} />

      {allTags.length > 0 && (
        <>
          <div className="tool-stack" style={{ gap: '0.85rem' }}>
            {[
              { title: 'Niche Specific', items: groups.niche },
              { title: 'Community & Audience', items: groups.community },
              { title: 'Broad Discovery', items: groups.broad },
            ].map((grp) => (
              <div key={grp.title} className="field">
                <span className="field-label">{grp.title}</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {grp.items.map((tag) => {
                    const isOff = excluded.has(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`pill-tab ${!isOff ? 'active' : ''}`}
                        style={{ opacity: isOff ? 0.45 : 1, textDecoration: isOff ? 'line-through' : 'none' }}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="result-box">
            <div className="result-box-header">
              <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Selected Hashtags ({activeTags.length})
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <CopyButton text={output} label="Copy Hashtags" />
                <DownloadButton text={output} filename="social-hashtags.txt" label="Download .txt" />
              </div>
            </div>
            <pre className="result-pre">{output || 'Select at least one hashtag above.'}</pre>
          </div>
        </>
      )}
    </div>
  );
}

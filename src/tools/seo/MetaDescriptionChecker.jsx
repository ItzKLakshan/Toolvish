import { useMemo, useState } from 'react';
import { CopyButton, TextInput } from '../../components/primitives';
import { estimatePixelWidth } from '../../utils/text';

export default function MetaDescriptionChecker() {
  const [title, setTitle] = useState('TOOLVISH — Free Browser Tools for Creators & Developers');
  const [description, setDescription] = useState(
    'Convert video to MP3, compress images off-thread, inspect audio waveforms, and optimize SEO meta tags directly in your browser. Zero uploads.'
  );
  const [url, setUrl] = useState('https://toolvish.netlify.app');

  const charCount = description.length;
  const pxWidth = useMemo(() => estimatePixelWidth(description, '14px Arial'), [description]);
  const maxPx = 920;
  const pct = Math.min(100, Math.round((pxWidth / maxPx) * 100));

  const status =
    charCount === 0
      ? { label: 'Empty', badge: 'badge-amber' }
      : pxWidth > maxPx || charCount > 165
        ? { label: 'Risk of Truncation', badge: 'badge-amber' }
        : charCount < 110
          ? { label: 'Could Be More Descriptive', badge: 'badge-cyan' }
          : { label: 'Optimal Range', badge: 'badge-green' };

  const escapedDesc = description.replace(/"/g, '&quot;');

  return (
    <div className="tool-stack">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{charCount}</div>
          <div className="stat-label">Characters (target 140–160)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pxWidth} px</div>
          <div className="stat-label">Est. Pixel Width (max ~920px)</div>
        </div>
        <div className="stat-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
          <span className={`badge ${status.badge}`}>{status.label}</span>
          <div className="stat-label" style={{ marginTop: '0.4rem' }}>Snippet Status</div>
        </div>
      </div>

      <TextInput
        id="meta-desc-title"
        label="Page Title (for SERP context)"
        value={title}
        onChange={setTitle}
      />

      <TextInput
        id="meta-desc-input"
        label="Meta Description"
        multiline
        rows={4}
        value={description}
        onChange={setDescription}
        placeholder="Write a clear summary of your page..."
      />

      <TextInput
        id="meta-desc-url"
        label="Preview URL"
        value={url}
        onChange={setUrl}
      />

      <div>
        <div className="field-label" style={{ marginBottom: '0.35rem' }}>
          <span>Desktop Description Pixel Budget (~920px / 2 lines)</span>
          <span>{pxWidth} / {maxPx} px</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${pct}%`,
              background: pxWidth > maxPx ? 'var(--color-danger)' : undefined,
            }}
          />
        </div>
      </div>

      <div className="result-box">
        <div className="result-box-header">
          <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Live Google SERP Snippet Preview
          </span>
          <CopyButton
            text={`<meta name="description" content="${escapedDesc}" />`}
            label="Copy <meta> HTML"
          />
        </div>

        <div
          style={{
            background: '#ffffff',
            color: '#202124',
            padding: '1rem 1.15rem',
            borderRadius: 'var(--radius-sm)',
            maxWidth: '640px',
            fontFamily: 'Arial, sans-serif',
          }}
        >
          <div style={{ fontSize: '12px', color: '#4d5156', marginBottom: '4px' }}>
            {url || 'https://example.com'}
          </div>
          <div style={{ fontSize: '20px', lineHeight: '26px', color: '#1a0dab', marginBottom: '4px' }}>
            {title || 'Sample Page Title'}
          </div>
          <div
            style={{
              fontSize: '14px',
              lineHeight: '22px',
              color: '#4d5156',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {description || 'Your meta description preview will appear here.'}
          </div>
        </div>
      </div>
    </div>
  );
}

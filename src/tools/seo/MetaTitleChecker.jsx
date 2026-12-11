import { useMemo, useState } from 'react';
import { CopyButton, TextInput } from '../../components/primitives';
import { estimatePixelWidth } from '../../utils/text';

export default function MetaTitleChecker() {
  const [title, setTitle] = useState('Best Client-Side Creator & Media Tools — TOOLVISH');
  const [url, setUrl] = useState('https://toolvish.netlify.app/tools');
  const [device, setDevice] = useState('desktop');

  const charCount = title.length;
  const pxWidth = useMemo(() => estimatePixelWidth(title, '20px Arial'), [title]);
  const maxPx = device === 'desktop' ? 580 : 500;
  const pct = Math.min(100, Math.round((pxWidth / maxPx) * 100));

  const status =
    charCount === 0
      ? { label: 'Empty', badge: 'badge-amber' }
      : pxWidth > maxPx || charCount > 65
        ? { label: 'May Truncate', badge: 'badge-amber' }
        : charCount < 30
          ? { label: 'A Bit Short', badge: 'badge-cyan' }
          : { label: 'Optimal Length', badge: 'badge-green' };

  return (
    <div className="tool-stack">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{charCount}</div>
          <div className="stat-label">Characters (target 50–60)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pxWidth} px</div>
          <div className="stat-label">Est. Pixel Width (max ~{maxPx}px)</div>
        </div>
        <div className="stat-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
          <span className={`badge ${status.badge}`}>{status.label}</span>
          <div className="stat-label" style={{ marginTop: '0.4rem' }}>SERP Fit Status</div>
        </div>
      </div>

      <TextInput
        id="meta-title-input"
        label="Page Title Tag (<title>)"
        value={title}
        onChange={setTitle}
        placeholder="Enter your page title..."
      />

      <TextInput
        id="meta-title-url"
        label="Preview URL"
        value={url}
        onChange={setUrl}
        placeholder="https://example.com/page"
      />

      <div>
        <div className="field-label" style={{ marginBottom: '0.35rem' }}>
          <span>Pixel Budget ({device === 'desktop' ? 'Desktop ~580px' : 'Mobile ~500px'})</span>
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
          <div className="pill-tabs">
            <button
              type="button"
              className={`pill-tab ${device === 'desktop' ? 'active' : ''}`}
              onClick={() => setDevice('desktop')}
            >
              Desktop SERP
            </button>
            <button
              type="button"
              className={`pill-tab ${device === 'mobile' ? 'active' : ''}`}
              onClick={() => setDevice('mobile')}
            >
              Mobile SERP
            </button>
          </div>
          <CopyButton text={`<title>${title}</title>`} label="Copy <title> HTML" />
        </div>

        <div
          style={{
            background: '#ffffff',
            color: '#202124',
            padding: '1rem 1.15rem',
            borderRadius: 'var(--radius-sm)',
            maxWidth: device === 'mobile' ? '380px' : '620px',
            fontFamily: 'Arial, sans-serif',
          }}
        >
          <div style={{ fontSize: '12px', color: '#4d5156', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {url || 'https://example.com'}
          </div>
          <div
            style={{
              fontSize: '20px',
              lineHeight: '26px',
              color: '#1a0dab',
              fontWeight: 400,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: `${maxPx}px`,
            }}
          >
            {title || 'Your page title preview appears here'}
          </div>
          <div style={{ fontSize: '14px', color: '#4d5156', marginTop: '4px', lineHeight: 1.45 }}>
            Preview of how your title tag renders above your meta description in search results.
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Lock, ShieldAlert } from 'lucide-react';
import { categoriesBySlug } from '../data/categories';
import { toolsBySlug } from '../data/tools';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildToolJsonLd } from '../utils/seo';
import EngineBadge from '../components/EngineBadge';
import Icon from '../components/Icon';
import SeoHead from '../components/SeoHead';
import ToolCard from '../components/ToolCard';

export default function ToolPageLayout({ tool, children }) {
  const category = categoriesBySlug[tool.category];
  const relatedTools = (tool.related || []).map((slug) => toolsBySlug[slug]).filter(Boolean);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: category?.name || tool.category, path: `/category/${tool.category}` },
    { name: tool.name, path: `/tools/${tool.slug}` },
  ];

  const schemas = [
    buildToolJsonLd(tool),
    buildBreadcrumbJsonLd(breadcrumbs),
    buildFaqJsonLd(tool.faq),
  ].filter(Boolean);

  return (
    <>
      <SeoHead
        title={`${tool.name} — Free Client-Side Tool`}
        description={tool.description}
        path={`/tools/${tool.slug}`}
        jsonLd={schemas}
      />

      <div className="container" style={{ paddingTop: 'var(--space-6)' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to={`/category/${tool.category}`}>{category?.name || tool.category}</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{tool.name}</span>
        </nav>

        <header style={{ marginBottom: 'var(--space-6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
            <div className={`icon-box ${category?.accent === 'cyan' ? 'icon-box--cyan' : ''}`}>
              <Icon name={tool.icon} size={22} />
            </div>
            <EngineBadge engine={tool.engine} />
          </div>

          <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.45rem)', marginBottom: '0.55rem' }}>
            {tool.name}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.03rem', maxWidth: '760px' }}>
            {tool.description}
          </p>
        </header>

        <section className="tool-workspace card" aria-label={`${tool.name} workspace`}>
          {children}
        </section>

        <section
          className="tool-stack"
          style={{ marginBottom: 'var(--space-10)' }}
          aria-label="Privacy and usage notices"
        >
          <div className="info-banner">
            <Lock size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <strong>Privacy guarantee:</strong> Your file or text never leaves your device. All
              processing runs locally inside your browser session with zero server uploads.
            </div>
          </div>

          {tool.engine === 'ffmpeg' && (
            <div className="warning-banner">
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <div>
                <strong>Media &amp; rights notice:</strong> Convert only files you own or have
                permission to convert. FFmpeg.wasm runs single-threaded in browser memory—recommended
                maximum file size is <strong>500 MB</strong> on desktop Chrome/Edge (mobile memory
                limits are lower).
              </div>
            </div>
          )}

          {tool.engine === 'template' && (
            <div className="info-banner">
              <div>
                <strong>Transparency note:</strong> This generator is <strong>Template-based</strong>{' '}
                (combining your inputs with curated patterns and seeded shuffling), not an AI model.
              </div>
            </div>
          )}

          {tool.engine === 'rule-based' && (
            <div className="info-banner">
              <div>
                <strong>Transparency note:</strong> This tool uses a deterministic{' '}
                <strong>Rule-based</strong> algorithm directly in your browser—no generative AI API
                is called and no facts are invented.
              </div>
            </div>
          )}
        </section>

        <section className="card" style={{ marginBottom: 'var(--space-8)' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
            How to Use {tool.name}
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.72 }}>{tool.howTo}</p>
        </section>

        {tool.faq?.length > 0 && (
          <section style={{ marginBottom: 'var(--space-10)' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
              Frequently Asked Questions
            </h2>
            <div className="faq-list">
              {tool.faq.map((item, idx) => (
                <details key={idx} className="faq-item" open={idx === 0}>
                  <summary>
                    <span>{item.q}</span>
                    <ChevronDown size={17} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {relatedTools.length > 0 && (
          <section style={{ marginBottom: 'var(--space-8)' }}>
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <h2 className="section-title" style={{ fontSize: '1.35rem' }}>
                Related Tools
              </h2>
              <Link
                to={`/category/${tool.category}`}
                style={{ color: 'var(--color-secondary-bright)', fontSize: '0.9rem', fontWeight: 600 }}
              >
                View all {category?.shortName} tools →
              </Link>
            </div>
            <div className="grid-cards">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.slug} tool={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

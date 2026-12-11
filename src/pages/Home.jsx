import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Lock, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import SearchBox from '../components/SearchBox';
import SeoHead from '../components/SeoHead';
import ToolCard from '../components/ToolCard';
import { categories } from '../data/categories';
import { getToolsByCategory, tools } from '../data/tools';

export default function Home() {
  const popularTools = tools.filter((t) => t.popular);

  return (
    <>
      <SeoHead
        title="TOOLVISH — Create. Convert. Optimize. Grow."
        description="30 free, privacy-first browser tools across YouTube, Video, Audio, Image, SEO, Social, Writing, and Utilities. Processed locally — files never leave your device."
        path="/"
      />

      <section className="hero">
        <div className="container">
          <div className="hero-eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            <span>30 Browser Tools • 8 Categories • Zero Server Uploads</span>
          </div>

          <h1 className="hero-title">
            Create. Convert. <span className="brand-text-accent">Optimize. Grow.</span>
          </h1>

          <p className="hero-subtitle">
            Fast creator generators, FFmpeg.wasm video &amp; audio converters, off-thread image
            optimizers, and SEO utilities that run right inside your browser tab.
          </p>

          <div className="hero-search">
            <SearchBox
              variant="hero"
              placeholder="Search tools (e.g. Video to MP3, Image Compressor, Word Counter)..."
            />
          </div>

          <div className="hero-trust-row">
            <span className="hero-trust-item">
              <Lock size={15} style={{ color: 'var(--color-success)' }} aria-hidden="true" />
              Files never leave your device
            </span>
            <span className="hero-trust-item">
              <Zap size={15} style={{ color: 'var(--color-secondary-bright)' }} aria-hidden="true" />
              Instant client-side &amp; Web Worker execution
            </span>
            <span className="hero-trust-item">
              <ShieldCheck size={15} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
              Honest Template &amp; Rule-Based labels
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Explore by Category</h2>
              <p className="section-subtitle">
                Everything you need across media conversion, creator ideation, SEO, and text utilities.
              </p>
            </div>
            <Link to="/tools" className="btn btn-secondary btn-sm">
              Browse all {tools.length} tools <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-categories">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                toolCount={getToolsByCategory(cat.slug).length}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Popular Tools</h2>
              <p className="section-subtitle">
                Jump straight into our most-used browser utilities—no sign-up required.
              </p>
            </div>
            <Link to="/tools" className="btn btn-primary btn-sm">
              View All Tools <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-cards">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Built for Privacy, Speed, and Honesty</h2>
              <p className="section-subtitle">
                No hidden uploads, no fake AI badges, and no bloated popups.
              </p>
            </div>
          </div>

          <div className="grid-cards">
            <div className="card">
              <div className="icon-box icon-box--cyan" style={{ marginBottom: '0.9rem' }}>
                <Lock size={20} />
              </div>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>Client-Side Processing</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Image compression runs in Web Workers with OffscreenCanvas, and media conversion uses
                single-threaded FFmpeg.wasm right in your browser memory.
              </p>
            </div>

            <div className="card">
              <div className="icon-box" style={{ marginBottom: '0.9rem' }}>
                <ShieldCheck size={20} />
              </div>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>No Fake AI Claims</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Template-based generators and rule-based text tools are clearly labelled as such, so
                you always know how your results are produced.
              </p>
            </div>

            <div className="card">
              <div className="icon-box icon-box--cyan" style={{ marginBottom: '0.9rem' }}>
                <Cpu size={20} />
              </div>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>Respecting Creator Rights</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Audio and video converters work strictly on files you upload from your own device—never
                bypassing platform restrictions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

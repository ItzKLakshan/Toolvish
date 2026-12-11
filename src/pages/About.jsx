import { Link } from 'react-router-dom';
import { Lock, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function About() {
  return (
    <>
      <SeoHead
        title="About TOOLVISH"
        description="Learn how Toolvish delivers 30+ fast, honest, privacy-first browser utilities with zero file uploads."
        path="/about"
      />

      <div className="container" style={{ paddingTop: 'var(--space-8)', maxWidth: '880px' }}>
        <span className="badge badge-violet" style={{ marginBottom: '0.85rem' }}>
          About TOOLVISH
        </span>
        <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)', marginBottom: '0.75rem' }}>
          Create. Convert. Optimize. Grow.
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.08rem', marginBottom: 'var(--space-8)' }}>
          Toolvish is a collection of 30 practical browser tools built for creators, writers,
          developers, and marketers who want quick results without uploading private files or
          navigating deceptive popups.
        </p>

        <div className="tool-stack">
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.6rem' }}>
              <Lock size={20} style={{ color: 'var(--color-success)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.2rem' }}>Client-Side by Default</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Every converter, compressor, inspector, and text utility executes directly inside your
              browser using Web Workers, Canvas / OffscreenCanvas, Web Audio API, and single-threaded
              FFmpeg.wasm. Your files stay in your device memory.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.6rem' }}>
              <Sparkles size={20} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.2rem' }}>Radical Honesty About Engines</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              We never slap an "AI" label on template generators or rule-based text utilities. Every
              tool displays an accurate engine badge—100% Client-Side, FFmpeg.wasm, Template-Based,
              or Rule-Based—so you always know what runs under the hood.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.6rem' }}>
              <ShieldCheck size={20} style={{ color: 'var(--color-secondary-bright)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.2rem' }}>Respecting Creator &amp; Copyright Rules</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Our audio and video converters operate strictly on local files you upload and own or
              have permission to convert. Toolvish does not scrape or bypass third-party platform
              restrictions.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.6rem' }}>
              <Zap size={20} style={{ color: 'var(--color-warning)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.2rem' }}>Dedicated Pages, Zero Clutter</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Every utility lives at its own clean, bookmarkable URL with clear usage instructions,
              FAQs, and keyboard-accessible controls.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 'var(--space-8)', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/tools" className="btn btn-primary">
            Browse All 30 Tools
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Get in Touch
          </Link>
        </div>
      </div>
    </>
  );
}

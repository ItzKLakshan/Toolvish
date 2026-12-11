import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { categories } from '../data/categories';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: '0.8rem' }}>
              <span className="brand-mark" aria-hidden="true">
                <Sparkles size={18} />
              </span>
              <span>
                TOOL<span className="brand-text-accent">VISH</span>
              </span>
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '300px', marginTop: '0.5rem' }}>
              Create. Convert. Optimize. Grow. Fast, privacy-first browser utilities that process your files and text locally on your device.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                marginTop: '1rem',
                fontSize: '0.82rem',
                color: 'var(--color-success)',
              }}
            >
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Files never leave your browser</span>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Categories</h3>
            <ul className="footer-links">
              {categories.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/category/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">More Tools</h3>
            <ul className="footer-links">
              {categories.slice(4).map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/category/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Company & Legal</h3>
            <ul className="footer-links">
              <li>
                <Link to="/tools">All 30 Tools</Link>
              </li>
              <li>
                <Link to="/blog">Blog & Guides</Link>
              </li>
              <li>
                <Link to="/about">About Toolvish</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms of Service</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} TOOLVISH. Built client-side for speed and privacy.</span>
          <span>No tracking uploads • Convert only files you own or have permission to convert.</span>
        </div>
      </div>
    </footer>
  );
}

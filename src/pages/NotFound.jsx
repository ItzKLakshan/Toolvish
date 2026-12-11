import { Link } from 'react-router-dom';
import SearchBox from '../components/SearchBox';
import SeoHead from '../components/SeoHead';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404)"
        description="The requested tool or page could not be found on Toolvish."
        path="/404"
      />
      <div className="container" style={{ paddingTop: 'var(--space-16)', textAlign: 'center' }}>
        <span className="badge badge-violet" style={{ marginBottom: '1rem' }}>
          404 • Not Found
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.75rem' }}>
          We couldn’t find that page
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto 1.75rem' }}>
          The URL may have changed or been mistyped. Search for a tool below or head back to the
          full 30-tool directory.
        </p>
        <div style={{ maxWidth: '480px', margin: '0 auto 1.75rem' }}>
          <SearchBox variant="hero" placeholder="Search for a tool..." />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link to="/tools" className="btn btn-secondary">
            Browse All Tools
          </Link>
        </div>
      </div>
    </>
  );
}

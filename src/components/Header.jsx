import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';
import SearchBox from './SearchBox';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span>
            TOOL<span className="brand-text-accent">VISH</span>
          </span>
        </Link>

        <div className="header-search-wrap">
          <SearchBox variant="header" enableShortcut />
        </div>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/tools" className="nav-link" onClick={() => setMenuOpen(false)}>
            All Tools
          </NavLink>
          <NavLink to="/category/youtube" className="nav-link" onClick={() => setMenuOpen(false)}>
            YouTube
          </NavLink>
          <NavLink to="/category/video" className="nav-link" onClick={() => setMenuOpen(false)}>
            Media
          </NavLink>
          <NavLink to="/category/image" className="nav-link" onClick={() => setMenuOpen(false)}>
            Image
          </NavLink>
          <NavLink to="/blog" className="nav-link" onClick={() => setMenuOpen(false)}>
            Blog
          </NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

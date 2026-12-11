import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { searchTools } from '../data/tools';
import { categoriesBySlug } from '../data/categories';
import { useDebounce } from '../hooks/useDebounce';
import Icon from './Icon';

export default function SearchBox({
  variant = 'header',
  placeholder = 'Search 30+ tools (Ctrl+K)...',
  enableShortcut = false,
  onSelect,
}) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(query, 120);
  const inputRef = useRef(null);
  const wrapRef = useRef(null);
  const navigate = useNavigate();

  const matches = debounced.trim() ? searchTools(debounced).slice(0, 8) : [];

  useEffect(() => {
    if (!enableShortcut) return undefined;
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableShortcut]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (matches.length > 0) {
      navigate(`/tools/${matches[0].slug}`);
      setOpen(false);
      setQuery('');
      onSelect?.();
    } else if (query.trim()) {
      navigate(`/tools?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
      onSelect?.();
    }
  };

  return (
    <div className="search-box" ref={wrapRef}>
      <form onSubmit={handleSubmit} role="search">
        <div className="search-input-wrap">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder={placeholder}
            aria-label="Search tools"
            className={`search-input ${variant === 'hero' ? 'search-input--lg' : ''}`}
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              style={{
                position: 'absolute',
                right: '0.75rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <X size={15} />
            </button>
          ) : (
            enableShortcut && <span className="search-kbd">Ctrl K</span>
          )}
        </div>
      </form>

      {open && debounced.trim().length > 0 && (
        <div className="search-dropdown" role="listbox" aria-label="Search results">
          {matches.length > 0 ? (
            matches.map((tool) => {
              const cat = categoriesBySlug[tool.category];
              return (
                <Link
                  key={tool.slug}
                  to={`/tools/${tool.slug}`}
                  className="search-dropdown-item"
                  onClick={() => {
                    setOpen(false);
                    setQuery('');
                    onSelect?.();
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                    <div className="icon-box" style={{ width: '34px', height: '34px' }}>
                      <Icon name={tool.icon} size={16} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{tool.name}</div>
                      <div
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--text-muted)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {tool.description}
                      </div>
                    </div>
                  </div>
                  <span className="badge badge-violet" style={{ flexShrink: 0 }}>
                    {cat?.shortName || tool.category}
                  </span>
                </Link>
              );
            })
          ) : (
            <div className="search-dropdown-empty">
              No tools matched "{debounced}". Try{' '}
              <Link
                to="/tools"
                style={{ color: 'var(--color-secondary-bright)', textDecoration: 'underline' }}
                onClick={() => setOpen(false)}
              >
                browsing all 30 tools
              </Link>
              .
            </div>
          )}
        </div>
      )}
    </div>
  );
}

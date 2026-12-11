import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ToolCard from '../components/ToolCard';
import { categories } from '../data/categories';
import { tools } from '../data/tools';

export default function AllTools() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedEngine, setSelectedEngine] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;
      if (selectedEngine !== 'all' && tool.engine !== selectedEngine) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory, selectedEngine]);

  const handleQueryChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <>
      <SeoHead
        title="All 30 Free Browser Tools"
        description="Browse all 30 Toolvish utilities across YouTube, Video, Audio, Writing, Social Media, SEO, Image, and Text Utilities."
        path="/tools"
      />

      <div className="container" style={{ paddingTop: 'var(--space-8)' }}>
        <header style={{ marginBottom: 'var(--space-6)' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)', marginBottom: '0.5rem' }}>
            All Tools Directory ({tools.length})
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '680px' }}>
            Filter by category, processing engine, or keyword. Every tool runs directly in your browser.
          </p>
        </header>

        <div className="card tool-stack" style={{ marginBottom: 'var(--space-8)' }}>
          <div className="search-input-wrap">
            <Search size={17} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              className="search-input"
              placeholder="Filter tools by name or keyword..."
              aria-label="Filter tools"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
            />
          </div>

          <div className="field">
            <span className="field-label">Category</span>
            <div className="pill-tabs">
              <button
                type="button"
                className={`pill-tab ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All ({tools.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  className={`pill-tab ${selectedCategory === cat.slug ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.slug)}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="field-label">Engine Type</span>
            <div className="pill-tabs">
              {[
                { id: 'all', label: 'All Engines' },
                { id: 'client', label: 'Client-Side Logic & Canvas' },
                { id: 'ffmpeg', label: 'FFmpeg.wasm Media' },
                { id: 'template', label: 'Template-Based' },
                { id: 'rule-based', label: 'Rule-Based Text' },
              ].map((eng) => (
                <button
                  key={eng.id}
                  type="button"
                  className={`pill-tab ${selectedEngine === eng.id ? 'active' : ''}`}
                  onClick={() => setSelectedEngine(eng.id)}
                >
                  {eng.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Showing {filtered.length} of {tools.length} tools
        </div>

        {filtered.length > 0 ? (
          <div className="grid-cards">
            {filtered.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-10)' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              No tools match your current filters.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                handleQueryChange('');
                setSelectedCategory('all');
                setSelectedEngine('all');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}

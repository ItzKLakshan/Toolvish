import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Icon from '../components/Icon';
import SeoHead from '../components/SeoHead';
import ToolCard from '../components/ToolCard';
import { categories, categoriesBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { buildBreadcrumbJsonLd } from '../utils/seo';
import NotFound from './NotFound';

export default function Category() {
  const { slug } = useParams();
  const category = categoriesBySlug[slug];

  if (!category) {
    return <NotFound />;
  }

  const categoryTools = getToolsByCategory(category.slug);
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'All Tools', path: '/tools' },
    { name: category.name, path: `/category/${category.slug}` },
  ]);

  return (
    <>
      <SeoHead
        title={`${category.name} (${categoryTools.length} Free Tools)`}
        description={category.description}
        path={`/category/${category.slug}`}
        jsonLd={breadcrumb}
      />

      <div className="container" style={{ paddingTop: 'var(--space-6)' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/tools">All Tools</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{category.name}</span>
        </nav>

        <header style={{ marginBottom: 'var(--space-8)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
            <div className={`icon-box ${category.accent === 'cyan' ? 'icon-box--cyan' : ''}`}>
              <Icon name={category.icon} size={22} />
            </div>
            <span className="badge badge-violet">{categoryTools.length} tools</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', marginBottom: '0.5rem' }}>
            {category.name}
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '720px' }}>{category.description}</p>
        </header>

        <div className="grid-cards" style={{ marginBottom: 'var(--space-12)' }}>
          {categoryTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <section>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.9rem' }}>Other Categories</h2>
          <div className="pill-tabs">
            {categories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link key={c.slug} to={`/category/${c.slug}`} className="pill-tab">
                  {c.name}
                </Link>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}

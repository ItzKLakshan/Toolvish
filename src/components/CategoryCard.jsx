import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Icon from './Icon';

export default function CategoryCard({ category, toolCount = 0 }) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="card card-interactive"
      style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
        <div className={`icon-box ${category.accent === 'cyan' ? 'icon-box--cyan' : ''}`}>
          <Icon name={category.icon} size={21} />
        </div>
        <span className="badge badge-violet">
          {toolCount} {toolCount === 1 ? 'tool' : 'tools'}
        </span>
      </div>

      <div>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>{category.name}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
          {category.description}
        </p>
      </div>

      <div
        style={{
          marginTop: 'auto',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontSize: '0.84rem',
          fontWeight: 600,
          color: 'var(--color-secondary-bright)',
        }}
      >
        Explore {category.shortName} <ArrowRight size={14} aria-hidden="true" />
      </div>
    </Link>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categoriesBySlug } from '../data/categories';
import EngineBadge from './EngineBadge';
import Icon from './Icon';

export default function ToolCard({ tool }) {
  const category = categoriesBySlug[tool.category];

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="card card-interactive"
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.9rem',
          }}
        >
          <div className={`icon-box ${category?.accent === 'cyan' ? 'icon-box--cyan' : ''}`}>
            <Icon name={tool.icon} size={20} />
          </div>
          <EngineBadge engine={tool.engine} />
        </div>

        <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>{tool.name}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.55 }}>
          {tool.description}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.75rem',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.84rem',
          color: 'var(--color-secondary-bright)',
          fontWeight: 600,
        }}
      >
        <span>{category?.shortName || tool.category}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
          Open tool <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

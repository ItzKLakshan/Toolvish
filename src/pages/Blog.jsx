import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, ChevronRight, Clock } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import ToolCard from '../components/ToolCard';
import { blogPosts } from '../data/blog';
import { toolsBySlug } from '../data/tools';
import NotFound from './NotFound';

export default function Blog() {
  const { slug } = useParams();

  if (slug) {
    const post = blogPosts.find((p) => p.slug === slug);
    if (!post) return <NotFound />;

    const relatedTools = (post.relatedTools || []).map((s) => toolsBySlug[s]).filter(Boolean);

    return (
      <>
        <SeoHead
          title={post.title}
          description={post.excerpt}
          path={`/blog/${post.slug}`}
          type="article"
        />
        <div className="container" style={{ paddingTop: 'var(--space-6)', maxWidth: '820px' }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/blog">Blog</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span style={{ color: 'var(--text-primary)' }}>{post.category}</span>
          </nav>

          <article className="card" style={{ marginBottom: 'var(--space-10)' }}>
            <span className="badge badge-cyan" style={{ marginBottom: '0.9rem' }}>
              {post.category}
            </span>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', marginBottom: '0.85rem' }}>
              {post.title}
            </h1>
            <div style={{ display: 'flex', gap: '1.2rem', color: 'var(--text-muted)', fontSize: '0.86rem', marginBottom: 'var(--space-6)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={14} aria-hidden="true" /> {post.date}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={14} aria-hidden="true" /> {post.readTime}
              </span>
            </div>

            <div className="tool-stack" style={{ gap: '1.1rem', color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.75 }}>
              {post.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </article>

          {relatedTools.length > 0 && (
            <section style={{ marginBottom: 'var(--space-8)' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Try the Related Tools</h2>
              <div className="grid-cards">
                {relatedTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          )}

          <Link to="/blog" className="btn btn-secondary btn-sm">
            <ArrowLeft size={15} aria-hidden="true" />
            All Articles
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Blog & Creator Guides"
        description="Practical articles on client-side media tools, SEO pixel-width optimization, web image compression, and transparent creator workflows."
        path="/blog"
      />
      <div className="container" style={{ paddingTop: 'var(--space-8)' }}>
        <header style={{ marginBottom: 'var(--space-8)' }}>
          <h1 style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.5rem)', marginBottom: '0.5rem' }}>
            Blog &amp; Practical Guides
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '660px' }}>
            Playbooks on privacy-first browser tools, SEO snippet optimization, image performance,
            and creator workflows.
          </p>
        </header>

        <div className="grid-cards">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="card card-interactive"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                  <span className="badge badge-cyan">{post.category}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{post.readTime}</span>
                </div>
                <h2 style={{ fontSize: '1.12rem', marginBottom: '0.55rem' }}>{post.title}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.55 }}>
                  {post.excerpt}
                </p>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', paddingTop: '0.65rem', borderTop: '1px solid var(--border-subtle)' }}>
                Published {post.date}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

import { Suspense, lazy, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { toolsBySlug } from '../data/tools';
import ToolPageLayout from '../layouts/ToolPageLayout';
import NotFound from './NotFound';

export default function ToolPage() {
  const { slug } = useParams();
  const tool = toolsBySlug[slug];

  const LazyToolComponent = useMemo(() => {
    if (!tool) return null;
    return lazy(tool.component);
  }, [tool]);

  if (!tool || !LazyToolComponent) {
    return <NotFound />;
  }

  return (
    <ToolPageLayout tool={tool}>
      <Suspense
        fallback={
          <div style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Loading {tool.name}...
          </div>
        }
      >
        <LazyToolComponent />
      </Suspense>
    </ToolPageLayout>
  );
}

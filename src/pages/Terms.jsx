import SeoHead from '../components/SeoHead';

export default function Terms() {
  return (
    <>
      <SeoHead
        title="Terms of Service"
        description="Terms of use, media rights requirements, and disclaimers for Toolvish browser tools."
        path="/terms"
      />
      <div className="container" style={{ paddingTop: 'var(--space-8)', maxWidth: '820px' }}>
        <h1 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.4rem)', marginBottom: '0.5rem' }}>
          Terms of Service
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>
          Effective Date: December 2026
        </p>

        <div className="card tool-stack" style={{ gap: '1.25rem', color: 'var(--text-secondary)' }}>
          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              1. Acceptable Use &amp; Media Rights
            </h2>
            <p>
              You may use Toolvish media conversion and inspection tools strictly with files you own
              or have explicit legal permission to convert or edit. Do not use any utility to
              infringe copyrights or circumvent third-party platform restrictions.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              2. Browser Resource Limits
            </h2>
            <p>
              Because Toolvish tools run inside your browser tab, performance and maximum file sizes
              depend on your device hardware and available RAM. Always keep backups of original
              media and documents before editing or converting.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              3. Template &amp; Rule-Based Outputs
            </h2>
            <p>
              Template-based generators and rule-based text utilities are provided for brainstorming
              and formatting assistance. You are responsible for reviewing and verifying generated
              titles, descriptions, slugs, and formatted data before publishing.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              4. Warranty Disclaimer
            </h2>
            <p>
              Toolvish is provided "as is" without warranties of any kind. We continuously test our
              tools across modern browsers, though individual device capabilities may vary.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

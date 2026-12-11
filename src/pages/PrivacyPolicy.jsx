import SeoHead from '../components/SeoHead';

export default function PrivacyPolicy() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="How Toolvish handles your files, text inputs, and browser preferences with zero server uploads."
        path="/privacy-policy"
      />
      <div className="container" style={{ paddingTop: 'var(--space-8)', maxWidth: '820px' }}>
        <h1 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.4rem)', marginBottom: '0.5rem' }}>
          Privacy Policy
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>
          Effective Date: December 2026
        </p>

        <div className="card tool-stack" style={{ gap: '1.25rem', color: 'var(--text-secondary)' }}>
          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              1. Zero-Upload Client-Side Processing
            </h2>
            <p>
              All 30 launch tools on Toolvish operate directly inside your web browser. Audio files,
              video files, images, JSON payloads, and text entered into our utilities are processed
              locally in your device memory and are never uploaded to or stored on Toolvish servers.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              2. LocalStorage Preferences
            </h2>
            <p>
              Toolvish may use browser LocalStorage solely to remember basic interface preferences on
              your own device. We do not use LocalStorage to store uploaded media or personal text.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              3. Contact Form Submissions
            </h2>
            <p>
              If you choose to submit a message via the Contact page, the name, email, and message
              you enter are transmitted solely so we can respond to your inquiry or tool suggestion.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.18rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              4. Third-Party Assets
            </h2>
            <p>
              Media conversion tools lazily fetch the open-source FFmpeg.wasm core from a public CDN
              only when you open and run a video or audio tool. Standard CDN network requests do not
              include your local media files.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

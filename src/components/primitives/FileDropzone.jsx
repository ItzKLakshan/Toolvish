import { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';

export default function FileDropzone({
  accept,
  multiple = false,
  title = 'Drop your file here or click to browse',
  subtitle = 'Processed locally in your browser — files never leave your device.',
  onFiles,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length > 0) {
      onFiles(multiple ? files : [files[0]]);
    }
  };

  return (
    <div
      className={`dropzone ${dragging ? 'is-dragging' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={title}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = '';
        }}
      />
      <UploadCloud
        size={34}
        style={{ color: 'var(--color-secondary-bright)', marginBottom: '0.6rem' }}
        aria-hidden="true"
      />
      <p style={{ fontWeight: 600, fontFamily: 'var(--font-heading)', fontSize: '1.03rem' }}>
        {title}
      </p>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.35rem' }}>
        {subtitle}
      </p>
    </div>
  );
}

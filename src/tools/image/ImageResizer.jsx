import { useEffect, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { DownloadButton, ErrorMessage, FileDropzone } from '../../components/primitives';
import { formatBytes, stripExtension, validateFile } from '../../utils/file';
import {
  MAX_IMAGE_FILE_SIZE,
  processImageWithWorker,
  readImageDimensions,
} from '../../utils/imageProcessor';

const PRESETS = [
  { label: 'Full HD (1920×1080)', w: 1920, h: 1080 },
  { label: 'Open Graph (1200×630)', w: 1200, h: 630 },
  { label: 'Square (1080×1080)', w: 1080, h: 1080 },
  { label: 'Story / Reel (1080×1920)', w: 1080, h: 1920 },
  { label: 'Thumbnail (1280×720)', w: 1280, h: 720 },
];

const FORMAT_EXT = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
};

export default function ImageResizer() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [origDims, setOrigDims] = useState({ width: 0, height: 0 });
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(800);
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState('image/png');
  const [quality, setQuality] = useState(0.9);
  const [resultBlob, setResultBlob] = useState(null);
  const [resultUrl, setResultUrl] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [previewUrl, resultUrl]);

  const handleFiles = async ([selected]) => {
    setError(null);
    const check = validateFile(selected, {
      maxSizeBytes: MAX_IMAGE_FILE_SIZE,
      allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
      allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
    });
    if (!check.valid) {
      setError(check.error);
      return;
    }
    try {
      const dims = await readImageDimensions(selected);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setOrigDims(dims);
      setWidth(dims.width);
      setHeight(dims.height);
      setResultBlob(null);
      setResultUrl(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read image.');
    }
  };

  const handleWidthChange = (nextW) => {
    const val = Math.max(1, Math.min(8000, Number(nextW) || 1));
    setWidth(val);
    if (lockAspect && origDims.width > 0) {
      setHeight(Math.max(1, Math.round((val * origDims.height) / origDims.width)));
    }
  };

  const handleHeightChange = (nextH) => {
    const val = Math.max(1, Math.min(8000, Number(nextH) || 1));
    setHeight(val);
    if (lockAspect && origDims.height > 0) {
      setWidth(Math.max(1, Math.round((val * origDims.width) / origDims.height)));
    }
  };

  const applyPreset = (w, h) => {
    setLockAspect(false);
    setWidth(w);
    setHeight(h);
  };

  const resizeNow = async () => {
    if (!file) return;
    setError(null);
    setProcessing(true);
    try {
      const res = await processImageWithWorker({ file, width, height, format, quality });
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultBlob(res.blob);
      setResultUrl(URL.createObjectURL(res.blob));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resize image.');
    } finally {
      setProcessing(false);
    }
  };

  const ext = FORMAT_EXT[format] || 'png';

  return (
    <div className="tool-stack">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp,image/gif"
        title="Drop an image to resize or click to browse"
        subtitle="JPEG, PNG, WebP up to 25 MB. Resized off-thread in your browser."
        onFiles={handleFiles}
      />

      <ErrorMessage message={error} />

      {file && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">
                {origDims.width}×{origDims.height}
              </div>
              <div className="stat-label">Original Dimensions</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{formatBytes(file.size)}</div>
              <div className="stat-label">Original Size</div>
            </div>
            {resultBlob && (
              <div className="stat-card">
                <div className="stat-value">{formatBytes(resultBlob.size)}</div>
                <div className="stat-label">
                  Output ({width}×{height})
                </div>
              </div>
            )}
          </div>

          <div className="field">
            <span className="field-label">Quick Dimension Presets</span>
            <div className="pill-tabs">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className={`pill-tab ${width === p.w && height === p.h ? 'active' : ''}`}
                  onClick={() => applyPreset(p.w, p.h)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'flex-end' }}>
            <div className="field" style={{ flex: 1, minWidth: '130px' }}>
              <label htmlFor="resize-width" className="field-label">
                Width (px)
              </label>
              <input
                id="resize-width"
                type="number"
                min={1}
                max={8000}
                className="input"
                value={width}
                onChange={(e) => handleWidthChange(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              aria-pressed={lockAspect}
              onClick={() => setLockAspect((v) => !v)}
              title="Toggle aspect ratio lock"
            >
              {lockAspect ? <Lock size={16} aria-hidden="true" /> : <Unlock size={16} aria-hidden="true" />}
              {lockAspect ? 'Aspect Locked' : 'Unlocked'}
            </button>

            <div className="field" style={{ flex: 1, minWidth: '130px' }}>
              <label htmlFor="resize-height" className="field-label">
                Height (px)
              </label>
              <input
                id="resize-height"
                type="number"
                min={1}
                max={8000}
                className="input"
                value={height}
                onChange={(e) => handleHeightChange(e.target.value)}
              />
            </div>
          </div>

          <div className="tool-two-col">
            <div className="field">
              <label htmlFor="resize-format" className="field-label">
                Output Format
              </label>
              <select
                id="resize-format"
                className="select"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
              >
                <option value="image/png">PNG (Sharp UI / transparency)</option>
                <option value="image/jpeg">JPEG (Photos)</option>
                <option value="image/webp">WebP (Modern web)</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="resize-quality" className="field-label">
                Quality ({Math.round(quality * 100)}%)
              </label>
              <input
                id="resize-quality"
                type="range"
                min={0.2}
                max={1}
                step={0.05}
                disabled={format === 'image/png'}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" disabled={processing} onClick={resizeNow}>
              {processing ? 'Resizing...' : `Resize to ${width}×${height}`}
            </button>
            {resultBlob && (
              <DownloadButton
                blob={resultBlob}
                filename={`${stripExtension(file.name)}-${width}x${height}.${ext}`}
                label={`Download .${ext}`}
                className="btn btn-secondary"
              />
            )}
          </div>

          {(resultUrl || previewUrl) && (
            <div className="result-box">
              <div className="result-box-header">
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {resultUrl ? `Resized Preview (${width}×${height})` : 'Original Preview'}
                </span>
              </div>
              <img
                src={resultUrl || previewUrl}
                alt="Resized output preview"
                style={{ maxWidth: '100%', maxHeight: '340px', borderRadius: 'var(--radius-sm)', display: 'block' }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

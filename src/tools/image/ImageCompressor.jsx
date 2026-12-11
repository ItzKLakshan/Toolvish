import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { DownloadButton, ErrorMessage, FileDropzone, ProgressBar } from '../../components/primitives';
import { formatBytes, stripExtension, validateFile } from '../../utils/file';
import { MAX_IMAGE_FILE_SIZE, processImageWithWorker } from '../../utils/imageProcessor';

const FORMAT_EXT = {
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/png': 'png',
};

export default function ImageCompressor() {
  const [items, setItems] = useState([]); // { id, file, origUrl, outBlob, outUrl, width, height, status }
  const [format, setFormat] = useState('image/jpeg');
  const [quality, setQuality] = useState(0.8);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    return () => {
      items.forEach((item) => {
        if (item.origUrl) URL.revokeObjectURL(item.origUrl);
        if (item.outUrl) URL.revokeObjectURL(item.outUrl);
      });
    };
  }, [items]);

  const handleFiles = (files) => {
    setError(null);
    const validItems = [];
    for (const file of files.slice(0, 10)) {
      const check = validateFile(file, {
        maxSizeBytes: MAX_IMAGE_FILE_SIZE,
        allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'],
        allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'],
      });
      if (!check.valid) {
        setError(check.error);
        continue;
      }
      validItems.push({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
        file,
        origUrl: URL.createObjectURL(file),
        outBlob: null,
        outUrl: null,
        width: null,
        height: null,
        status: 'pending',
      });
    }
    if (validItems.length > 0) {
      setItems((prev) => [...prev, ...validItems].slice(0, 10));
    }
  };

  const compressAll = async () => {
    if (items.length === 0) return;
    setError(null);
    setProcessing(true);
    setProgress(0);

    const updated = [...items];
    for (let i = 0; i < updated.length; i++) {
      const current = updated[i];
      try {
        const res = await processImageWithWorker({
          file: current.file,
          format,
          quality,
        });
        if (current.outUrl) URL.revokeObjectURL(current.outUrl);
        updated[i] = {
          ...current,
          outBlob: res.blob,
          outUrl: URL.createObjectURL(res.blob),
          width: res.width,
          height: res.height,
          status: 'done',
        };
      } catch (err) {
        updated[i] = { ...current, status: 'error' };
        setError(err instanceof Error ? err.message : 'Compression failed on one or more images.');
      }
      setProgress(Math.round(((i + 1) / updated.length) * 100));
      setItems([...updated]);
    }

    setProcessing(false);
  };

  const removeItem = (id) => {
    setItems((prev) => {
      const target = prev.find((x) => x.id === id);
      if (target?.origUrl) URL.revokeObjectURL(target.origUrl);
      if (target?.outUrl) URL.revokeObjectURL(target.outUrl);
      return prev.filter((x) => x.id !== id);
    });
  };

  const totalOrig = items.reduce((acc, x) => acc + x.file.size, 0);
  const totalOut = items.reduce((acc, x) => acc + (x.outBlob ? x.outBlob.size : 0), 0);
  const totalSavedPct =
    totalOrig > 0 && totalOut > 0 ? Math.round(((totalOrig - totalOut) / totalOrig) * 100) : 0;

  return (
    <div className="tool-stack">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        title="Drop up to 10 images here or click to select"
        subtitle="Supports JPEG, PNG, WebP (max 25 MB per file). Processed in a Web Worker."
        onFiles={handleFiles}
      />

      <div className="tool-two-col">
        <div className="field">
          <label htmlFor="compress-format" className="field-label">
            Output Format
          </label>
          <select
            id="compress-format"
            className="select"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          >
            <option value="image/jpeg">JPEG (Best for photos; fills PNG transparency white)</option>
            <option value="image/webp">WebP (Smallest modern web format)</option>
            <option value="image/png">PNG (Lossless / keeps transparency)</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="compress-quality" className="field-label">
            <span>Compression Quality: {Math.round(quality * 100)}%</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
              {format === 'image/png' ? 'Lossless PNG ignores quality slider' : '75–85% recommended'}
            </span>
          </label>
          <input
            id="compress-quality"
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            disabled={format === 'image/png'}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
          />
        </div>
      </div>

      <ErrorMessage message={error} />

      {processing && <ProgressBar value={progress} label="Compressing images in Web Worker..." />}

      {items.length > 0 && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" disabled={processing} onClick={compressAll}>
                {processing ? 'Compressing...' : `Compress ${items.length} ${items.length === 1 ? 'Image' : 'Images'}`}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                disabled={processing}
                onClick={() => {
                  items.forEach((it) => {
                    if (it.origUrl) URL.revokeObjectURL(it.origUrl);
                    if (it.outUrl) URL.revokeObjectURL(it.outUrl);
                  });
                  setItems([]);
                }}
              >
                Clear All
              </button>
            </div>

            {totalOut > 0 && (
              <span className={`badge ${totalSavedPct >= 0 ? 'badge-green' : 'badge-amber'}`}>
                Total: {formatBytes(totalOrig)} → {formatBytes(totalOut)} ({totalSavedPct >= 0 ? `-${totalSavedPct}%` : `+${Math.abs(totalSavedPct)}%`})
              </span>
            )}
          </div>

          <div className="tool-stack" style={{ gap: '0.85rem' }}>
            {items.map((item) => {
              const savedPct =
                item.outBlob
                  ? Math.round(((item.file.size - item.outBlob.size) / item.file.size) * 100)
                  : null;
              const ext = FORMAT_EXT[format] || 'jpg';
              const outName = `${stripExtension(item.file.name)}-compressed.${ext}`;

              return (
                <div
                  key={item.id}
                  className="result-box"
                  style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', minWidth: 0 }}>
                    <img
                      src={item.outUrl || item.origUrl}
                      alt={item.file.name}
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'cover',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '300px' }}>
                        {item.file.name}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        Before: {formatBytes(item.file.size)}
                        {item.outBlob && (
                          <>
                            {' '}• After: <strong>{formatBytes(item.outBlob.size)}</strong>{' '}
                            <span style={{ color: savedPct >= 0 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                              ({savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`})
                            </span>
                            {item.width ? ` • ${item.width}×${item.height}` : ''}
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {item.outBlob && (
                      <DownloadButton
                        blob={item.outBlob}
                        filename={outName}
                        label={`Download .${ext}`}
                        className="btn btn-primary btn-sm"
                      />
                    )}
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-label={`Remove ${item.file.name}`}
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

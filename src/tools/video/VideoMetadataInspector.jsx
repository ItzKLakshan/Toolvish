import { useState } from 'react';
import { CopyButton, ErrorMessage, FileDropzone } from '../../components/primitives';
import { RECOMMENDED_MAX_MEDIA_BYTES, useFFmpeg } from '../../hooks/useFFmpeg';
import { formatBytes, validateFile } from '../../utils/file';
import { formatDurationCompact } from '../../utils/text';

function computeAspectRatio(w, h) {
  if (!w || !h) return 'Unknown';
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const d = gcd(w, h);
  return `${w / d}:${h / d}`;
}

export default function VideoMetadataInspector() {
  const [file, setFile] = useState(null);
  const [meta, setMeta] = useState(null);
  const [probeLines, setProbeLines] = useState([]);
  const [localError, setLocalError] = useState(null);
  const { status, error: ffmpegError, probe } = useFFmpeg();

  const handleFiles = ([selected]) => {
    setLocalError(null);
    setProbeLines([]);
    const check = validateFile(selected, {
      maxSizeBytes: RECOMMENDED_MAX_MEDIA_BYTES,
      allowedTypes: ['video/*'],
      allowedExtensions: ['.mp4', '.mov', '.webm', '.mkv', '.avi', '.m4v'],
    });
    if (!check.valid) {
      setLocalError(check.error);
      return;
    }

    setFile(selected);
    const url = URL.createObjectURL(selected);
    const video = document.createElement('video');
    video.preload = 'metadata';

    video.onloadedmetadata = () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const width = video.videoWidth || 0;
      const height = video.videoHeight || 0;
      const estBitrateKbps = duration > 0 ? Math.round((selected.size * 8) / duration / 1000) : 0;

      setMeta({
        fileName: selected.name,
        fileSize: formatBytes(selected.size),
        rawBytes: selected.size,
        mimeType: selected.type || 'Unknown container',
        lastModified: new Date(selected.lastModified).toISOString(),
        width,
        height,
        resolution: width && height ? `${width} × ${height}` : 'Unreadable in native tag',
        aspectRatio: computeAspectRatio(width, height),
        durationSeconds: Number(duration.toFixed(2)),
        durationLabel: formatDurationCompact(Math.round(duration)),
        estimatedBitrate: estBitrateKbps ? `${estBitrateKbps.toLocaleString()} kbps` : 'N/A',
      });
      URL.revokeObjectURL(url);
    };

    video.onerror = () => {
      URL.revokeObjectURL(url);
      setMeta({
        fileName: selected.name,
        fileSize: formatBytes(selected.size),
        rawBytes: selected.size,
        mimeType: selected.type || 'Unknown container',
        lastModified: new Date(selected.lastModified).toISOString(),
        width: 0,
        height: 0,
        resolution: 'Use Deep FFmpeg Probe for MKV/AVI codecs',
        aspectRatio: 'N/A',
        durationSeconds: 0,
        durationLabel: 'N/A',
        estimatedBitrate: 'N/A',
      });
    };

    video.src = url;
  };

  const runDeepProbe = async () => {
    if (!file) return;
    const lines = await probe(file);
    const filtered = lines.filter(
      (l) =>
        l.includes('Input #0') ||
        l.includes('Duration:') ||
        l.includes('Stream #0') ||
        l.includes('Video:') ||
        l.includes('Audio:')
    );
    setProbeLines(filtered.length > 0 ? filtered : lines.slice(-20));
  };

  const busy = status === 'loading' || status === 'running';

  return (
    <div className="tool-stack">
      <FileDropzone
        accept="video/*"
        title="Drop a video file to inspect metadata (read-only)"
        subtitle="Instant resolution, aspect ratio, duration, and optional FFmpeg stream probe."
        onFiles={handleFiles}
      />

      <ErrorMessage message={localError || ffmpegError} />

      {meta && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{meta.resolution}</div>
              <div className="stat-label">Resolution</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.aspectRatio}</div>
              <div className="stat-label">Aspect Ratio</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.durationLabel}</div>
              <div className="stat-label">Duration</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.fileSize}</div>
              <div className="stat-label">File Size</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.estimatedBitrate}</div>
              <div className="stat-label">Est. Overall Bitrate</div>
            </div>
            <div className="stat-card">
              <div className="stat-value" style={{ fontSize: '1rem' }}>{meta.mimeType}</div>
              <div className="stat-label">Container Type</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" disabled={busy} onClick={runDeepProbe}>
              {status === 'loading'
                ? 'Loading FFmpeg.wasm...'
                : status === 'running'
                  ? 'Probing Streams...'
                  : 'Run Deep FFmpeg Stream Probe'}
            </button>
            <CopyButton text={JSON.stringify({ ...meta, streamProbe: probeLines }, null, 2)} label="Copy JSON Report" className="btn btn-secondary" />
          </div>

          {probeLines.length > 0 && (
            <div className="result-box">
              <div className="result-box-header">
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  FFmpeg Container &amp; Codec Stream Summary
                </span>
                <CopyButton text={probeLines.join('\n')} />
              </div>
              <pre className="result-pre">{probeLines.join('\n')}</pre>
            </div>
          )}
        </>
      )}
    </div>
  );
}

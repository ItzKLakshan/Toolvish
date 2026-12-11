import { useEffect, useRef, useState } from 'react';
import { CopyButton, ErrorMessage, FileDropzone } from '../../components/primitives';
import { RECOMMENDED_MAX_MEDIA_BYTES, useFFmpeg } from '../../hooks/useFFmpeg';
import { formatBytes, validateFile } from '../../utils/file';
import { formatDurationCompact } from '../../utils/text';

export default function AudioInspector() {
  const [file, setFile] = useState(null);
  const [meta, setMeta] = useState(null);
  const [peaks, setPeaks] = useState([]);
  const [probeLines, setProbeLines] = useState([]);
  const [localError, setLocalError] = useState(null);
  const canvasRef = useRef(null);
  const { status, error: ffmpegError, probe } = useFFmpeg();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || peaks.length === 0) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0b0e1e';
    ctx.fillRect(0, 0, w, h);

    const barW = w / peaks.length;
    peaks.forEach((amp, i) => {
      ctx.fillStyle = amp > 0.98 ? '#f87171' : '#8b5cf6';
      const barH = Math.max(4, amp * (h - 14));
      ctx.fillRect(i * barW, (h - barH) / 2, Math.max(1, barW - 1), barH);
    });
  }, [peaks]);

  const handleFiles = async ([selected]) => {
    setLocalError(null);
    setProbeLines([]);
    const check = validateFile(selected, {
      maxSizeBytes: RECOMMENDED_MAX_MEDIA_BYTES,
      allowedTypes: ['audio/*'],
      allowedExtensions: ['.mp3', '.wav', '.m4a', '.ogg', '.flac', '.aac', '.webm', '.aiff'],
    });
    if (!check.valid) {
      setLocalError(check.error);
      return;
    }

    setFile(selected);
    try {
      const buf = await selected.arrayBuffer();
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const decoded = await ctx.decodeAudioData(buf);
      await ctx.close();

      let maxAmp = 0;
      const ch0 = decoded.getChannelData(0);
      for (let i = 0; i < ch0.length; i += Math.max(1, Math.floor(ch0.length / 20000))) {
        const abs = Math.abs(ch0[i]);
        if (abs > maxAmp) maxAmp = abs;
      }
      const peakDb = maxAmp > 0 ? (20 * Math.log10(maxAmp)).toFixed(2) : '-Infinity';
      const estBitrate =
        decoded.duration > 0 ? Math.round((selected.size * 8) / decoded.duration / 1000) : 0;

      const bars = 120;
      const blockSize = Math.max(1, Math.floor(ch0.length / bars));
      const sampled = [];
      for (let i = 0; i < bars; i++) {
        let m = 0;
        const start = i * blockSize;
        for (let j = 0; j < blockSize && start + j < ch0.length; j += Math.max(1, Math.floor(blockSize / 20))) {
          const val = Math.abs(ch0[start + j]);
          if (val > m) m = val;
        }
        sampled.push(m);
      }
      setPeaks(sampled);

      setMeta({
        fileName: selected.name,
        fileSize: formatBytes(selected.size),
        mimeType: selected.type || 'Unknown audio format',
        durationSeconds: Number(decoded.duration.toFixed(2)),
        durationLabel: formatDurationCompact(Math.round(decoded.duration)),
        sampleRate: `${decoded.sampleRate.toLocaleString()} Hz`,
        channels: decoded.numberOfChannels === 1 ? '1 (Mono)' : `${decoded.numberOfChannels} (Stereo / Multi)`,
        peakDbfs: `${peakDb} dBFS`,
        estimatedBitrate: estBitrate ? `${estBitrate.toLocaleString()} kbps` : 'N/A',
      });
    } catch {
      setLocalError('Native Web Audio could not decode this container; try Run Deep FFmpeg Probe below.');
      setPeaks([]);
      setMeta({
        fileName: selected.name,
        fileSize: formatBytes(selected.size),
        mimeType: selected.type || 'Unknown audio format',
        durationSeconds: 0,
        durationLabel: 'N/A',
        sampleRate: 'N/A',
        channels: 'N/A',
        peakDbfs: 'N/A',
        estimatedBitrate: 'N/A',
      });
    }
  };

  const runDeepProbe = async () => {
    if (!file) return;
    const lines = await probe(file);
    const filtered = lines.filter(
      (l) => l.includes('Input #0') || l.includes('Duration:') || l.includes('Audio:') || l.includes('Stream #0')
    );
    setProbeLines(filtered.length > 0 ? filtered : lines.slice(-18));
  };

  const busy = status === 'loading' || status === 'running';

  return (
    <div className="tool-stack">
      <FileDropzone
        accept="audio/*"
        title="Drop an audio file to inspect technical properties (read-only)"
        subtitle="Instant sample rate, channels, peak dBFS, and waveform rendering."
        onFiles={handleFiles}
      />

      <ErrorMessage message={localError || ffmpegError} />

      {meta && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{meta.durationLabel}</div>
              <div className="stat-label">Duration</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.sampleRate}</div>
              <div className="stat-label">Sample Rate</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.channels}</div>
              <div className="stat-label">Channels</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.peakDbfs}</div>
              <div className="stat-label">Peak Amplitude</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.estimatedBitrate}</div>
              <div className="stat-label">Est. Bitrate</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{meta.fileSize}</div>
              <div className="stat-label">File Size</div>
            </div>
          </div>

          {peaks.length > 0 && (
            <div className="result-box">
              <div className="result-box-header">
                <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Amplitude Waveform (red bars indicate &gt;0.98 near-clipping peaks)
                </span>
              </div>
              <canvas
                ref={canvasRef}
                width={800}
                height={110}
                style={{ width: '100%', height: '110px', borderRadius: 'var(--radius-sm)', display: 'block' }}
              />
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" disabled={busy} onClick={runDeepProbe}>
              {status === 'loading'
                ? 'Loading FFmpeg.wasm...'
                : status === 'running'
                  ? 'Probing Stream...'
                  : 'Run Deep FFmpeg Probe'}
            </button>
            <CopyButton text={JSON.stringify({ ...meta, streamProbe: probeLines }, null, 2)} label="Copy JSON Report" className="btn btn-secondary" />
          </div>

          {probeLines.length > 0 && (
            <div className="result-box">
              <div className="result-box-header">
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  FFmpeg Audio Stream Details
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

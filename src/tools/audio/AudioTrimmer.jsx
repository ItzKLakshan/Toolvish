import { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { DownloadButton, ErrorMessage, FileDropzone, ProgressBar } from '../../components/primitives';
import { RECOMMENDED_MAX_MEDIA_BYTES, useFFmpeg } from '../../hooks/useFFmpeg';
import { formatBytes, stripExtension, validateFile } from '../../utils/file';

export default function AudioTrimmer() {
  const [file, setFile] = useState(null);
  const [duration, setDuration] = useState(0);
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(0);
  const [peaks, setPeaks] = useState([]);
  const [format, setFormat] = useState('mp3');
  const [playing, setPlaying] = useState(false);
  const [outputBlob, setOutputBlob] = useState(null);
  const [outputUrl, setOutputUrl] = useState(null);
  const [localError, setLocalError] = useState(null);

  const canvasRef = useRef(null);
  const audioBufferRef = useRef(null);
  const audioCtxRef = useRef(null);
  const sourceRef = useRef(null);

  const { status, progress, error: ffmpegError, run, cancel, setError } = useFFmpeg();

  useEffect(() => {
    return () => {
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      try {
        sourceRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [outputUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || peaks.length === 0 || duration <= 0) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0b0e1e';
    ctx.fillRect(0, 0, w, h);

    const startRatio = startSec / duration;
    const endRatio = endSec / duration;
    const selX = startRatio * w;
    const selW = Math.max(2, (endRatio - startRatio) * w);

    ctx.fillStyle = 'rgba(139, 92, 246, 0.18)';
    ctx.fillRect(selX, 0, selW, h);

    const barWidth = w / peaks.length;
    peaks.forEach((amp, i) => {
      const ratio = i / peaks.length;
      const inRange = ratio >= startRatio && ratio <= endRatio;
      ctx.fillStyle = inRange ? '#22d3ee' : 'rgba(148, 163, 184, 0.38)';
      const barH = Math.max(4, amp * (h - 16));
      ctx.fillRect(i * barWidth, (h - barH) / 2, Math.max(1, barWidth - 1), barH);
    });
  }, [peaks, startSec, endSec, duration]);

  const stopPreview = () => {
    try {
      sourceRef.current?.stop();
    } catch {
      // Ignore
    }
    sourceRef.current = null;
    setPlaying(false);
  };

  const handleFiles = async ([selected]) => {
    stopPreview();
    setLocalError(null);
    setError(null);
    const check = validateFile(selected, {
      maxSizeBytes: RECOMMENDED_MAX_MEDIA_BYTES,
      allowedTypes: ['audio/*'],
      allowedExtensions: ['.mp3', '.wav', '.m4a', '.ogg', '.flac', '.aac', '.webm'],
    });
    if (!check.valid) {
      setLocalError(check.error);
      return;
    }

    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setOutputBlob(null);
    setOutputUrl(null);
    setFile(selected);

    try {
      const arrayBuf = await selected.arrayBuffer();
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      audioCtxRef.current = ctx;
      const decoded = await ctx.decodeAudioData(arrayBuf);
      audioBufferRef.current = decoded;

      const dur = decoded.duration;
      setDuration(dur);
      setStartSec(0);
      setEndSec(Number(dur.toFixed(2)));

      const channel = decoded.getChannelData(0);
      const bars = 120;
      const blockSize = Math.max(1, Math.floor(channel.length / bars));
      const sampled = [];
      for (let i = 0; i < bars; i++) {
        let max = 0;
        const offset = i * blockSize;
        for (let j = 0; j < blockSize && offset + j < channel.length; j += Math.max(1, Math.floor(blockSize / 25))) {
          const val = Math.abs(channel[offset + j]);
          if (val > max) max = val;
        }
        sampled.push(max);
      }
      setPeaks(sampled);
    } catch {
      setLocalError('Could not render waveform preview in this browser, but FFmpeg trimming can still run if you enter seconds manually.');
    }
  };

  const togglePlaySelection = () => {
    if (playing) {
      stopPreview();
      return;
    }
    const buf = audioBufferRef.current;
    const ctx = audioCtxRef.current;
    if (!buf || !ctx || endSec <= startSec) return;

    if (ctx.state === 'suspended') ctx.resume();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.onended = () => setPlaying(false);
    sourceRef.current = src;
    setPlaying(true);
    src.start(0, startSec, Math.max(0.05, endSec - startSec));
  };

  const trimAudio = async () => {
    if (!file) return;
    if (endSec <= startSec) {
      setLocalError('End time must be greater than start time.');
      return;
    }
    setLocalError(null);
    const outName = format === 'wav' ? 'trimmed.wav' : 'trimmed.mp3';
    const codecArgs =
      format === 'wav'
        ? ['-c:a', 'pcm_s16le']
        : ['-c:a', 'libmp3lame', '-b:a', '192k'];

    try {
      const blob = await run({
        inputFile: file,
        outputName: outName,
        args: ['-ss', String(startSec), '-to', String(endSec), ...codecArgs],
        outputMime: format === 'wav' ? 'audio/wav' : 'audio/mpeg',
      });
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputBlob(blob);
      setOutputUrl(URL.createObjectURL(blob));
    } catch {
      // Handled by hook
    }
  };

  const busy = status === 'loading' || status === 'running';

  return (
    <div className="tool-stack">
      <FileDropzone
        accept="audio/*"
        title="Drop an audio track to visualize waveform and trim"
        subtitle="MP3, WAV, M4A, OGG, FLAC (max 500 MB recommended)."
        onFiles={handleFiles}
      />

      <ErrorMessage message={localError || ffmpegError} />

      {file && (
        <>
          {peaks.length > 0 && (
            <div className="result-box">
              <div className="result-box-header">
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Waveform Preview ({startSec.toFixed(1)}s → {endSec.toFixed(1)}s • Clip: {(endSec - startSec).toFixed(1)}s)
                </span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={togglePlaySelection}>
                  {playing ? <Square size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                  {playing ? 'Stop Preview' : 'Play Selection'}
                </button>
              </div>
              <canvas
                ref={canvasRef}
                width={800}
                height={130}
                style={{ width: '100%', height: '130px', borderRadius: 'var(--radius-sm)', display: 'block' }}
              />
            </div>
          )}

          <div className="tool-two-col">
            <div className="field">
              <label htmlFor="trim-start" className="field-label">
                Start Time (seconds): {startSec.toFixed(1)}s
              </label>
              <input
                id="trim-start"
                type="range"
                min={0}
                max={Math.max(0.1, duration - 0.1)}
                step={0.1}
                value={startSec}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setStartSec(val);
                  if (val >= endSec) setEndSec(Math.min(duration, val + 0.5));
                }}
              />
            </div>

            <div className="field">
              <label htmlFor="trim-end" className="field-label">
                End Time (seconds): {endSec.toFixed(1)}s
              </label>
              <input
                id="trim-end"
                type="range"
                min={0.1}
                max={Math.max(0.2, duration)}
                step={0.1}
                value={endSec}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setEndSec(val);
                  if (val <= startSec) setStartSec(Math.max(0, val - 0.5));
                }}
              />
            </div>
          </div>

          <div className="field" style={{ maxWidth: '280px' }}>
            <label htmlFor="trim-format" className="field-label">Output Format</label>
            <select id="trim-format" className="select" value={format} disabled={busy} onChange={(e) => setFormat(e.target.value)}>
              <option value="mp3">MP3 (192 kbps)</option>
              <option value="wav">WAV (Lossless PCM)</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" disabled={busy} onClick={trimAudio}>
              {status === 'loading'
                ? 'Loading FFmpeg.wasm...'
                : status === 'running'
                  ? 'Trimming Audio...'
                  : 'Trim & Export Clip'}
            </button>

            {busy && (
              <button type="button" className="btn btn-danger" onClick={cancel}>
                Cancel
              </button>
            )}
          </div>

          {busy && (
            <ProgressBar
              value={status === 'loading' ? 15 : progress}
              label={status === 'loading' ? 'Initializing FFmpeg.wasm...' : 'Trimming audio segment...'}
            />
          )}

          {outputUrl && outputBlob && (
            <div className="result-box tool-stack">
              <div className="result-box-header" style={{ marginBottom: 0 }}>
                <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>
                  Trimmed Clip Ready ({formatBytes(outputBlob.size)})
                </span>
                <DownloadButton
                  blob={outputBlob}
                  filename={`${stripExtension(file.name)}-trimmed.${format}`}
                  label={`Download .${format}`}
                  className="btn btn-primary btn-sm"
                />
              </div>
              <audio controls src={outputUrl} style={{ width: '100%' }} />
            </div>
          )}
        </>
      )}
    </div>
  );
}

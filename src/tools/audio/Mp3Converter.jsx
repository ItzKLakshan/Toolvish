import { useEffect, useState } from 'react';
import { DownloadButton, ErrorMessage, FileDropzone, ProgressBar } from '../../components/primitives';
import { RECOMMENDED_MAX_MEDIA_BYTES, useFFmpeg } from '../../hooks/useFFmpeg';
import { formatBytes, stripExtension, validateFile } from '../../utils/file';

export default function Mp3Converter() {
  const [file, setFile] = useState(null);
  const [bitrate, setBitrate] = useState('192k');
  const [sampleRate, setSampleRate] = useState('44100');
  const [outputBlob, setOutputBlob] = useState(null);
  const [outputUrl, setOutputUrl] = useState(null);
  const { status, progress, error, run, cancel, setError } = useFFmpeg();

  useEffect(() => {
    return () => {
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [outputUrl]);

  const handleFiles = ([selected]) => {
    setError(null);
    const check = validateFile(selected, {
      maxSizeBytes: RECOMMENDED_MAX_MEDIA_BYTES,
      allowedTypes: ['audio/*'],
      allowedExtensions: ['.wav', '.flac', '.m4a', '.aac', '.ogg', '.opus', '.webm', '.aiff', '.mp3'],
    });
    if (!check.valid) {
      setError(check.error);
      return;
    }
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setOutputBlob(null);
    setOutputUrl(null);
    setFile(selected);
  };

  const convert = async () => {
    if (!file) return;
    try {
      const blob = await run({
        inputFile: file,
        outputName: 'converted.mp3',
        args: ['-c:a', 'libmp3lame', '-b:a', bitrate, '-ar', sampleRate],
        outputMime: 'audio/mpeg',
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
        title="Drop an audio file here to convert to MP3"
        subtitle="Supports WAV, FLAC, M4A, AAC, OGG, AIFF, WebM (max 500 MB recommended)."
        onFiles={handleFiles}
      />

      {file && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value" style={{ fontSize: '1.05rem', wordBreak: 'break-word' }}>{file.name}</div>
            <div className="stat-label">Input Audio</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatBytes(file.size)}</div>
            <div className="stat-label">Original Size</div>
          </div>
          {outputBlob && (
            <div className="stat-card">
              <div className="stat-value">{formatBytes(outputBlob.size)}</div>
              <div className="stat-label">Converted MP3 Size</div>
            </div>
          )}
        </div>
      )}

      <div className="tool-two-col">
        <div className="field">
          <label htmlFor="mp3-conv-bitrate" className="field-label">Target Bitrate</label>
          <select
            id="mp3-conv-bitrate"
            className="select"
            value={bitrate}
            disabled={busy}
            onChange={(e) => setBitrate(e.target.value)}
          >
            <option value="128k">128 kbps (Compact Voice)</option>
            <option value="192k">192 kbps (Standard Stereo)</option>
            <option value="256k">256 kbps (High Quality)</option>
            <option value="320k">320 kbps (Maximum MP3)</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="mp3-conv-rate" className="field-label">Sample Rate</label>
          <select
            id="mp3-conv-rate"
            className="select"
            value={sampleRate}
            disabled={busy}
            onChange={(e) => setSampleRate(e.target.value)}
          >
            <option value="44100">44,100 Hz (Standard)</option>
            <option value="48000">48,000 Hz (Broadcast / Video)</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" disabled={!file || busy} onClick={convert}>
          {status === 'loading'
            ? 'Loading FFmpeg.wasm...'
            : status === 'running'
              ? 'Converting to MP3...'
              : 'Convert to MP3'}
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
          label={status === 'loading' ? 'Loading FFmpeg core...' : 'Encoding MP3 locally...'}
        />
      )}

      <ErrorMessage message={error} />

      {outputUrl && outputBlob && (
        <div className="result-box tool-stack">
          <div className="result-box-header" style={{ marginBottom: 0 }}>
            <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>MP3 Ready</span>
            <DownloadButton
              blob={outputBlob}
              filename={`${stripExtension(file.name)}.mp3`}
              label="Download .mp3"
              className="btn btn-primary btn-sm"
            />
          </div>
          <audio controls src={outputUrl} style={{ width: '100%' }} />
        </div>
      )}
    </div>
  );
}

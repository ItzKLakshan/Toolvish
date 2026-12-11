import { useEffect, useState } from 'react';
import { DownloadButton, ErrorMessage, FileDropzone, ProgressBar } from '../../components/primitives';
import { RECOMMENDED_MAX_MEDIA_BYTES, useFFmpeg } from '../../hooks/useFFmpeg';
import { formatBytes, stripExtension, validateFile } from '../../utils/file';

export default function VideoToWav() {
  const [file, setFile] = useState(null);
  const [sampleRate, setSampleRate] = useState('48000');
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
      allowedTypes: ['video/*'],
      allowedExtensions: ['.mp4', '.mov', '.webm', '.mkv', '.avi', '.m4v'],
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
        outputName: 'output.wav',
        args: ['-vn', '-c:a', 'pcm_s16le', '-ar', sampleRate, '-ac', '2'],
        outputMime: 'audio/wav',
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
        accept="video/*"
        title="Drop your video file here or click to select"
        subtitle="Extract uncompressed 16-bit PCM WAV locally (recommended max 500 MB)."
        onFiles={handleFiles}
      />

      {file && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value" style={{ fontSize: '1.05rem', wordBreak: 'break-word' }}>{file.name}</div>
            <div className="stat-label">Selected Video</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatBytes(file.size)}</div>
            <div className="stat-label">Input Size</div>
          </div>
          {outputBlob && (
            <div className="stat-card">
              <div className="stat-value">{formatBytes(outputBlob.size)}</div>
              <div className="stat-label">WAV Output Size</div>
            </div>
          )}
        </div>
      )}

      <div className="field" style={{ maxWidth: '320px' }}>
        <label htmlFor="v2wav-rate" className="field-label">Sample Rate</label>
        <select
          id="v2wav-rate"
          className="select"
          value={sampleRate}
          disabled={busy}
          onChange={(e) => setSampleRate(e.target.value)}
        >
          <option value="48000">48,000 Hz (Video Production Standard)</option>
          <option value="44100">44,100 Hz (CD / Music Standard)</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" disabled={!file || busy} onClick={convert}>
          {status === 'loading'
            ? 'Loading FFmpeg.wasm...'
            : status === 'running'
              ? 'Extracting WAV...'
              : 'Extract Lossless WAV'}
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
          label={status === 'loading' ? 'Initializing FFmpeg.wasm...' : 'Decoding uncompressed PCM WAV...'}
        />
      )}

      <ErrorMessage message={error} />

      {outputUrl && outputBlob && (
        <div className="result-box tool-stack">
          <div className="result-box-header" style={{ marginBottom: 0 }}>
            <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>WAV Ready</span>
            <DownloadButton
              blob={outputBlob}
              filename={`${stripExtension(file.name)}.wav`}
              label="Download .wav"
              className="btn btn-primary btn-sm"
            />
          </div>
          <audio controls src={outputUrl} style={{ width: '100%' }} />
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { DownloadButton, ErrorMessage, FileDropzone, ProgressBar } from '../../components/primitives';
import { RECOMMENDED_MAX_MEDIA_BYTES, useFFmpeg } from '../../hooks/useFFmpeg';
import { formatBytes, stripExtension, validateFile } from '../../utils/file';

export default function VideoToMp3() {
  const [file, setFile] = useState(null);
  const [bitrate, setBitrate] = useState('192k');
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
        outputName: 'output.mp3',
        args: ['-vn', '-c:a', 'libmp3lame', '-b:a', bitrate],
        outputMime: 'audio/mpeg',
      });
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      setOutputBlob(blob);
      setOutputUrl(URL.createObjectURL(blob));
    } catch {
      // Handled by hook state
    }
  };

  const busy = status === 'loading' || status === 'running';

  return (
    <div className="tool-stack">
      <FileDropzone
        accept="video/*"
        title="Drop your video file here or click to select"
        subtitle="MP4, MOV, WebM, MKV, AVI (recommended max 500 MB). Processed locally via FFmpeg.wasm."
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
            <div className="stat-label">Input File Size</div>
          </div>
          {outputBlob && (
            <div className="stat-card">
              <div className="stat-value">{formatBytes(outputBlob.size)}</div>
              <div className="stat-label">Extracted MP3 Size</div>
            </div>
          )}
        </div>
      )}

      <div className="field" style={{ maxWidth: '320px' }}>
        <label htmlFor="v2mp3-bitrate" className="field-label">MP3 Audio Bitrate</label>
        <select
          id="v2mp3-bitrate"
          className="select"
          value={bitrate}
          disabled={busy}
          onChange={(e) => setBitrate(e.target.value)}
        >
          <option value="128k">128 kbps (Speech / Podcasts)</option>
          <option value="192k">192 kbps (Balanced Quality)</option>
          <option value="320k">320 kbps (High Fidelity)</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" disabled={!file || busy} onClick={convert}>
          {status === 'loading'
            ? 'Loading FFmpeg.wasm (~25 MB)...'
            : status === 'running'
              ? 'Converting to MP3...'
              : 'Extract MP3 Audio'}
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
          label={status === 'loading' ? 'Initializing local FFmpeg core...' : 'Extracting MP3 track...'}
        />
      )}

      <ErrorMessage message={error} />

      {outputUrl && outputBlob && (
        <div className="result-box tool-stack">
          <div className="result-box-header" style={{ marginBottom: 0 }}>
            <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>
              MP3 Extraction Complete
            </span>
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

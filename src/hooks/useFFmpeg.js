import { useCallback, useEffect, useRef, useState } from 'react';

const CORE_BASE_URL = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm';

export const RECOMMENDED_MAX_MEDIA_BYTES = 500 * 1024 * 1024; // 500 MB

export function useFFmpeg() {
  const ffmpegRef = useRef(null);
  const cancelledRef = useRef(false);

  const [status, setStatus] = useState('idle'); // idle | loading | ready | running | error
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState(null);

  const terminateInstance = useCallback(() => {
    if (ffmpegRef.current) {
      try {
        ffmpegRef.current.terminate();
      } catch {
        // Ignore termination error
      }
      ffmpegRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      terminateInstance();
    };
  }, [terminateInstance]);

  const load = useCallback(async () => {
    if (ffmpegRef.current?.loaded) {
      setStatus('ready');
      return ffmpegRef.current;
    }

    setStatus('loading');
    setError(null);

    try {
      const [{ FFmpeg }, { toBlobURL }] = await Promise.all([
        import('@ffmpeg/ffmpeg'),
        import('@ffmpeg/util'),
      ]);

      const ffmpeg = new FFmpeg();
      ffmpeg.on('progress', ({ progress: p }) => {
        if (!cancelledRef.current && Number.isFinite(p)) {
          setProgress(Math.max(0, Math.min(100, Math.round(p * 100))));
        }
      });
      ffmpeg.on('log', ({ message }) => {
        if (message) {
          setLogs((prev) => [...prev.slice(-80), message]);
        }
      });

      const coreURL = await toBlobURL(`${CORE_BASE_URL}/ffmpeg-core.js`, 'text/javascript');
      const wasmURL = await toBlobURL(`${CORE_BASE_URL}/ffmpeg-core.wasm`, 'application/wasm');

      await ffmpeg.load({ coreURL, wasmURL });
      ffmpegRef.current = ffmpeg;
      setStatus('ready');
      return ffmpeg;
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Failed to load FFmpeg.wasm core. Check your network connection or try a desktop browser.';
      setError(msg);
      setStatus('error');
      throw new Error(msg);
    }
  }, []);

  const run = useCallback(
    async ({ inputFile, inputName, outputName, args, outputMime = 'application/octet-stream' }) => {
      cancelledRef.current = false;
      setError(null);
      setProgress(0);
      setLogs([]);

      const ffmpeg = await load();
      const { fetchFile } = await import('@ffmpeg/util');

      setStatus('running');
      const safeInput = inputName || `input_${Date.now()}_${inputFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const safeOutput = outputName;

      try {
        await ffmpeg.writeFile(safeInput, await fetchFile(inputFile));
        const exitCode = await ffmpeg.exec(['-i', safeInput, ...args, safeOutput]);

        if (cancelledRef.current) {
          throw new Error('Conversion was cancelled.');
        }
        if (exitCode !== 0) {
          throw new Error(`FFmpeg exited with code ${exitCode}. The input stream may be unsupported or corrupted.`);
        }

        const data = await ffmpeg.readFile(safeOutput);
        const blob = new Blob([data.buffer], { type: outputMime });

        setProgress(100);
        setStatus('ready');
        return blob;
      } catch (err) {
        if (!cancelledRef.current) {
          const msg = err instanceof Error ? err.message : 'Media processing failed.';
          setError(msg);
          setStatus('error');
        }
        throw err;
      } finally {
        try {
          await ffmpeg.deleteFile(safeInput);
        } catch {
          // Ignore cleanup error
        }
        try {
          await ffmpeg.deleteFile(safeOutput);
        } catch {
          // Ignore cleanup error
        }
      }
    },
    [load]
  );

  const probe = useCallback(
    async (inputFile) => {
      cancelledRef.current = false;
      setError(null);
      const collected = [];
      const ffmpeg = await load();
      const { fetchFile } = await import('@ffmpeg/util');

      const handler = ({ message }) => {
        if (message) collected.push(message);
      };
      ffmpeg.on('log', handler);
      const safeInput = `probe_${Date.now()}_${inputFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      setStatus('running');
      try {
        await ffmpeg.writeFile(safeInput, await fetchFile(inputFile));
        await ffmpeg.exec(['-i', safeInput, '-f', 'null', '-t', '0.1', '-']);
        setStatus('ready');
        return collected;
      } catch {
        setStatus('ready');
        return collected;
      } finally {
        try {
          ffmpeg.off('log', handler);
        } catch {
          // Ignore if off unavailable
        }
        try {
          await ffmpeg.deleteFile(safeInput);
        } catch {
          // Ignore cleanup error
        }
      }
    },
    [load]
  );

  const cancel = useCallback(() => {
    cancelledRef.current = true;
    terminateInstance();
    setStatus('idle');
    setProgress(0);
    setError('Operation cancelled by user.');
  }, [terminateInstance]);

  return {
    status,
    progress,
    logs,
    error,
    load,
    run,
    probe,
    cancel,
    setError,
  };
}

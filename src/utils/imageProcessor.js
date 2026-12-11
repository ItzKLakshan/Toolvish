export const MAX_IMAGE_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

export async function readImageDimensions(file) {
  if (typeof createImageBitmap !== 'undefined') {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const dims = { width: bitmap.width, height: bitmap.height };
    bitmap.close();
    return dims;
  }

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read image dimensions.'));
    };
    img.src = url;
  });
}

async function processOnMainThread({ file, width, height, format, quality }) {
  const bitmap =
    typeof createImageBitmap !== 'undefined'
      ? await createImageBitmap(file, { imageOrientation: 'from-image' })
      : null;

  let source = bitmap;
  let origWidth = bitmap?.width;
  let origHeight = bitmap?.height;

  if (!source) {
    source = await new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to decode image.'));
      };
      img.src = url;
    });
    origWidth = source.naturalWidth;
    origHeight = source.naturalHeight;
  }

  const targetWidth = width ? Math.max(1, Math.round(width)) : origWidth;
  const targetHeight = height ? Math.max(1, Math.round(height)) : origHeight;

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');

  if (format === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }
  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);
  bitmap?.close?.();

  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Canvas encoding returned an empty image.'))),
      format,
      format === 'image/png' ? undefined : Math.max(0.1, Math.min(1, quality))
    );
  });

  return { blob, width: targetWidth, height: targetHeight };
}

export async function processImageWithWorker({ file, width, height, format = 'image/jpeg', quality = 0.8 }) {
  const canUseWorker =
    typeof Worker !== 'undefined' &&
    typeof OffscreenCanvas !== 'undefined' &&
    typeof createImageBitmap !== 'undefined';

  if (!canUseWorker) {
    return processOnMainThread({ file, width, height, format, quality });
  }

  try {
    return await new Promise((resolve, reject) => {
      const worker = new Worker(new URL('../workers/image.worker.js', import.meta.url), {
        type: 'module',
      });
      const id = Math.random().toString(36).slice(2);

      worker.onmessage = (e) => {
        worker.terminate();
        if (e.data?.ok) {
          resolve({ blob: e.data.blob, width: e.data.width, height: e.data.height });
        } else {
          reject(new Error(e.data?.error || 'Image worker error'));
        }
      };

      worker.onerror = (err) => {
        worker.terminate();
        reject(new Error(err?.message || 'Image worker failed to start'));
      };

      worker.postMessage({ id, file, width, height, format, quality });
    });
  } catch {
    return processOnMainThread({ file, width, height, format, quality });
  }
}

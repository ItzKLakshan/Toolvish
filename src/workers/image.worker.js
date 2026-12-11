self.onmessage = async (event) => {
  const { id, file, width, height, format = 'image/jpeg', quality = 0.8 } = event.data;

  try {
    if (typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') {
      throw new Error('OffscreenCanvas is not supported in this worker environment.');
    }

    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const targetWidth = width ? Math.max(1, Math.round(width)) : bitmap.width;
    const targetHeight = height ? Math.max(1, Math.round(height)) : bitmap.height;

    const canvas = new OffscreenCanvas(targetWidth, targetHeight);
    const ctx = canvas.getContext('2d');

    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
    }

    ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
    bitmap.close();

    const blob = await canvas.convertToBlob({
      type: format,
      quality: format === 'image/png' ? undefined : Math.max(0.1, Math.min(1, quality)),
    });

    self.postMessage({
      id,
      ok: true,
      blob,
      width: targetWidth,
      height: targetHeight,
    });
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to process image in worker.',
    });
  }
};

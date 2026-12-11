export function formatBytes(bytes, decimals = 2) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function validateFile(file, { maxSizeBytes, allowedTypes = [], allowedExtensions = [] } = {}) {
  if (!file) return { valid: false, error: 'No file selected.' };

  if (maxSizeBytes && file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `File "${file.name}" (${formatBytes(file.size)}) exceeds the recommended limit of ${formatBytes(maxSizeBytes)}.`,
    };
  }

  if (allowedTypes.length > 0 || allowedExtensions.length > 0) {
    const ext = file.name.includes('.') ? `.${file.name.split('.').pop().toLowerCase()}` : '';
    const matchesMime = allowedTypes.some((prefix) =>
      prefix.endsWith('/*') ? file.type.startsWith(prefix.slice(0, -1)) : file.type === prefix
    );
    const matchesExt = allowedExtensions.includes(ext);

    if (!matchesMime && !matchesExt) {
      return {
        valid: false,
        error: `Unsupported file format for "${file.name}". Supported: ${allowedExtensions.join(', ') || allowedTypes.join(', ')}.`,
      };
    }
  }

  return { valid: true, error: null };
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadTextFile(text, filename, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: mimeType });
  downloadBlob(blob, filename);
}

export function stripExtension(filename) {
  const idx = filename.lastIndexOf('.');
  return idx > 0 ? filename.slice(0, idx) : filename;
}

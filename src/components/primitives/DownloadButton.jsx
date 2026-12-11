import { Download } from 'lucide-react';
import { downloadBlob, downloadTextFile } from '../../utils/file';

export default function DownloadButton({
  blob,
  text,
  filename = 'toolvish-output.txt',
  mimeType = 'text/plain;charset=utf-8',
  label = 'Download',
  className = 'btn btn-secondary btn-sm',
  disabled = false,
}) {
  const handleDownload = () => {
    if (blob) {
      downloadBlob(blob, filename);
    } else if (text) {
      downloadTextFile(text, filename, mimeType);
    }
  };

  return (
    <button
      type="button"
      className={className}
      disabled={disabled || (!blob && !text)}
      onClick={handleDownload}
    >
      <Download size={15} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

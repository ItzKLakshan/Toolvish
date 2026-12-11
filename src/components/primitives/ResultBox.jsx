import CopyButton from './CopyButton';
import DownloadButton from './DownloadButton';

export default function ResultBox({
  title = 'Output',
  value = '',
  filename = 'result.txt',
  showDownload = true,
  children,
}) {
  return (
    <div className="result-box">
      <div className="result-box-header">
        <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {title}
        </span>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <CopyButton text={value} />
          {showDownload && <DownloadButton text={value} filename={filename} label="Download .txt" />}
        </div>
      </div>
      {children || <pre className="result-pre">{value || 'Your output will appear here.'}</pre>}
    </div>
  );
}

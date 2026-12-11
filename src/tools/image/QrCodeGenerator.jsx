import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { DownloadButton, ErrorMessage, TextInput } from '../../components/primitives';

export default function QrCodeGenerator() {
  const [mode, setMode] = useState('url'); // url | wifi | email
  const [text, setText] = useState('https://toolvish.netlify.app');
  const [wifiSsid, setWifiSsid] = useState('StudioGuest');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiAuth, setWifiAuth] = useState('WPA');
  const [emailAddr, setEmailAddr] = useState('hello@example.com');
  const [emailSubj, setEmailSubj] = useState('Hello from QR');

  const [size, setSize] = useState(320);
  const [ecLevel, setEcLevel] = useState('M');
  const [fgColor, setFgColor] = useState('#0F1226');
  const [bgColor, setBgColor] = useState('#FFFFFF');

  const [pngUrl, setPngUrl] = useState('');
  const [svgMarkup, setSvgMarkup] = useState('');
  const [error, setError] = useState(null);

  const payload = useMemo(() => {
    if (mode === 'wifi') {
      if (!wifiSsid.trim()) return '';
      return `WIFI:T:${wifiAuth};S:${wifiSsid.trim()};P:${wifiPass};;`;
    }
    if (mode === 'email') {
      if (!emailAddr.trim()) return '';
      return `mailto:${emailAddr.trim()}?subject=${encodeURIComponent(emailSubj)}`;
    }
    return text;
  }, [mode, text, wifiSsid, wifiPass, wifiAuth, emailAddr, emailSubj]);

  useEffect(() => {
    let active = true;
    async function generate() {
      if (!payload.trim()) {
        setPngUrl('');
        setSvgMarkup('');
        setError('Enter content above to render a QR code.');
        return;
      }
      setError(null);
      try {
        const opts = {
          width: size,
          margin: 2,
          errorCorrectionLevel: ecLevel,
          color: { dark: fgColor, light: bgColor },
        };
        const [dataUrl, svg] = await Promise.all([
          QRCode.toDataURL(payload, opts),
          QRCode.toString(payload, { ...opts, type: 'svg' }),
        ]);
        if (active) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to encode this input into a QR code.');
        }
      }
    }
    generate();
    return () => {
      active = false;
    };
  }, [payload, size, ecLevel, fgColor, bgColor]);

  const downloadPng = () => {
    if (!pngUrl) return;
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `toolvish-qr-${size}px.png`;
    link.click();
  };

  return (
    <div className="tool-stack">
      <div className="pill-tabs">
        {[
          { id: 'url', label: 'URL / Text' },
          { id: 'wifi', label: 'Wi-Fi Network' },
          { id: 'email', label: 'Email Link' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            className={`pill-tab ${mode === m.id ? 'active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="tool-two-col">
        <div className="tool-stack">
          {mode === 'url' && (
            <TextInput
              id="qr-text"
              label="URL or Text Content"
              multiline
              rows={3}
              value={text}
              onChange={setText}
              placeholder="https://example.com"
            />
          )}

          {mode === 'wifi' && (
            <>
              <TextInput id="qr-ssid" label="Network Name (SSID)" value={wifiSsid} onChange={setWifiSsid} />
              <TextInput id="qr-pass" label="Password" value={wifiPass} onChange={setWifiPass} />
              <div className="field">
                <label htmlFor="qr-auth" className="field-label">Security</label>
                <select id="qr-auth" className="select" value={wifiAuth} onChange={(e) => setWifiAuth(e.target.value)}>
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None (Open)</option>
                </select>
              </div>
            </>
          )}

          {mode === 'email' && (
            <>
              <TextInput id="qr-email" label="Recipient Email" value={emailAddr} onChange={setEmailAddr} />
              <TextInput id="qr-subj" label="Subject" value={emailSubj} onChange={setEmailSubj} />
            </>
          )}

          <div className="tool-two-col">
            <div className="field">
              <label htmlFor="qr-size" className="field-label">PNG Size ({size}×{size}px)</label>
              <select id="qr-size" className="select" value={size} onChange={(e) => setSize(Number(e.target.value))}>
                <option value={256}>256 × 256 px</option>
                <option value={320}>320 × 320 px</option>
                <option value={512}>512 × 512 px</option>
                <option value={1024}>1024 × 1024 px</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="qr-ec" className="field-label">Error Correction</label>
              <select id="qr-ec" className="select" value={ecLevel} onChange={(e) => setEcLevel(e.target.value)}>
                <option value="L">L (7% recovery)</option>
                <option value="M">M (15% balanced)</option>
                <option value="Q">Q (25% quartile)</option>
                <option value="H">H (30% high resilience)</option>
              </select>
            </div>
          </div>

          <div className="tool-two-col">
            <div className="field">
              <label htmlFor="qr-fg" className="field-label">Foreground Color</label>
              <input id="qr-fg" type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} style={{ height: '42px', width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }} />
            </div>
            <div className="field">
              <label htmlFor="qr-bg" className="field-label">Background Color</label>
              <input id="qr-bg" type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} style={{ height: '42px', width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }} />
            </div>
          </div>
        </div>

        <div className="result-box" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
          <ErrorMessage message={error} />
          {pngUrl && (
            <>
              <div style={{ background: bgColor, padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                <img src={pngUrl} alt="Generated QR code" style={{ width: '220px', height: '220px', display: 'block' }} />
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary btn-sm" onClick={downloadPng}>
                  Download PNG
                </button>
                <DownloadButton
                  text={svgMarkup}
                  filename="toolvish-qr.svg"
                  mimeType="image/svg+xml;charset=utf-8"
                  label="Download SVG"
                  className="btn btn-secondary btn-sm"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

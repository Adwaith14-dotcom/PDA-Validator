import React, { useState } from 'react';
import axios from 'axios';
import ConfirmModal from './ConfirmModal';
import ValidationSummaryCard from './ValidationSummaryCard';
import PDATraceViewer from './PDATraceViewer';
import './ValidatorPanel.css';

function ValidatorPanel() {
  const [message, setMessage] = useState('');
  const [protocol, setProtocol] = useState('http');
  const [result, setResult] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingType, setLoadingType] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    setMessage(text);
    setResult(null);
    setRouteInfo(null);
  };

  const handleValidate = async () => {
    setLoading(true);
    setLoadingType('validate');
    try {
      const res = await axios.post('http://localhost:5000/validate', { message, protocol });
      setResult(res.data);
    } catch (err) {
      console.error('Validation error:', err);
      setResult({ error: 'Validation failed' });
    } finally {
      setLoading(false);
      setLoadingType(null);
    }
  };

  const handleRoute = async () => {
    setLoading(true);
    setLoadingType('route');
    try {
      const res = await axios.post('http://localhost:5000/route', { message });
      setRouteInfo(res.data);
    } catch (err) {
      console.error('Routing error:', err);
      setRouteInfo({ error: 'Routing failed' });
    } finally {
      setLoading(false);
      setLoadingType(null);
    }
  };

  const handleClear = () => setShowConfirm(true);
  const confirmClear = () => {
    setMessage('');
    setResult(null);
    setRouteInfo(null);
    setLoading(false);
    setLoadingType(null);
    setShowConfirm(false);
  };
  const cancelClear = () => setShowConfirm(false);

  const renderHeaderTable = (headers) => {
    if (!headers || Object.keys(headers).length === 0) return null;
    return (
      <div style={{ marginTop: '20px' }}>
        <h4>Header Breakdown:</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Header</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Value</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(headers).map(([key, info], i) => (
              <tr key={i}>
                <td>{key}</td>
                <td>{info.value}</td>
                <td>
                  {info.status === 'valid' && <span style={{ color: 'green' }}>✅ Valid</span>}
                  {info.status === 'invalid' && <span style={{ color: 'red' }}>❌ Invalid</span>}
                  {info.status === 'forbidden' && <span style={{ color: 'darkred' }}>🚫 Forbidden</span>}
                  {info.status === 'missing' && <span style={{ color: 'orange' }}>⚠️ Missing</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="validator-panel">
      <h2>🧪 Validate Protocol Message</h2>

      <div className="upload-box">
        <label htmlFor="file-upload" className="upload-label">
          📁 Choose a .txt file to upload
        </label>
        <input
          id="file-upload"
          type="file"
          accept=".txt"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>

      <label><strong>Protocol:</strong></label><br />
      <select value={protocol} onChange={(e) => setProtocol(e.target.value)}>
        <option value="http">HTTP</option>
        <option value="smtp">SMTP</option>
        <option value="ftp">FTP</option>
      </select>
      <br /><br />

      <label><strong>Message:</strong></label><br />
      <textarea
        rows={10}
        cols={80}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste or upload a message to validate..."
        className="message-box"
      />
      <br /><br />

      <div className="action-buttons">
        <button onClick={handleValidate}>🧪 Validate</button>
        <button onClick={handleRoute}>🚦 Route</button>
        <button onClick={handleClear} style={{ backgroundColor: '#eee' }}>🧹 Clear</button>
      </div>

      {loading && (
        <div style={{ marginTop: '20px', fontWeight: 'bold', color: '#007bff' }}>
          {loadingType === 'validate' ? 'Validating...' : 'Routing...'}
        </div>
      )}

      {result && (
        <div style={{ marginTop: '20px' }}>
          <ValidationSummaryCard result={result} />
          {result.pda_trace?.length > 0 && <PDATraceViewer trace={result.pda_trace} />}
          {result.stack && (
            <div style={{ marginTop: '20px' }}>
              <h4>Stack Contents:</h4>
              <ul>{result.stack.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
          )}
          {renderHeaderTable(result.headers)}
        </div>
      )}

      {routeInfo && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '16px', borderRadius: '6px' }}>
          <h3>🚦 Routing Summary</h3>
          {routeInfo.error ? (
            <p style={{ color: 'red' }}>{routeInfo.error}</p>
          ) : (
            <>
              <p><strong>Valid:</strong> {routeInfo.valid ? '✅ Yes' : '❌ No'}</p>
              <p><strong>Routed To:</strong> {routeInfo.routed_to}</p>
              <p><strong>Role:</strong> {routeInfo.role || 'guest'}</p>
              <p><strong>Reason:</strong> {routeInfo.reason || 'None'}</p>
              <p><strong>Stack:</strong></p>
              <ul>
                {routeInfo.stack.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </>
          )}
        </div>
      )}

      <ConfirmModal
        visible={showConfirm}
        onConfirm={confirmClear}
        onCancel={cancelClear}
      />
    </div>
  );
}

export default ValidatorPanel;
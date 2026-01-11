import React, { useState } from 'react';
import './SecurityPanel.css';

function SecurityPanel() {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleCheckSecurity = async () => {
    const res = await fetch('http://localhost:5000/enforce-security', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await res.json();
    setResult(data);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    setMessage(text);
    setResult(null);
  };

  const handleClearConfirmed = () => {
    setMessage('');
    setResult(null);
    setShowModal(false);
  };

  return (
    <div className="security-panel">
      <h2>🛡️ Security Policy Enforcement</h2>

      <div className="upload-box">
        <label htmlFor="security-upload" className="upload-label">
          📁 Choose a .txt file to check against security policies
        </label>
        <input
          id="security-upload"
          type="file"
          accept=".txt"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
      </div>

      <label><strong>Message:</strong></label><br />
      <textarea
        rows={10}
        cols={80}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste your HTTP message here or choose a file"
        className="message-box"
      />
      <br /><br />

      <div className="action-buttons">
        <button onClick={handleCheckSecurity}>🛡️ Check Security</button>
        <button onClick={() => setShowModal(true)} style={{ backgroundColor: '#eee' }}>🧹 Clear</button>
      </div>

      {result && (
        <div className="result-card">
          <h3>🔍 Enforcement Summary</h3>
          <p><strong>Secure:</strong> {result.secure ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Stack:</strong> {result.stack.join(', ')}</p>
          <p><strong>Violations:</strong></p>
          <ul>
            {result.violations.map((v, i) => <li key={i}>{v}</li>)}
          </ul>
        </div>
      )}

      {showModal && (
        <>
          <div className="modal">
            <p><strong>Are you sure you want to clear the message and results?</strong></p>
            <button onClick={handleClearConfirmed} className="modal-btn danger">Yes</button>
            <button onClick={() => setShowModal(false)} className="modal-btn safe">No</button>
          </div>
          <div className="modal-backdrop" />
        </>
      )}
    </div>
  );
}

export default SecurityPanel;
import React, { useState } from 'react';
import './BatchValidatorPanel.css';

function BatchValidatorPanel() {
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (e) => {
    const uploadedFiles = Array.from(e.target.files);
    setFiles(uploadedFiles);
    setResults([]);
  };

  const handleBatchValidate = async () => {
    setLoading(true);
    const newResults = [];

    for (const file of files) {
      const text = await file.text();
      try {
        const res = await fetch('http://localhost:5000/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, protocol: 'http' }) 
        });
        const data = await res.json();
        newResults.push({
          filename: file.name,
          valid: data.valid,
          routed_to: data.routed_to || 'N/A',
          stack: data.stack || [],
          error: data.error || null
        });
      } catch (err) {
        newResults.push({
          filename: file.name,
          valid: false,
          error: 'Validation failed'
        });
      }
    }

    setResults(newResults);
    setLoading(false);
  };

  const handleClear = () => {
    setFiles([]);
    setResults([]);
  };

  return (
    <div className="batch-panel">
      <h2>📦 Batch Validation</h2>

      <input
        type="file"
        accept=".txt"
        multiple
        onChange={handleFileUpload}
        style={{ marginBottom: '20px' }}
      />

      <div className="action-buttons">
        <button onClick={handleBatchValidate} disabled={files.length === 0}>🧪 Validate All</button>
        <button onClick={handleClear} style={{ backgroundColor: '#eee' }}>🧹 Clear</button>
      </div>

      {loading && <p style={{ marginTop: '20px', fontWeight: 'bold', color: '#007bff' }}>Validating files...</p>}

      {results.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h3>✅ Validation Results</h3>
          <table className="result-table">
            <thead>
              <tr>
                <th>Filename</th>
                <th>Valid</th>
                <th>Routed To</th>
                <th>Stack</th>
                <th>Error</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i}>
                  <td>{r.filename}</td>
                  <td>{r.valid ? '✅' : '❌'}</td>
                  <td>{r.routed_to}</td>
                  <td>{r.stack.join(', ')}</td>
                  <td>{r.error || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default BatchValidatorPanel;
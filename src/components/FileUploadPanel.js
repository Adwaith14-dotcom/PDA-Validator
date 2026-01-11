import React, { useState } from 'react';
import axios from 'axios';

function FileUploadPanel() {
  const [results, setResults] = useState([]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const text = await file.text();

    // Split messages by double newlines
    const messages = text.split(/\n\s*\n/).map(m => m.trim()).filter(m => m);

    const validations = await Promise.all(
      messages.map(async (msg) => {
        try {
          const res = await axios.post('http://localhost:5000/validate', { message: msg });
          return {
            message: msg,
            valid: res.data.valid,
            stack: res.data.stack,
            reason: res.data.reason || '',
          };
        } catch (err) {
          return {
            message: msg,
            valid: false,
            stack: [],
            reason: 'Validation failed',
          };
        }
      })
    );

    setResults(validations);
  };

  return (
    <div>
      <h2>Upload Multi-Message Test Case File</h2>
      <input type="file" accept=".txt" onChange={handleFileChange} />
      <br /><br />

      {results.length > 0 && (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Message</th>
              <th>Valid</th>
              <th>Stack</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td><pre>{r.message}</pre></td>
                <td>{r.valid ? '✅ Yes' : '❌ No'}</td>
                <td>{r.stack.join(', ')}</td>
                <td>{r.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FileUploadPanel;
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function HistoryPanel() {
  const [history, setHistory] = useState([]);
  const [filterValid, setFilterValid] = useState('all');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('http://localhost:5000/history');
        setHistory(res.data);
      } catch (err) {
        console.error('Failed to fetch history:', err);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div>
      <h2>Validation History</h2>
      <div style={{ marginBottom: '20px' }}>
        <label><strong>Filter by Validity:</strong></label>{' '}
        <select value={filterValid} onChange={(e) => setFilterValid(e.target.value)}>
          <option value="all">All</option>
          <option value="valid">Valid</option>
          <option value="invalid">Invalid</option>
          </select>
          </div>

      {history.length === 0 ? (
        <p>No history yet. Validate a message to get started.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Valid</th>
              <th>Stack</th>
              <th>Reason</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {history
            .filter((entry) => {
              if (filterValid === 'valid' && !entry.valid) return false;
              if (filterValid === 'invalid' && entry.valid) return false;
              return true;
            })
            .map((entry, i) => (
              <tr key={i}>
                <td>{entry.timestamp}</td>
                <td>{entry.valid ? '✅ Yes' : '❌ No'}</td>
                <td>{entry.stack.join(', ')}</td>
                <td>{entry.reason || 'None'}</td>
                <td><pre>{entry.message}</pre></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default HistoryPanel;
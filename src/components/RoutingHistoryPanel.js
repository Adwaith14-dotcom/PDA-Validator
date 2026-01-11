import React, { useEffect, useState } from 'react';
import axios from 'axios';

function RoutingHistoryPanel() {
  const [history, setHistory] = useState([]);
  const [filterValid, setFilterValid] = useState('all');
  const [filterRoute, setFilterRoute] = useState('all');

  useEffect(() => {
    const fetchRoutingHistory = async () => {
      try {
        const res = await axios.get('http://localhost:5000/routing-history');
        setHistory(res.data);
      } catch (err) {
        console.error('Failed to fetch routing history:', err);
      }
    };

    fetchRoutingHistory();
  }, []);

  return (
    <div>
      <h2>Routing History</h2>
      <div style={{ marginBottom: '20px' }}>
        <label><strong>Filter by Validity:</strong></label>{' '}
        <select value={filterValid} onChange={(e) => setFilterValid(e.target.value)}>
            <option value="all">All</option>
            <option value="valid">Valid</option>
            <option value="invalid">Invalid</option>
            </select>{' '}
            <label style={{ marginLeft: '20px' }}><strong>Filter by Route:</strong></label>{' '}
            <select value={filterRoute} onChange={(e) => setFilterRoute(e.target.value)}>
                <option value="all">All</option>
                <option value="/service/data-ingest">Data Ingest</option>
                <option value="/service/basic-log">Basic Log</option>
                <option value="/service/quarantine">Quarantine</option>
                </select>
                </div>

      {history.length === 0 ? (
        <p>No routed messages yet.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Valid</th>
              <th>Stack</th>
              <th>Reason</th>
              <th>Routed To</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {history
            .filter((entry) => {
                if (filterValid === 'valid' && !entry.valid) return false;
                if (filterValid === 'invalid' && entry.valid) return false;
                if (filterRoute !== 'all' && entry.routed_to !== filterRoute) return false;
                return true;
            })
            .map((entry, i) => (
              <tr key={i}>
                <td>{entry.timestamp}</td>
                <td>{entry.valid ? '✅ Yes' : '❌ No'}</td>
                <td>{entry.stack.join(', ')}</td>
                <td>{entry.reason || 'None'}</td>
                <td>{entry.routed_to}</td>
                <td><pre>{entry.message}</pre></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RoutingHistoryPanel;
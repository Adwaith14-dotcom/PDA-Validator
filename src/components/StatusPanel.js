import React, { useEffect, useState } from 'react';
import './StatusPanel.css';

function StatusPanel() {
  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/status')
      .then(res => res.json())
      .then(data => {
        setStatusData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Status fetch error:', err);
        setStatusData({ message: 'Failed to fetch status', status: 'offline', version: '-' });
        setLoading(false);
      });
  }, []);

  return (
    <div className="status-panel">
      <h2>⚙️ Validator Status</h2>

      {loading ? (
        <p style={{ fontWeight: 'bold', color: '#007bff' }}>Checking backend status...</p>
      ) : (
        <div className="status-card">
          <p><strong>Message:</strong> {statusData.message}</p>
          <p><strong>Status:</strong> {statusData.status === 'online' ? '✅ Online' : '❌ Offline'}</p>
          <p><strong>Version:</strong> {statusData.version}</p>
        </div>
      )}
    </div>
  );
}

export default StatusPanel;
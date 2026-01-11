import React from 'react';
import TabbedHistoryView from './components/TabbedHistoryView'; 

function HistoryPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>📜 Audit History</h1>
      <TabbedHistoryView />
    </div>
  );
}

export default HistoryPage;
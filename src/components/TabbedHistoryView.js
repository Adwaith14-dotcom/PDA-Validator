import React, { useState } from 'react';
import HistoryPanel from './HistoryPanel';
import RoutingHistoryPanel from './RoutingHistoryPanel';

function TabbedHistoryView() {
  const [activeTab, setActiveTab] = useState('validation');

  return (
    <div style={{ marginTop: '30px' }}>
      {/* Tab Buttons */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setActiveTab('validation')}
          style={{
            marginRight: '10px',
            padding: '8px 16px',
            backgroundColor: activeTab === 'validation' ? '#007bff' : '#eee',
            color: activeTab === 'validation' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🧪 Validation History
        </button>
        <button
          onClick={() => setActiveTab('routing')}
          style={{
            padding: '8px 16px',
            backgroundColor: activeTab === 'routing' ? '#007bff' : '#eee',
            color: activeTab === 'routing' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🚦 Routing History
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'validation' && <HistoryPanel />}
      {activeTab === 'routing' && <RoutingHistoryPanel />}
    </div>
  );
}

export default TabbedHistoryView;
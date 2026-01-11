import React from 'react';
import './RoutingHistorySidebar.css';

function RoutingHistorySidebar({ history, onLoad }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="history-sidebar">
      <h4>Routing History</h4>
      <ul>
        {history.map((entry, i) => (
          <li key={i} onClick={() => onLoad(entry.message)}>
            <span className={entry.valid ? 'valid' : 'invalid'}>
              {entry.valid ? '✅' : '❌'}
            </span>
            <strong>{entry.role}</strong> → {entry.routed_to}
            <br /><small>{entry.timestamp}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RoutingHistorySidebar;
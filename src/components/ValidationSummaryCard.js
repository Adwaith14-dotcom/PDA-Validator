import React from 'react';
import './ValidationSummaryCard.css';

const ValidationSummaryCard = ({ result }) => {
  if (!result) return null;

  const { valid, reason, stack, pda_trace } = result;

  return (
    <div className={`card ${valid ? 'valid' : 'invalid'}`}>
      <h2>Validation Result</h2>
      <span className={`status-badge ${valid ? 'green' : 'red'}`}>
        {valid ? '✅ Valid' : '❌ Invalid'}
      </span>

      <div className="section">
        <h4>Reason:</h4>
        <p>{reason || 'No reason provided.'}</p>
      </div>

      <div className="section">
        <h4>Stack Contents:</h4>
        <ul>
          {stack.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>

      <div className="section">
        <h4>PDA Trace:</h4>
        <ul>
          {pda_trace.map((step, i) => <li key={i}>{step}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default ValidationSummaryCard;
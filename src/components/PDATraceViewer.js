import React, { useState } from 'react';
import './PDATraceViewer.css';

function PDATraceViewer({ trace }) {
  const [currentStep, setCurrentStep] = useState(0);

  if (!trace || trace.length === 0) return <p>No PDA trace available.</p>;

  const step = trace[currentStep];

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleNext = () => {
    if (currentStep < trace.length - 1) setCurrentStep(currentStep + 1);
  };

  return (
    <div className="trace-viewer">
      <h4>PDA Trace Viewer</h4>
      <div className="trace-card">
        <p><strong>Step:</strong> {currentStep + 1} / {trace.length}</p>
        <p><strong>State:</strong> {step[0]}</p>
        <p><strong>Input:</strong> {step[1]}</p>
        <p><strong>Stack:</strong> [{step[2].join(', ')}]</p>
      </div>

      <div className="trace-controls">
        <button onClick={handlePrev} disabled={currentStep === 0}>⬅️ Previous</button>
        <button onClick={handleNext} disabled={currentStep === trace.length - 1}>Next ➡️</button>
      </div>
    </div>
  );
}

export default PDATraceViewer;
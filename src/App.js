import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ValidatorPanel from './components/ValidatorPanel';
import StatusPanel from './components/StatusPanel';
import SecurityPanel from './components/SecurityPanel';
import TabbedHistoryView from './components/TabbedHistoryView';
import BatchValidatorPanel from './components/BatchValidatorPanel';

function Home() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      {/* 🌟 Hero Section */}
      <div
        style={{
          background: 'linear-gradient(to right, #4f46e5, #9333ea)',
          color: 'white',
          padding: '40px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>Welcome to PDA Validator</h1>
        <p style={{ fontSize: '18px' }}>
          Validate, route, and track your protocols with clarity and speed.
        </p>
      </div>

      {/* 📘 How It Works Section */}
      <section style={{ marginTop: '50px' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>📘 How It Works</h2>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {[
            {
              title: 'Step 1: Input',
              description: 'Paste or upload a PDA message to validate.',
            },
            {
              title: 'Step 2: Validation',
              description: 'Check if the message is valid according to the protocol.',
            },
            {
              title: 'Step 3: Routing',
              description: 'See the validation status and routing decision.',
            },
          ].map((step, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#fff',
                padding: '20px',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                flex: '1 1 250px',
              }}
            >
              <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>{step.title}</h3>
              <p style={{ fontSize: '16px', color: '#555' }}>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🧭 Message Workflow with Arrows */}
      <section style={{ marginTop: '60px' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>🧭 Message Workflow</h2>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            backgroundColor: '#f3f4f6',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.05)',
            fontSize: '17px',
            fontWeight: '500',
            color: '#333',
          }}
        >
          <div>📂 Upload</div>
          <div style={{ fontSize: '22px' }}>→</div>
          <div>🧪 Validate</div>
          <div style={{ fontSize: '22px' }}>→</div>
          <div>🚦 Route</div>
          <div style={{ fontSize: '22px' }}>→</div>
          <div>📜 History</div>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ marginLeft: '220px', padding: '20px', flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/validate" element={<ValidatorPanel />} />
            <Route path="/status" element={<StatusPanel />} />
            <Route path="/history" element={<TabbedHistoryView />} />
            <Route path="/security" element={<SecurityPanel />} />
            <Route path="/batch-validate" element={<BatchValidatorPanel />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
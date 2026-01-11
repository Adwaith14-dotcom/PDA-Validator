import React from 'react';

function Home() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
    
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
          Validate, route, and audit your protocols with clarity and speed.
        </p>
      </div>

      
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

      
      <section style={{ marginTop: '60px' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>🧭 Message Workflow</h2>
        <div
          style={{
            backgroundColor: '#f3f4f6',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.05)',
          }}
        >
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px', fontSize: '16px', color: '#333' }}>
            <li>Receive message from client</li>
            <li>Run protocol validation</li>
            <li>Log result and stack trace</li>
            <li>Route to appropriate handler</li>
            <li>Store in validation history</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Home;
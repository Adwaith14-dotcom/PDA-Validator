import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2>PDA Validator</h2>
      <nav>
        <ul>
          <li className={location.pathname === '/' ? 'active' : ''}>
            <Link to="/">🏠 Home</Link>
          </li>
          <li className={location.pathname === '/validate' ? 'active' : ''}>
            <Link to="/validate">🧪 Validate</Link>
          </li>
          <li className={location.pathname === '/history' ? 'active' : ''}>
            <Link to="/history">📜 History</Link>
          </li>
          <li className={location.pathname === '/status' ? 'active' : ''}>
            <Link to="/status">⚙️ Status</Link>
          </li>
          <li className={location.pathname === '/security' ? 'active' : ''}>
            <Link to="/security">🛡️ Security Enforcement</Link>
          </li>
          <li className={location.pathname === '/batch-validate' ? 'active' : ''}>
          <Link to="/batch-validate">📦 Batch Validate</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
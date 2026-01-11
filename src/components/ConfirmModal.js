import React from 'react';
import './ConfirmModal.css';

function ConfirmModal({ visible, onConfirm, onCancel }) {
  if (!visible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <p>Are you sure you want to clear the message and results?</p>
        <div className="modal-buttons">
          <button onClick={onConfirm} className="confirm">Yes</button>
          <button onClick={onCancel} className="cancel">No</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
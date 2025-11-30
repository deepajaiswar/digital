import React from 'react';
import './Confirm.css'; // Optional: Add styles for the popup

function Confirm({ message, onConfirm, onCancel }) {
  return (
    <div className="confirm-popup">
      <div className="confirm-popup-content">
        <p>{message}</p>
        <div className="confirm-popup-actions">
          <button onClick={onConfirm} className="confirm-btn">Confirm</button>
          <button onClick={onCancel} className="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default Confirm;
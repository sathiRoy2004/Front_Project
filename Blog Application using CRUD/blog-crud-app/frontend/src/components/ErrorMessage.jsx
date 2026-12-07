import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import './States.css';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="state-container error-state">
      <div className="state-icon-well">
        <AlertCircle size={30} />
      </div>
      <h3 className="state-title">Unable to load archive</h3>
      <p className="state-text">{message || 'Unable to load stories right now.'}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-outline retry-btn">
          <RefreshCw size={16} /> Retry
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

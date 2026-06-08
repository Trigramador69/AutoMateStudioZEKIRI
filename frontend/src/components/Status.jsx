import React, { useState, useEffect } from 'react';
import { getStatus } from '../services/api';
import './Status.css';

function Status({ uploadId, onStatusChange }) {
  const [status, setStatus] = useState('processing');
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('Processing your video...');

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const data = await getStatus(uploadId);
        setStatus(data.status);
        setProgress(data.progress || 0);
        setMessage(data.message || 'Processing...');
        onStatusChange(data.status);

        if (data.status === 'completed' || data.status === 'error') {
          clearInterval(interval);
        }
      } catch (error) {
        console.error('Error fetching status:', error);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [uploadId, onStatusChange]);

  return (
    <div className="status-container">
      <div className="status-header">
        <h2>Processing Status</h2>
      </div>

      <div className="progress-section">
        <div className="progress-bar-container">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="progress-text">{progress}%</p>
      </div>

      <div className={`status-badge status-${status}`}>
        <span className="status-icon">
          {status === 'processing' && '⏳'}
          {status === 'completed' && '✅'}
          {status === 'error' && '❌'}
        </span>
        <span className="status-text">{status.toUpperCase()}</span>
      </div>

      <p className="status-message">{message}</p>

      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    </div>
  );
}

export default Status;

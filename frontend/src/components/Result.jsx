import React from 'react';
import './Result.css';

function Result({ result, onReset }) {
  return (
    <div className="result-container">
      <div className="result-header">
        <h2>✅ Processing Complete</h2>
      </div>

      <div className="result-content">
        {result.videoUrl && (
          <div className="result-video">
            <video controls width="100%" style={{ borderRadius: '8px' }}>
              <source src={result.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        <div className="result-details">
          {result.duration && (
            <div className="detail-item">
              <span className="detail-label">Duration:</span>
              <span className="detail-value">{result.duration}s</span>
            </div>
          )}
          {result.format && (
            <div className="detail-item">
              <span className="detail-label">Format:</span>
              <span className="detail-value">{result.format}</span>
            </div>
          )}
          {result.size && (
            <div className="detail-item">
              <span className="detail-label">File Size:</span>
              <span className="detail-value">{result.size}</span>
            </div>
          )}
        </div>

        {result.downloadUrl && (
          <a href={result.downloadUrl} download className="download-button">
            📥 Download Video
          </a>
        )}
      </div>

      <button onClick={onReset} className="reset-button">
        Process Another Video
      </button>
    </div>
  );
}

export default Result;

import React, { useState } from 'react';
import UploadForm from '../components/UploadForm';
import Status from '../components/Status';
import Result from '../components/Result';
import './Home.css';

function Home() {
  const [uploadId, setUploadId] = useState(null);
  const [status, setStatus] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = (id) => {
    setUploadId(id);
    setStatus('processing');
    setError(null);
  };

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
  };

  const handleReset = () => {
    setUploadId(null);
    setStatus(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="home-container">
      <header className="header">
        <h1>🎬 Video Automation Platform</h1>
        <p>Automated video processing and generation</p>
      </header>

      <main className="main-content">
        {!uploadId ? (
          <UploadForm onUpload={handleUpload} />
        ) : (
          <div className="processing-section">
            {error && (
              <div className="error-message">
                <p>{error}</p>
                <button onClick={handleReset}>Try Again</button>
              </div>
            )}
            {!error && status !== 'completed' && (
              <Status uploadId={uploadId} onStatusChange={handleStatusChange} />
            )}
            {result && <Result result={result} onReset={handleReset} />}
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;

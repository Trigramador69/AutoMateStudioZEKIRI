import React, { useState } from 'react';
import { uploadVideo } from '../services/api';
import './UploadForm.css';

function UploadForm({ onUpload }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a file');
      return;
    }

    setLoading(true);
    try {
      const uploadId = await uploadVideo(file);
      onUpload(uploadId);
    } catch (error) {
      alert('Error uploading file: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="upload-form" onSubmit={handleSubmit}>
      <div
        className={`upload-area ${dragActive ? 'active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="upload-content">
          <div className="upload-icon">📹</div>
          <p className="upload-text">
            {file ? file.name : 'Drag and drop your video here'}
          </p>
          <p className="upload-subtext">or click to select</p>
          <input
            type="file"
            onChange={handleChange}
            accept="video/*"
            disabled={loading}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!file || loading}
        className="submit-button"
      >
        {loading ? 'Uploading...' : 'Process Video'}
      </button>
    </form>
  );
}

export default UploadForm;

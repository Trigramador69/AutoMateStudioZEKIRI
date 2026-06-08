import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';

// In-memory storage for upload status (in production, use a database)
const uploadStore = new Map();

export const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No video file provided' });
    }

    const uploadId = uuidv4();
    const uploadData = {
      uploadId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
      path: req.file.path,
      status: 'queued',
      progress: 0,
      message: 'Video queued for processing',
      createdAt: new Date(),
    };

    uploadStore.set(uploadId, uploadData);

    // Send to n8n workflow (replace with your actual n8n webhook URL)
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    if (n8nWebhookUrl) {
      try {
        await axios.post(n8nWebhookUrl, {
          uploadId,
          videoPath: uploadData.path,
          filename: uploadData.originalName,
        });
      } catch (error) {
        console.error('Error sending to n8n:', error);
        // Continue even if n8n webhook fails
      }
    }

    res.status(200).json({
      uploadId,
      message: 'Video uploaded successfully',
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      error: 'Error uploading video',
      message: error.message,
    });
  }
};

export const getStatus = async (req, res) => {
  try {
    const { uploadId } = req.params;

    const uploadData = uploadStore.get(uploadId);
    if (!uploadData) {
      return res.status(404).json({ error: 'Upload not found' });
    }

    res.json({
      uploadId,
      status: uploadData.status,
      progress: uploadData.progress,
      message: uploadData.message,
    });
  } catch (error) {
    console.error('Status error:', error);
    res.status(500).json({
      error: 'Error getting status',
      message: error.message,
    });
  }
};

export const getResult = async (req, res) => {
  try {
    const { uploadId } = req.params;

    const uploadData = uploadStore.get(uploadId);
    if (!uploadData) {
      return res.status(404).json({ error: 'Upload not found' });
    }

    if (uploadData.status !== 'completed') {
      return res.status(400).json({
        error: 'Video processing not completed',
        status: uploadData.status,
      });
    }

    res.json({
      uploadId,
      status: uploadData.status,
      videoUrl: uploadData.videoUrl,
      downloadUrl: uploadData.downloadUrl,
      duration: uploadData.duration,
      format: uploadData.format,
      size: uploadData.size,
    });
  } catch (error) {
    console.error('Result error:', error);
    res.status(500).json({
      error: 'Error getting result',
      message: error.message,
    });
  }
};

// Helper function to update upload status (called by n8n webhooks)
export const updateUploadStatus = (uploadId, statusData) => {
  const uploadData = uploadStore.get(uploadId);
  if (uploadData) {
    Object.assign(uploadData, statusData);
  }
};

export default {
  uploadVideo,
  getStatus,
  getResult,
  updateUploadStatus,
};

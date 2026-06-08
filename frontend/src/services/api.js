import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export const uploadVideo = async (file) => {
  const formData = new FormData();
  formData.append('video', file);

  const response = await apiClient.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data.uploadId;
};

export const getStatus = async (uploadId) => {
  const response = await apiClient.get(`/status/${uploadId}`);
  return response.data;
};

export const getResult = async (uploadId) => {
  const response = await apiClient.get(`/result/${uploadId}`);
  return response.data;
};

export default apiClient;

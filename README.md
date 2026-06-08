# Automated Video Processing Platform

A full-stack application for automated video processing with React frontend, Express backend, and n8n workflow automation.

## 🎯 Project Overview

This project provides an automated video processing platform with:
- **Frontend**: React app for video upload and status tracking
- **Backend**: Express API for video management and processing orchestration
- **Automation**: N8N workflows for video processing tasks

## 📁 Project Structure

```
project_automated_video/
├── frontend/                    # React application
│   ├── public/                  # Static files
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── UploadForm.jsx  # Video upload interface
│   │   │   ├── Status.jsx      # Processing status display
│   │   │   └── Result.jsx      # Results display
│   │   ├── pages/              # Page components
│   │   │   └── Home.jsx        # Main page
│   │   ├── services/           # API integration
│   │   │   └── api.js          # Axios API client
│   │   ├── App.jsx             # Root component
│   │   └── index.js            # Entry point
│   └── package.json            # Frontend dependencies
│
├── backend/                     # Node.js/Express API
│   ├── src/
│   │   ├── routes/             # API routes
│   │   │   └── upload.js       # Video upload endpoints
│   │   ├── controllers/        # Business logic
│   │   │   └── uploadController.js # Upload handling
│   │   └── server.js           # Express server setup
│   └── package.json            # Backend dependencies
│
├── n8n/                         # Workflow automation
│   ├── workflows/              # N8N workflow definitions
│   │   └── video-processing.json
│   └── README.md              # N8N documentation
│
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- FFmpeg (for video processing)
- N8N (optional, for workflow automation)

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will run on `http://localhost:3001`

### N8N Setup (Optional)

```bash
# Install n8n globally
npm install -g n8n

# Start n8n
n8n start

# Access at http://localhost:5678
```

## 🔌 API Endpoints

### Upload Video
```http
POST /api/upload
Content-Type: multipart/form-data

video: <file>

Response:
{
  "uploadId": "uuid",
  "message": "Video uploaded successfully"
}
```

### Get Processing Status
```http
GET /api/status/:uploadId

Response:
{
  "uploadId": "uuid",
  "status": "processing|completed|error",
  "progress": 0-100,
  "message": "Status message"
}
```

### Get Processing Result
```http
GET /api/result/:uploadId

Response:
{
  "uploadId": "uuid",
  "status": "completed",
  "videoUrl": "http://...",
  "downloadUrl": "http://...",
  "duration": "120s",
  "format": "mp4",
  "size": "50MB"
}
```

## 🎬 Features

### Frontend
- ✅ Drag & drop video upload
- ✅ Real-time processing status
- ✅ Progress bar display
- ✅ Video preview and download
- ✅ Responsive design
- ✅ Error handling

### Backend
- ✅ Secure file upload with validation
- ✅ Status tracking and persistence
- ✅ N8N workflow integration
- ✅ CORS support
- ✅ Error handling middleware

### N8N Workflows
- ✅ Webhook-triggered processing
- ✅ Video encoding with FFmpeg
- ✅ Status updates
- ✅ Output file management

## 🔧 Configuration

### Environment Variables

Create `.env` file in the backend directory:

```env
PORT=3001
N8N_WEBHOOK_URL=http://localhost:5678/webhook/video-processing
CORS_ORIGIN=http://localhost:3000
```

Create `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

## 📦 Dependencies

### Frontend
- React 18.2
- Axios (HTTP client)

### Backend
- Express 4.18
- Multer (file upload)
- CORS (cross-origin support)
- UUID (unique IDs)

### N8N
- N8N (workflow automation)
- FFmpeg (video processing)

## 🔄 Data Flow

1. User uploads video via React frontend
2. Frontend sends video to backend `/api/upload`
3. Backend stores video and sends to N8N webhook
4. N8N workflow processes video with FFmpeg
5. N8N updates backend with processing status
6. Frontend polls backend for status updates
7. Once complete, user can download processed video

## 📝 Testing

### Test Video Upload
```bash
curl -X POST \
  -F "video=@test-video.mp4" \
  http://localhost:3001/api/upload
```

### Test Status
```bash
curl http://localhost:3001/api/status/{uploadId}
```

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend CORS is properly configured
- Check `CORS_ORIGIN` environment variable

### Video Upload Fails
- Verify file size is under 500MB
- Check file format is supported (MP4, MOV, AVI)
- Ensure `/uploads` directory has write permissions

### N8N Connection Issues
- Verify N8N is running on localhost:5678
- Check webhook URL in environment variables
- Review N8N logs for errors

## 📚 Documentation

- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/README.md)
- [N8N Workflows](./n8n/README.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, create an issue in the repository or contact the development team.

---

**Last Updated**: June 8, 2026

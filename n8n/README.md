# N8N Video Processing Workflows

## Overview
This directory contains n8n workflow definitions for automated video processing.

## Workflows

### video-processing.json
Main workflow for video processing pipeline:
- **Trigger**: Webhook from backend API
- **Input**: Upload ID, video path, filename
- **Process**: 
  - Validates input data
  - Updates status to "processing"
  - Processes video with FFmpeg (codec conversion, compression)
  - Updates status to "completed" with output URL
- **Output**: Processed video URL and download link

## Setup

1. Install n8n: `npm install -g n8n`
2. Start n8n: `n8n start`
3. Import the workflow JSON files via the n8n UI
4. Configure the webhook endpoint to match your backend server
5. Set up FFmpeg on your system

## Environment Variables
```
N8N_WEBHOOK_URL=http://localhost:5678/webhook/video-processing
N8N_API_URL=http://localhost:5678
```

## Video Processing Features
- Format conversion (MP4, WebM, etc.)
- Codec optimization (H.264, H.265)
- Quality adjustment
- Audio encoding
- Metadata extraction

## Integration
The workflow communicates with the backend API:
- Receives video upload requests via webhook
- Updates processing status throughout the workflow
- Returns processed video URL and download link

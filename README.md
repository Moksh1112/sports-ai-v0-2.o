# Football Talent Analysis System

An AI-powered platform for analyzing football performance through video analysis. Upload videos of football drills and get detailed metrics on player performance including speed, balance, agility, stride length, and coordination.

## Architecture

This is a full-stack application with:
- **Backend**: Python Flask API with OpenCV and MediaPipe for AI analysis
- **Frontend**: Next.js 16 with React for modern UI
- **Database**: MongoDB for data persistence
- **Authentication**: JWT-based authentication with bcrypt password hashing

## Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- MongoDB (local or Atlas)
- pnpm (or npm/yarn)

### 1. Setup Backend

Change into the `backend` folder and install Python dependencies there.

```bash
# from project root
cd backend
# Install Python dependencies (use your preferred tool/venv)
pip install -r requirements.txt
```

### 2. Configure Environment

Create a `.env` file in the project root:

```bash
# Copy from example
cp .env.example .env

# Edit .env with your configuration
```

Edit `.env` with your settings:
```
MONGO_URI=mongodb://localhost:27017/football_analysis
JWT_SECRET=your-secret-key-change-in-production
FLASK_ENV=development
API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000
```

### 3. Start Backend

Start the backend from the `backend` folder:

```bash
# from project root
cd backend
python run.py
```

The API will be available at `http://localhost:5000` (by default)

API endpoints:
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/videos/upload` - Upload video
- `POST /api/videos/{id}/analyze` - Analyze video
- `GET /api/videos/results/{id}` - Get analysis results
- `GET /api/videos/user-videos` - Get user's videos

### 4. Setup Frontend

Change into the `frontend` folder and install dependencies there:

```bash
# from project root
cd frontend
pnpm install   # or `npm install`

# Start dev server
pnpm dev       # or `npm run dev`
```

The frontend will be available at `http://localhost:3000` (or next available port)

## Project Structure

```
.
├── frontend/                     # Next.js frontend (App Router)
│   ├── app/                      # Next.js app routes and pages
│   ├── components/               # React components and UI
│   ├── public/                   # Static assets
│   ├── package.json              # Frontend dependencies & scripts
│   └── next.config.mjs           # Next config (turbopack.root set)
├── backend/                      # Python Flask backend
│   ├── api/                      # Flask package (routes, auth, models)
│   ├── run.py                    # Backend server entry point
│   └── pyproject.toml            # Python deps (or requirements.txt)
├── README.md                     # This file
└── .gitignore
```

## Key Features

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Password hashing with bcrypt
- Protected routes for authenticated users

### Video Analysis
- Support for multiple video formats (MP4, MOV, AVI, MKV)
- Video upload with metadata
- AI-powered analysis using:
  - **MediaPipe Pose Detection**: Detects 33 body landmarks
  - **OpenCV**: Frame extraction and processing
  - **Custom Metrics**: Calculates performance indicators

### Performance Metrics
1. **Speed Metrics**
   - Average speed (0-100)
   - Max speed (0-100)

2. **Agility Metrics**
   - Balance score (0-100)
   - Agility score (0-100)
   - Stride length (0-100)

3. **Overall Score** (0-100)
   - Composite of all metrics
   - Normalized for easy comparison

4. **Analysis Metadata**
   - Frames processed
   - Confidence level
   - Processing time

## API Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "player123",
    "email": "player@example.com",
    "password": "securepass123",
    "full_name": "John Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "player@example.com",
    "password": "securepass123"
  }'
```

### Upload Video
```bash
curl -X POST http://localhost:5000/api/videos/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "video=@path/to/video.mp4" \
  -F "title=Sprint Test 1" \
  -F "drill_type=sprint" \
  -F "duration_seconds=30"
```

### Analyze Video
# Football Talent Analysis — Start-to-End Guide

This repository contains a full-stack application for uploading and analyzing football drill videos. The app is split into two clear parts:

- Frontend: Next.js (React) application in the `frontend/` folder.
- Backend: Flask API in the `backend/` folder serving JSON APIs and video files.

This document explains how the project is structured, how to set it up locally from start to finish, and where the key pieces live.

---

## Prerequisites (local development)

- Node.js 18+ (for frontend)
- pnpm or npm (pnpm recommended)
- Python 3.9+ (for backend)
- MongoDB (local `mongod` or Atlas)
- Optional: `ffmpeg` for advanced video processing with OpenCV

---

## Quick overview of important paths

- Frontend root: [frontend](frontend)
  - Next app folder: [frontend/app](frontend/app)
  - Frontend config: [frontend/next.config.mjs](frontend/next.config.mjs#L1)
  - Frontend package.json: [frontend/package.json](frontend/package.json#L1)

- Backend root: [backend](backend)
  - Flask entry: [backend/run.py](backend/run.py#L1)
  - Flask app factory: [backend/api/app.py](backend/api/app.py#L1)
  - Backend config: [backend/api/config.py](backend/api/config.py#L1)
  - Video routes: [backend/api/routes_video.py](backend/api/routes_video.py#L1)
  - Coach routes: [backend/api/routes_coach.py](backend/api/routes_coach.py#L1)
  - Auth routes: [backend/api/routes_auth.py](backend/api/routes_auth.py#L1)
  - Pydantic schemas: [backend/api/models.py](backend/api/models.py#L1)

- Upload storage folder: [backend/uploads](backend/uploads)

---

## Step-by-step: Setup and run (fresh machine)

1) Clone the repository

```bash
git clone <repo-url> v0
cd v0
```

2) Backend setup

- Move to backend folder, create a venv, install dependencies:

```bash
cd backend
python -m venv .venv
.
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
# macOS / Linux
# source .venv/bin/activate

# Install dependencies
# If you have a `requirements.txt` use:
pip install -r requirements.txt

# Otherwise install minimal runtime deps:
pip install flask flask-cors python-dotenv pymongo pydantic bcrypt pyjwt werkzeug
```

3) Backend environment

- Create a `.env` file inside `backend/` (or copy from a provided example). Minimum keys:

```
MONGO_URI=mongodb://localhost:27017/football_analysis
JWT_SECRET=changeme_in_production
FLASK_ENV=development
API_HOST=0.0.0.0
API_PORT=5000
FRONTEND_URL=http://localhost:3000
```

4) Start backend

```bash
# from /v0/backend (venv active)
python run.py
```

- The API health endpoint: http://localhost:5000/api/health

5) Frontend setup

```bash
cd ../frontend
pnpm install   # or npm install
```

6) Frontend environment

- Create `frontend/.env.local` (optional) and add the API URL:

```
API_URL=http://localhost:5000
```

7) Start frontend

```bash
pnpm dev   # or npm run dev
```

- Frontend dev app: http://localhost:3000 (it may choose a different free port)

---

## Key workflows and where to look

- Registration / Login: [backend/api/routes_auth.py](backend/api/routes_auth.py#L1) and frontend pages under [frontend/app/login](frontend/app/login)
- Uploading videos: frontend uses `video-upload-form.tsx` in [frontend/components](frontend/components) and calls [POST /api/videos/upload](backend/api/routes_video.py#L1)
- Video analysis: triggered via [POST /api/videos/{id}/analyze](backend/api/routes_video.py#L1)
- Coach features: server endpoints under [backend/api/routes_coach.py](backend/api/routes_coach.py#L1) and frontend coach pages under [frontend/app/coach](frontend/app/coach)
- Video streaming (coach or owner): `GET /api/videos/<video_id>/file` implemented at [backend/api/routes_video.py](backend/api/routes_video.py#L1)

---

## Role system (short)

- Roles are stored on the user document in MongoDB as the `role` field (`user` or `coach`). See schema in [backend/api/models.py](backend/api/models.py#L1).
- JWT tokens include the user role. The auth helper attaches `role` to the token payload at creation in [backend/api/auth.py](backend/api/auth.py#L1).
- Coach-protected endpoints use a `coach_required` decorator (see [backend/api/auth.py](backend/api/auth.py#L1)).

To promote a user to coach for testing, update their document in MongoDB:

```js
db.users.updateOne({ email: 'coach@example.com' }, { $set: { role: 'coach' } })
```

---

## Common issues & tips

- If the frontend reports Turbopack root errors, confirm `frontend/next.config.mjs` is present and `next` is installed inside `frontend`.
- If the video `View` button returns 404: check the video's `filepath` and `filename` fields in MongoDB and confirm the file exists in `backend/uploads`.
- Large files: development Flask server isn't optimized for high-throughput streaming. For production, serve videos via a static file server (Nginx, CDN) and store uploads in cloud storage.

---

## Useful commands quick reference

- Start backend (dev):
  - `cd backend && python run.py`
- Start frontend (dev):
  - `cd frontend && pnpm dev`
- Check API health: `GET http://localhost:5000/api/health`
- Stream a video (requires JWT): `GET /api/videos/<video_id>/file` with `Authorization: Bearer <token>` header

---

If you'd like, I can:

- Add a one-page diagram of the request flow, or
- Add a `CONTRIBUTING.md` with development conventions and tests, or
- Run the backend and confirm a sample video stream endpoint now.

Let me know which you'd prefer.

# ConnectCall

A browser-based video meeting app with WebRTC peer connections, real-time chat via Socket.io, and user authentication.

## Stack

- **Frontend:** React, Material UI, Socket.io client
- **Backend:** Express, Socket.io, MongoDB (Mongoose)

## Local setup

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env — add your MongoDB Atlas connection string
npm install
npm run dev
```

Server runs at `http://localhost:8000`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm start
```

App runs at `http://localhost:3000`.

### Production

- Deploy the backend and set `MONGODB_URI` on the host.
- Set `REACT_APP_API_URL` in the frontend to your deployed API URL.

## Customize branding

Edit `frontend/src/config/app.js` to change the app name and taglines.

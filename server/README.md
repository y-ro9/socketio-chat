cd ~/Desktop/rs/PROJ/prodesk\ IT/sprint-12/socketio-chat

cat > server/README.md << 'EOF'
# Sprint 12 — Backend (Express + Socket.io)

Real-time WebSocket backend for the Sprint 12 Track B chat application.

## 🛠️ Tech Stack

- **Node.js** + **Express** — HTTP server
- **Socket.io** — WebSocket layer
- **CORS** — cross-origin support for Vercel frontend

## 🚀 Local Setup

```bash
cd server
npm install
npm run dev
```
Server runs on http://localhost:5000

## 🔌 Socket Events

```Client → Server

Event	Payload	Purpose
join-room	{ username, room }	Join a specific room
message	{ room, username, text }	Send a message to room
typing	{ room, username, isTyping }	Typing state change
```

```Server → Client

Event	Payload	Purpose
room-users	{ message, username }	Notify room of join
message	{ username, text, timestamp }	Broadcast message
typing	{ username, isTyping }	Broadcast typing state
```
## 🏗️ Room Isolation Logic

    `io.to(room).emit('message', ...)` — only clients in that room receive payload

    socket.to(room).emit('typing', ...) — room members except sender

    Global io.emit() is not used (deprecated per Phase 3)

## 🌐 Deployment

Deployed on Render (free tier).

    Build Command: npm install

    Start Command: npm start

    Root Directory: server

Live URL: https://sprint12-socketio-backend.onrender.com

  
## 📁 Structure
```text

server/
├── index.js          # Express + Socket.io entry point
├── package.json
├── .gitignore
└── README.md
```
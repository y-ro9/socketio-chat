# Real-Time Bidirectional Chat (Socket.io)

Fullstack real-time chat implementing **WebSocket-based bidirectional data pipelines** with session identity, typing indicators, and room-based isolation.

## 🔗 Live URLs

- **Frontend:** https://socketio-chat.vercel.app
- **Backend:** https://socketio-backend-6fj7.onrender.com
- **Demo Video:** [paste your YouTube/Drive link]

## ✨ Features (Sprint 12 Phases)

### Phase 1 — Base MVP (P0)
- Socket.io injected into Express server
- React client establishes persistent connection
- Text input → broadcast back to all room members

### Phase 2 — Session Identity & Typing (P1)
- Username prompt before connection
- Payload formatted as `[Username]: message`
- Typing indicator: "Nakul is typing..." broadcast to concurrent clients

### Phase 3 — Room Isolation (P2)
- Two channels: **General** and **Tech Support**
- `io.to(room).emit` ensures strict isolation
- Clients in `Tech Support` never receive `General` payloads

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js, Express, Socket.io |
| Frontend | React 18 (Vite), socket.io-client |
| Deployment | Render (backend), Vercel (frontend) |

## 🚀 Local Setup

```bash
# Backend
cd server && npm install && npm run dev    # http://localhost:5000

# Frontend (new terminal)
cd client && npm install && npm run dev    # http://localhost:5173
```

## 🧪 QA Demo Checklist

   1.  Open two browser tabs → same room → verify message broadcast

   2. Type in tab 1 → tab 2 shows "X is typing..."

   3. Open third tab → different room → verify isolation

## 📁 Structure

```
socketio-chat/
├── server/         # Express + Socket.io
├── client/         # React (Vite)
├── prompts.md      # Prompt engineering log
└── README.md
```

## 👤 Author

Yash Raj
Software Developer Intern at ProDesk IT

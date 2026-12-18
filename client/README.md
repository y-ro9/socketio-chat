# Frontend (React + Vite)

Real-time chat UI consuming the Socket.io backend via `socket.io-client`.

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Vite** — build tooling / dev server
- **socket.io-client** — WebSocket client

## 🚀 Local Setup

```bash
cd client
npm install
npm run dev
```
Frontend runs on http://localhost:5173

## Environment Variable

Create .env.local in client/:
```text

VITE_BACKEND_URL=http://localhost:5000
```

For production (Vercel), set:
```text

VITE_BACKEND_URL=https://socketio-backend-6fj7.onrender.com
```

## ✨ Features
### Phase 1 — Base MVP (P0)

    Persistent Socket.io connection on mount

    Text input → message broadcast → DOM render

### Phase 2 — Identity & Typing (P1)

    Username prompt before joining

    Messages formatted as [Username]: text

    Typing indicator with 1500ms debounce

### Phase 3 — Room Isolation (P2)

    Room selector: General / Tech Support

    Only messages from the subscribed room appear

## 🧹 React 18 StrictMode Handling

socket.disconnect() in useEffect cleanup prevents duplicate connections in dev mode:
```jsx

return () => {
  socket.disconnect();
  socketRef.current = null;
};
```

## 🌐 Deployment

Deployed on Vercel.

    Root Directory: client

    Framework Preset: Vite

    Env Var: VITE_BACKEND_URL = Render backend URL

Live URL: https://socketio-chat.vercel.app

## 📁 Structure
```text

client/
├── src/
│   ├── App.jsx        # Main chat component
│   ├── App.css        # Styles
│   ├── main.jsx       # React entry
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

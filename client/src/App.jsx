import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import './App.css';

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || 'https://socketio-backend-6fj7.onrender.com';

function App() {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('General');
  const [joined, setJoined] = useState(false);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [typingUsers, setTypingUsers] = useState([]);

  const socketRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!joined) return;

    const socket = io(BACKEND_URL, { autoConnect: true });
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('✅ Connected:', socket.id);
      socket.emit('join-room', { username, room });
    });

    socket.on('message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on('typing', ({ username: typingUser, isTyping }) => {
      setTypingUsers((prev) => {
        if (isTyping) {
          return prev.includes(typingUser) ? prev : [...prev, typingUser];
        }
        return prev.filter((u) => u !== typingUser);
      });
    });

    socket.on('room-users', ({ message }) => {
      setMessages((prev) => [...prev, { system: true, text: message }]);
    });

    // React 18 StrictMode cleanup
    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [joined, username, room]);

  const handleJoin = (e) => {
    e.preventDefault();
    if (username.trim()) setJoined(true);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (messageInput.trim() && socketRef.current) {
      socketRef.current.emit('message', {
        room,
        username,
        text: messageInput.trim(),
      });
      setMessageInput('');
      socketRef.current.emit('typing', { room, username, isTyping: false });
    }
  };

  const handleTyping = (e) => {
    setMessageInput(e.target.value);
    if (!socketRef.current) return;

    socketRef.current.emit('typing', { room, username, isTyping: true });

    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socketRef.current?.emit('typing', {
        room,
        username,
        isTyping: false,
      });
    }, 1500);
  };

  if (!joined) {
    return (
      <div className="container">
        <div className="join-box">
          <h1>💬 Socket.io Chat</h1>
          <form onSubmit={handleJoin}>
            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <select value={room} onChange={(e) => setRoom(e.target.value)}>
              <option value="General">General</option>
              <option value="Tech Support">Tech Support</option>
            </select>
            <button type="submit">Join Room</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="chat-box">
        <div className="header">
          <h2>Room: {room}</h2>
          <span>👤 {username}</span>
        </div>
        <div className="messages">
          {messages.map((m, i) => (
            <div key={i} className={m.system ? 'system-msg' : 'msg'}>
              {m.system ? m.text : `[${m.username}]: ${m.text}`}
            </div>
          ))}
        </div>
        <div className="typing-indicator">
          {typingUsers.length > 0 &&
            `${typingUsers.join(', ')} ${
              typingUsers.length === 1 ? 'is' : 'are'
            } typing...`}
        </div>
        <form onSubmit={handleSend} className="input-form">
          <input
            type="text"
            placeholder="Type a message..."
            value={messageInput}
            onChange={handleTyping}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default App;

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

app.get('/', (req, res) => {
  res.send('🚀 Socket.io server is running');
});

io.on('connection', (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // Phase 2 + Phase 3: Join room with identity
  socket.on('join-room', ({ username, room }) => {
    socket.join(room);
    socket.username = username;
    socket.room = room;

    console.log(`👤 ${username} joined room: ${room}`);

    // Notify everyone in the room (including sender)
    io.to(room).emit('room-users', {
      message: `${username} joined ${room}`,
      username,
    });
  });

  // Phase 1: Broadcast message to room
  socket.on('message', ({ room, username, text }) => {
    io.to(room).emit('message', {
      username,
      text,
      timestamp: new Date().toISOString(),
    });
  });

  // Phase 2: Typing indicator
  socket.on('typing', ({ room, username, isTyping }) => {
    socket.to(room).emit('typing', { username, isTyping });
  });

  socket.on('disconnect', () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

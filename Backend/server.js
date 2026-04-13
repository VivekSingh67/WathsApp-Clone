const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const { createServer } = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

app.use(cors({
    origin: '*', // Adjust this to match your frontend URL in production
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json({ limit: '50mb' })); // to parse JSON request bodies

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*', // Adjust this to match your frontend URL in production
    methods: ['GET', 'POST'],
  },
});

app.get('/', (req, res) => {
  res.send('WhatsApp Clone Backend API is running...');
});

// Use Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/chats', require('./routes/chatRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));
app.use('/api/calls', require('./routes/callRoutes'));
app.use('/api/status', require('./routes/statusRoutes')); // Added Status Route

// Socket.io logic
io.on('connection', (socket) => {
  console.log('User connected via Socket.io:', socket.id);

  socket.on('setup', (userData) => {
    socket.join(userData._id);
    console.log(`User ${userData.name} setup basic socket group.`);
    socket.emit('connected');
  });

  socket.on('join chat', (room) => {
    socket.join(room);
    console.log('User joined room: ' + room);
  });

  socket.on('typing', (room) => socket.in(room).emit('typing'));
  socket.on('stop typing', (room) => socket.in(room).emit('stop typing'));

  socket.on('new message', (newMessageReceived) => {
    var chat = newMessageReceived.chat;
    if (!chat.users) return console.log('chat.users not defined');
    chat.users.forEach(user => {
        if (user._id == newMessageReceived.sender._id) return;
        socket.in(user._id).emit('message received', newMessageReceived);
    });
  });

  socket.on('edit message', (updatedMessage) => {
    var chat = updatedMessage.chat;
    if (!chat.users) return;
    chat.users.forEach(user => {
        if (user._id == updatedMessage.sender._id) return;
        socket.in(user._id).emit('message edited', updatedMessage);
    });
  });

  socket.on('delete message', (data) => {
    // data contains { chatId, messageId }
    // We broadcast this to the whole chat room except sender
    socket.in(data.chatId).emit('message deleted', data);
  });

  socket.on('mark as read', ({ chatId, users }) => {
     if (!users) return;
     users.forEach(user => {
        // Broadcast the read receipt to other users in the chat
        socket.in(user._id).emit('messages read', chatId);
     });
  });

  // Call Signaling Logic
  socket.on('call user', ({ userToCall, signalData, from, name, isVideo }) => {
    console.log(`Call from ${name} (${from}) to ${userToCall} (Video: ${isVideo})`);
    socket.in(userToCall).emit('incoming call', { signal: signalData, from, name, isVideo, callerId: from });
  });

  socket.on('answer call', (data) => {
    console.log(`Answering call to ${data.to}`);
    socket.in(data.to).emit('call accepted', data.signal);
  });

  socket.on('ice candidate', (data) => {
    socket.in(data.to).emit('ice candidate', data.candidate);
  });

  socket.on('end call', (data) => {
    socket.in(data.to).emit('call ended');
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

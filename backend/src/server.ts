import http from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import app from './app';
import connectDB from './config/database';
import logger from './config/logger';

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Setup simple socket connections
io.on('connection', (socket) => {
  logger.info(`New client connected: ${socket.id}`);

  // Join a match room
  socket.on('joinMatch', (matchId) => {
    socket.join(matchId);
    logger.info(`Socket ${socket.id} joined match ${matchId}`);
  });

  socket.on('disconnect', () => {
    logger.info(`Client disconnected: ${socket.id}`);
  });
});

// Pass io to Express app to use in controllers/services
app.set('socketio', io);

server.listen(PORT, () => {
  logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';

interface SocketUser {
  id: string;
  name: string;
  role: string;
}

export const setupSocketHandlers = (io: Server) => {
  // Auth middleware for sockets
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication required'));
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as SocketUser;
      (socket as any).user = decoded;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const user = (socket as any).user as SocketUser;
    console.log(`[Socket] User connected: ${user?.id}`);

    // Join personal notification room
    socket.join(`user:${user?.id}`);

    // Join course chat room
    socket.on('join:room', (courseId: string) => {
      socket.join(`course:${courseId}`);
      socket.to(`course:${courseId}`).emit('user:joined', { userId: user.id, name: user.name });
    });

    // Send message in course chat
    socket.on('message:send', (data: { courseId: string; content: string }) => {
      const message = {
        id: `msg_${Date.now()}`,
        content: data.content,
        sender: { id: user.id, name: user.name },
        createdAt: new Date().toISOString(),
      };
      io.to(`course:${data.courseId}`).emit('message:new', message);
    });

    // Typing indicator
    socket.on('typing:start', (courseId: string) => {
      socket.to(`course:${courseId}`).emit('typing', { userId: user.id, name: user.name });
    });

    socket.on('typing:stop', (courseId: string) => {
      socket.to(`course:${courseId}`).emit('stopped:typing', { userId: user.id });
    });

    socket.on('disconnect', () => {
      console.log(`[Socket] User disconnected: ${user?.id}`);
    });
  });
};

// Helper to push a real-time notification to a specific user
export const notifyUser = (io: Server, userId: string, notification: object) => {
  io.to(`user:${userId}`).emit('notification:new', notification);
};

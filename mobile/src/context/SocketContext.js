import React, { createContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { BASE_URL } from '../api/axios';

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Connect to the base URL without /api
    const socketUrl = BASE_URL.replace('/api', '');
    const newSocket = io(socketUrl);
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};

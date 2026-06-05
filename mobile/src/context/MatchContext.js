import React, { createContext, useState, useEffect, useContext } from 'react';
import { SocketContext } from './SocketContext';

export const MatchContext = createContext();

export const MatchProvider = ({ children }) => {
  const [activeMatch, setActiveMatch] = useState(null);
  const [innings, setInnings] = useState(null);
  const socket = useContext(SocketContext);

  useEffect(() => {
    if (!socket || !activeMatch) return;

    socket.emit('joinMatch', activeMatch._id);

    const handleScoreUpdate = (data) => {
      setInnings(data.innings);
    };

    const handleMatchUpdate = (match) => {
      setActiveMatch(match);
    };

    const handleMatchEnd = (match) => {
      setActiveMatch(match);
    };

    socket.on('score:update', handleScoreUpdate);
    socket.on('match:update', handleMatchUpdate);
    socket.on('match:end', handleMatchEnd);

    return () => {
      socket.off('score:update', handleScoreUpdate);
      socket.off('match:update', handleMatchUpdate);
      socket.off('match:end', handleMatchEnd);
    };
  }, [socket, activeMatch]);

  return (
    <MatchContext.Provider value={{ activeMatch, setActiveMatch, innings, setInnings }}>
      {children}
    </MatchContext.Provider>
  );
};

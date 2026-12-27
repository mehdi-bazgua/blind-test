import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export type ConnectionState = 'connecting' | 'connected' | 'lost';

export function useConnection(): ConnectionState {
  const [state, setState] = useState<ConnectionState>('connecting');

  useEffect(() => {
    const socket = io({
      transports: ['websocket', 'polling'],
      tryAllTransports: true,
    });
    socket.on('connect', () => setState('connected'));
    socket.on('disconnect', () => setState('lost'));
    socket.on('connect_error', () => setState('lost'));
    return () => {
      socket.off();
      socket.close();
    };
  }, []);

  return state;
}

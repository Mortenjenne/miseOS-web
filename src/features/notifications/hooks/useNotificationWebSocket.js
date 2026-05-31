import { useEffect, useRef } from 'react';

const WS_BASE_URL = 'wss://miseos-api.corral.dk/api/v1/notifications';
const MAX_RETRY_DELAY = 15000;

const useNotificationSocket = (token, onMessage) => {
  const wsRef = useRef(null);
  const stoppedRef = useRef(false);
  const retryRef = useRef(0);
  const onMessageRef = useRef(onMessage);

  useEffect(() => {
    onMessageRef.current = onMessage;
  });

  useEffect(() => {
    if (!token) return;
    stoppedRef.current = false;

    const connect = () => {
      const url = `${WS_BASE_URL}?token=${encodeURIComponent(token)}`;
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        retryRef.current = 0;
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          onMessageRef.current?.(message);
        } catch {
          console.warn('Failed to parse WebSocket message', event.data);
        }
      };

      ws.onclose = (event) => {
        if (stoppedRef.current) return;
        if (event.code === 1008) return;
        const delay = Math.min(1000 * 2 ** retryRef.current, MAX_RETRY_DELAY);
        retryRef.current++;
        setTimeout(connect, delay);
      };

      ws.onerror = () => {
        ws.close();
      };
    };

    connect();

    return () => {
      stoppedRef.current = true;
      wsRef.current?.close();
    };
  }, [token]);
};

export default useNotificationSocket;

import { useState, useEffect, useRef } from "react";

export function useConsoleWebSocket(serverId: number) {
  const [logs, setLogs] = useState<string[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!serverId) return;

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/servers/${serverId}/console`;
    
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => setIsConnected(true);
    ws.onclose = () => setIsConnected(false);
    
    ws.onmessage = (event) => {
      setLogs(prev => {
        const newLogs = [...prev, event.data];
        // Keep last 1000 lines to prevent memory issues
        return newLogs.slice(-1000);
      });
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [serverId]);

  const clearLogs = () => setLogs([]);

  return { logs, isConnected, clearLogs };
}

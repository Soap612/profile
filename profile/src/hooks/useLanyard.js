import { useState, useEffect } from 'react';

export function useLanyard(userId) {
    const [data, setData] = useState(null);

    useEffect(() => {
        if (!userId) return;
        let heartbeatTimer = null;
        const ws = new WebSocket('wss://api.lanyard.rest/socket');

        ws.onopen = () => {
            // Initialize immediately
        };

        ws.onmessage = (event) => {
            const message = JSON.parse(event.data);
            const { op, d } = message;

            if (op === 1) {
                // Hello opcode - time to identify
                const heartbeatInterval = d.heartbeat_interval;

                // Send Initialize
                ws.send(JSON.stringify({
                    op: 2,
                    d: { subscribe_to_ids: [userId] }
                }));

                // Start heartbeat loop
                if (heartbeatTimer) clearInterval(heartbeatTimer);
                heartbeatTimer = setInterval(() => {
                    if (ws.readyState === WebSocket.OPEN) {
                        ws.send(JSON.stringify({ op: 3 }));
                    }
                }, heartbeatInterval);
            } else if (op === 0) {
                // Dispatch event
                if (message.t === 'INIT_STATE' || message.t === 'PRESENCE_UPDATE') {
                    const presence = message.t === 'INIT_STATE' ? d[userId] : d;
                    if (presence) setData(presence);
                }
            }
        };

        ws.onclose = () => {
            if (heartbeatTimer) clearInterval(heartbeatTimer);
        };

        return () => {
            if (heartbeatTimer) clearInterval(heartbeatTimer);
            ws.close();
        };
    }, [userId]);

    return data;
}

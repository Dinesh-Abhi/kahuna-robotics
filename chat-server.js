import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8085 });

// Persistence: Store messages in memory
let messageHistory = [];

wss.on('connection', (ws) => {
  console.log('New client connected');

  // Send history to the new client
  ws.send(JSON.stringify({ type: 'history', data: messageHistory }));

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data);
      
      // Handle Clear Command
      if (message.type === 'clear') {
        console.log('Clearing all chat history');
        messageHistory = [];
        // Broadcast clear event to all clients
        wss.clients.forEach((client) => {
          if (client.readyState === 1) {
            client.send(JSON.stringify({ type: 'clear' }));
          }
        });
        return;
      }

      console.log('Received message:', message.sender);
      
      // Store in history
      messageHistory.push(message);
      
      // Keep only last 100 messages to avoid memory bloat
      if (messageHistory.length > 100) {
        messageHistory.shift();
      }

      // Broadcast to all clients
      const broadcastData = JSON.stringify(message);
      wss.clients.forEach((client) => {
        if (client.readyState === 1) {
          client.send(broadcastData);
        }
      });
    } catch (err) {
      console.error('Error processing message:', err);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

console.log('WebSocket server is running on ws://localhost:8085');

const WebSocket = require('ws');
const EventEmitter = require('events');

class WebSocketService extends EventEmitter {
  constructor(server, options = {}) {
    super();
    this.wss = new WebSocket.Server({ server, ...options });
    this.clients = new Set();

    this.wss.on('connection', (ws, req) => {
      ws.isAlive = true;
      this.clients.add(ws);
      this.emit('connection', ws, req);

      ws.on('message', (data) => {
        this.emit('message', ws, data);
      });

      ws.on('pong', () => {
        ws.isAlive = true;
      });

      ws.on('close', (code, reason) => {
        this.clients.delete(ws);
        this.emit('close', ws, code, reason);
      });

      ws.on('error', (err) => {
        this.emit('error', ws, err);
      });
    });

    // Heartbeat to detect dead connections
    const heartbeatInterval = options.heartbeatInterval || 30000;
    this._interval = setInterval(() => {
      this.wss.clients.forEach((ws) => {
        if (!ws.isAlive) {
          ws.terminate();
          return;
        }
        ws.isAlive = false;
        ws.ping(() => {});
      });
    }, heartbeatInterval);
  }

  broadcast(data, filter) {
    const message = typeof data === 'string' ? data : JSON.stringify(data);
    this.wss.clients.forEach((ws) => {
      if (ws.readyState === WebSocket.OPEN && (!filter || filter(ws))) {
        ws.send(message);
      }
    });
  }

  sendTo(client, data) {
    if (client.readyState === WebSocket.OPEN) {
      const message = typeof data === 'string' ? data : JSON.stringify(data);
      client.send(message);
    }
  }

  close() {
    clearInterval(this._interval);
    this.wss.close();
    this.clients.forEach((ws) => ws.terminate());
    this.clients.clear();
  }
}

module.exports = WebSocketService;

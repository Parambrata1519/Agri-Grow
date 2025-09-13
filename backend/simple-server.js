// Simple test server to check if Node.js is working
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: 'AgroAI Server is running!',
    status: 'OK',
    timestamp: new Date().toISOString()
  }));
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 AgroAI Simple Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}`);
});

module.exports = server;

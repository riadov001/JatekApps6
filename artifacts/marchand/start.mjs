import http from 'http';

const PORT = parseInt(process.env.PORT || '20471', 10);

// Minimal health-check server - keeping this simple to verify health check passes.
// If this works, we'll add Metro back as a child process.
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Marchand OK\n');
});

server.on('error', (err) => {
  console.error('[marchand] Server error:', err);
  process.exit(1);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[marchand] Health-check server listening on port ${PORT}`);
});

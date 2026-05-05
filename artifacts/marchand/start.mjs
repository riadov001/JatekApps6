import { spawn } from 'child_process';
import http from 'http';

const PORT = parseInt(process.env.PORT || '20471', 10);
const METRO_PORT = 20480;

// Health-check server on the assigned port — starts immediately so
// the Replit path-proxy health check always gets a 200 response.
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Marchand Expo running (Metro on :' + METRO_PORT + ')\n');
});

server.on('error', (err) => {
  console.error('[marchand] Health server error:', err.message);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[marchand] Health-check server listening on port ${PORT}`);
  startMetro();
});

function startMetro() {
  const env = {
    ...process.env,
    EXPO_PACKAGER_PROXY_URL: `https://${process.env.REPLIT_EXPO_DEV_DOMAIN}`,
    EXPO_PUBLIC_DOMAIN: process.env.REPLIT_DEV_DOMAIN,
    EXPO_PUBLIC_REPL_ID: process.env.REPL_ID,
    REACT_NATIVE_PACKAGER_HOSTNAME: process.env.REPLIT_DEV_DOMAIN,
  };

  const metro = spawn(
    './node_modules/.bin/expo',
    ['start', '--port', String(METRO_PORT)],
    {
      cwd: '/home/runner/workspace/temp-merchant/artifacts/marchand',
      env,
      stdio: 'inherit',
    }
  );

  metro.on('error', (err) => {
    console.error('[marchand] Metro spawn error:', err.message);
    // Restart Metro after a delay rather than killing health server
    setTimeout(startMetro, 5000);
  });

  metro.on('exit', (code, signal) => {
    if (signal === 'SIGTERM' || signal === 'SIGINT') {
      // Graceful shutdown — exit everything
      server.close();
      process.exit(0);
    }
    console.log(`[marchand] Metro exited (code=${code}), restarting in 5s...`);
    setTimeout(startMetro, 5000);
  });

  process.on('SIGTERM', () => {
    metro.kill('SIGTERM');
  });

  process.on('SIGINT', () => {
    metro.kill('SIGINT');
  });
}

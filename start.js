import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Starting BNSR SPORTS COMPLEX STADIUMS APP...');

// 1. Start Backend on port 5000
const backend = spawn('node', ['server.js'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: 'inherit',
  env: { ...process.env, PORT: '5000' }
});

backend.on('error', (err) => {
  console.error('Failed to start backend:', err);
});

// 2. Start Frontend on port 5173
const frontend = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'frontend'),
  stdio: 'inherit'
});

frontend.on('error', (err) => {
  console.error('Failed to start frontend:', err);
});

// Handle termination cleanly
const shutdown = () => {
  console.log('\nShutting down BNSR Sports Complex App servers...');
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

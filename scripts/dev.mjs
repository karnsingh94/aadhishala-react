import { spawn } from 'node:child_process';

const server = spawn('node', ['server/index.js'], { stdio: 'inherit' });
const vite = spawn('npx', ['vite'], { stdio: 'inherit', shell: true });

const shutdown = () => {
  server.kill('SIGTERM');
  vite.kill('SIGTERM');
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

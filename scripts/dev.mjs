import { spawn } from 'node:child_process';
import path from 'node:path';

const children = [];
let shuttingDown = false;

function startProcess(label, command, args) {
  const proc = spawn(command, args, {
    stdio: 'inherit',
    shell: false,
    env: process.env,
  });

  proc.on('exit', (code) => {
    if (!shuttingDown && code !== 0) {
      console.error(`[${label}] exited with code ${code}`);
      shutdown(code || 1);
    }
  });

  children.push(proc);
  return proc;
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) {
      child.kill();
    }
  }
  process.exit(exitCode);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

const viteBin = path.resolve('node_modules', 'vite', 'bin', 'vite.js');
startProcess('backend', process.execPath, ['server/index.mjs']);
startProcess('vite', process.execPath, [viteBin, '--port', '5173', '--host', '127.0.0.1']);

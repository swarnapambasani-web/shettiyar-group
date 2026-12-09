import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

async function isBackendRunning() {
  try {
    const res = await fetch('http://127.0.0.1:4000/api/health');
    return res.ok;
  } catch {
    return false;
  }
}

let serverProc = null;
if (!(await isBackendRunning())) {
  serverProc = spawn(process.execPath, [path.join(__dirname, 'index.mjs')], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
  });
}

const viteProc = spawn(
  process.execPath,
  [path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js'), ...process.argv.slice(2)],
  {
    cwd: ROOT_DIR,
    stdio: 'inherit',
  }
);

function shutdown(code = 0) {
  if (serverProc && !serverProc.killed) {
    serverProc.kill();
  }
  if (viteProc && !viteProc.killed) {
    viteProc.kill();
  }
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
viteProc.on('exit', (code) => shutdown(code ?? 0));

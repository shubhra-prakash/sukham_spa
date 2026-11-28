import { spawn } from 'child_process';

const processes = [
  spawn('npm', ['--prefix', 'server', 'run', 'dev'], {
    stdio: 'inherit',
    shell: true,
  }),
  spawn('npm', ['--prefix', 'client', 'run', 'dev'], {
    stdio: 'inherit',
    shell: true,
  }),
];

function shutdown() {
  for (const proc of processes) {
    if (!proc.killed) {
      proc.kill();
    }
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

for (const proc of processes) {
  proc.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown();
    }
  });
}

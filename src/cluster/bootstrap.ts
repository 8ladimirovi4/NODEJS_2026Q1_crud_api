import cluster from 'node:cluster';
import os from 'node:os';
import { config } from '../config/index.js';
import { handleWorkerProductMessage } from './ipc-primary.js';
import { startLoadBalancer } from './load-balancer.js';
import { startServer } from '../server.js';

function resolveWorkerCount(): number {
  const raw = process.env.CLUSTER_WORKERS;
  if (raw !== undefined && raw !== '') {
    const n = parseInt(raw, 10);
    if (!Number.isNaN(n) && n >= 1) {
      return n;
    }
  }
  const parallelism = os.availableParallelism();
  return Math.max(1, parallelism - 1);
}

export async function runClusterMode(): Promise<void> {
  if (cluster.isPrimary) {
    const count = resolveWorkerCount();
    const workerPorts: number[] = [];
    for (let i = 0; i < count; i += 1) {
      workerPorts.push(config.PORT + 1 + i);
    }

    console.log(
      `[primary ${process.pid}] forking ${count} worker(s); load balancer ${config.HOST}:${config.PORT}; workers ${workerPorts.map((p) => `${config.HOST}:${p}`).join(', ')}`
    );

    for (let i = 0; i < count; i += 1) {
      const worker = cluster.fork({
        WORKER_PORT: String(workerPorts[i]),
      });
      worker.on('message', (msg) => {
        handleWorkerProductMessage(worker, msg);
      });
    }

    cluster.on('exit', (worker, code, signal) => {
      console.warn(
        `[primary] worker pid=${worker.process.pid} exited (code=${code}, signal=${signal})`
      );
    });

    await startLoadBalancer(config.PORT, config.HOST, workerPorts);
    return;
  }

  await startServer();
}

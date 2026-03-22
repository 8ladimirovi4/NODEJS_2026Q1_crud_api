import cluster from 'node:cluster';
import { buildApp } from './app.js';
import { config } from './config/index.js';

export const startServer = async (): Promise<void> => {
  const app = await buildApp({ logger: true });

  const workerPortRaw = process.env.WORKER_PORT;
  const listenPort =
    workerPortRaw !== undefined && workerPortRaw !== '' ? parseInt(workerPortRaw, 10) : config.PORT;
  if (Number.isNaN(listenPort)) {
    throw new Error('WORKER_PORT must be a valid number');
  }

  const listenHost =
    workerPortRaw !== undefined && workerPortRaw !== '' ? '127.0.0.1' : config.HOST || 'localhost';
  try {
    await app.listen({
      port: listenPort,
      host: listenHost,
    });
    const role = cluster.isWorker ? 'worker' : 'server';
    console.log(`[${role} ${process.pid}] Server listening on ${listenHost}:${listenPort}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }

  const listeners = ['SIGINT', 'SIGTERM'];
  for (const signal of listeners) {
    process.on(signal, () => {
      void (async () => {
        try {
          await app.close();
        } catch (error) {
          console.error(error);
        }
        process.exit(0);
      })();
    });
  }
};

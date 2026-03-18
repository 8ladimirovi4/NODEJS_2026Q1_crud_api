import { buildApp } from './app.js';
import { config } from './config/index.js';

const startServer = async (): Promise<void> => {
  const app = await buildApp({ logger: true });

  try {
    await app.listen({
      port: config.PORT,
      host: config.HOST || 'localhost',
    });
    console.log(`Server works in PORT ${config.PORT}`);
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

startServer().catch((error) => console.error(error));

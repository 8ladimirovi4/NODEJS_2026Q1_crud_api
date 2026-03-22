import { config } from './config/index.js';
import { runClusterMode } from './cluster/bootstrap.js';
import { startServer } from './server.js';

const main = async (): Promise<void> => {
  if (config.clusterMode) {
    await runClusterMode();
    return;
  }
  await startServer();
};

main().catch((error) => console.error(error));

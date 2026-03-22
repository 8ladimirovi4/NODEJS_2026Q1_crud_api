import dotenv from 'dotenv';

dotenv.config();

interface Config {
  PORT: number;
  HOST: string;
  API_PREFIX: string;
  clusterMode: boolean;
}

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const HOST = process.env.HOST || 'localhost';
const API_PREFIX = '/api';
const clusterMode = process.env.CLUSTER_MODE === '1' || process.env.CLUSTER_MODE === 'true';

export const config: Config = {
  PORT,
  HOST,
  API_PREFIX,
  clusterMode,
};

if (Number.isNaN(config.PORT)) {
  throw new Error('ERROR: PORT in .env must be a number!');
}

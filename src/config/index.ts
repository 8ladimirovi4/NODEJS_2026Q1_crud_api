import dotenv from 'dotenv';

dotenv.config();

interface Config {
  PORT: number;
  HOST: string;
}

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const HOST = process.env.HOST || 'localhost';

export const config: Config = {
  PORT,
  HOST,
};

if (Number.isNaN(config.PORT)) {
  throw new Error('ERROR: PORT in .env must be a number!');
}

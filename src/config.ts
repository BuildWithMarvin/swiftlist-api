import 'dotenv/config';
import { requireEnv } from './utils/requireEnv.js';

export const config = {
  db: {
    supabaseConnectionString: requireEnv('SUPABASE_CONNECTION_STRING'),
    maxConnections: 20,
    connectionTimeoutMillis: 2000,
    idleTimeoutMillis: 30000
  },
  redis: {
    host: requireEnv('REDIS_HOST'),
    port: 6379,
    password: requireEnv('REDIS_PASSWORD')
  },
  port: Number(process.env.PORT) || 3000
};

export default config;  
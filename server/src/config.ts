import { fileURLToPath } from 'node:url';

export interface Config {
  databaseUrl: string;
  port: number;
  clientDir: string | undefined;
}

export function readConfig(env: NodeJS.ProcessEnv): Config {
  if (!env.DATABASE_URL) {
    throw new Error('DATABASE_URL est manquante (voir .env.example)');
  }
  const port = Number(env.PORT ?? 3100);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT est invalide : ${env.PORT}`);
  }
  return {
    databaseUrl: env.DATABASE_URL,
    port,
    // En développement, c'est Vite qui sert le client.
    clientDir:
      env.NODE_ENV === 'production'
        ? fileURLToPath(new URL('../../client/dist', import.meta.url))
        : undefined,
  };
}

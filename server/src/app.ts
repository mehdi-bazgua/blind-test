import helmet from '@fastify/helmet';
import fastifyStatic from '@fastify/static';
import Fastify from 'fastify';
import pg from 'pg';
import { Server } from 'socket.io';

interface AppOptions {
  databaseUrl: string;
  clientDir?: string | undefined;
  logger?: boolean;
}

export async function buildApp({
  databaseUrl,
  clientDir,
  logger = false,
}: AppOptions) {
  const app = Fastify({ logger });
  const io = new Server(app.server, {
    serveClient: false,
    maxHttpBufferSize: 10_000,
  });
  const pool = new pg.Pool({
    connectionString: databaseUrl,
    connectionTimeoutMillis: 2000,
    query_timeout: 2000,
  });
  // Sans écouteur, une coupure de la base arrêterait le processus.
  pool.on('error', (error) => app.log.error(error));

  await app.register(helmet, {
    contentSecurityPolicy: {
      // Le HTTPS est géré par le proxy ; cette directive casserait le local.
      directives: { upgradeInsecureRequests: null },
    },
  });
  app.addHook('onRequest', async (_request, reply) => {
    reply.header('X-Robots-Tag', 'noindex, nofollow');
  });

  app.get('/health', { logLevel: 'warn' }, async (request, reply) => {
    try {
      await pool.query('select 1');
      return { status: 'ok' };
    } catch (error) {
      request.log.error(error);
      return reply.code(503).send({ status: 'database_unavailable' });
    }
  });

  if (clientDir) {
    await app.register(fastifyStatic, { root: clientDir });
  }

  app.addHook('preClose', async () => {
    io.disconnectSockets(true);
    io.engine.close();
  });
  app.addHook('onClose', async () => {
    await pool.end();
  });

  return app;
}

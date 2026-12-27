import { buildApp } from './app.ts';
import { readConfig } from './config.ts';

const { port, ...options } = readConfig(process.env);
const app = await buildApp({ ...options, logger: true });

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.once(signal, () => app.close());
}

await app.listen({ port, host: '0.0.0.0' });

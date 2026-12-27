import { defineConfig } from 'vitest/config';

declare module 'vitest' {
  export interface ProvidedContext {
    databaseUrl: string;
  }
}

export default defineConfig({
  test: {
    include: ['server/src/**/*.test.ts'],
    provide: {
      databaseUrl:
        process.env.DATABASE_URL ??
        'postgres://blindtest:blindtest@localhost:5433/blindtest',
    },
  },
});

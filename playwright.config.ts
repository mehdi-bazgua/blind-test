import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:3101';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: [
    { name: 'ordinateur', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['iPhone 15'] },
  ],
  webServer: {
    command: 'pnpm build && node server/src/index.ts',
    url: `${url}/health`,
    env: {
      NODE_ENV: 'production',
      PORT: '3101',
      DATABASE_URL:
        process.env.DATABASE_URL ??
        'postgres://blindtest:blindtest@localhost:5433/blindtest',
    },
  },
});

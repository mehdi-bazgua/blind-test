import { expect, test, type WebSocketRoute } from '@playwright/test';

test('deux joueurs se connectent en même temps', async ({ browser }) => {
  const contexts = await Promise.all([
    browser.newContext(),
    browser.newContext(),
  ]);
  const pages = await Promise.all(contexts.map((c) => c.newPage()));
  await Promise.all(pages.map((page) => page.goto('/')));
  for (const page of pages) {
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Blind-test',
    );
    await expect(page.getByRole('status')).toHaveText('Connecté au serveur');
  }
  await Promise.all(contexts.map((context) => context.close()));
});

test('la page signale une coupure puis se reconnecte', async ({ page }) => {
  let online = true;
  let socket: WebSocketRoute | undefined;
  await page.routeWebSocket(/socket\.io/, (ws) => {
    if (!online) {
      ws.close();
      return;
    }
    socket = ws;
    ws.connectToServer();
  });
  await page.route(/socket\.io/, (route) =>
    online ? route.continue() : route.abort(),
  );
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('Connecté au serveur');
  await expect.poll(() => socket).toBeDefined();

  online = false;
  await socket?.close();
  await expect(page.getByRole('status')).toContainText('Connexion perdue');

  online = true;
  await expect(page.getByRole('status')).toHaveText('Connecté au serveur', {
    timeout: 15_000,
  });
});

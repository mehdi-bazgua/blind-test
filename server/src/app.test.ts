import type { AddressInfo } from 'node:net';
import { io } from 'socket.io-client';
import { afterEach, describe, expect, inject, it } from 'vitest';
import { buildApp } from './app.ts';

let app: Awaited<ReturnType<typeof buildApp>>;

afterEach(() => app.close());

describe('/health', () => {
  it('répond ok quand la base répond', async () => {
    app = await buildApp({ databaseUrl: inject('databaseUrl') });
    const response = await app.inject('/health');
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok' });
  });

  it('répond 503 sans détail quand la base est arrêtée', async () => {
    app = await buildApp({ databaseUrl: 'postgres://u:secret@127.0.0.1:1/x' });
    const response = await app.inject('/health');
    expect(response.statusCode).toBe(503);
    expect(response.json()).toEqual({ status: 'database_unavailable' });
  });

  it('demande aux moteurs de recherche de ne pas indexer', async () => {
    app = await buildApp({ databaseUrl: inject('databaseUrl') });
    const response = await app.inject('/health');
    expect(response.headers['x-robots-tag']).toBe('noindex, nofollow');
  });
});

describe('temps réel', () => {
  it('accepte une connexion WebSocket et la ferme à l’arrêt', async () => {
    app = await buildApp({ databaseUrl: inject('databaseUrl') });
    await app.listen({ port: 0, host: '127.0.0.1' });
    const { port } = app.server.address() as AddressInfo;
    const socket = io(`http://127.0.0.1:${port}`, {
      transports: ['websocket'],
      reconnection: false,
    });
    await new Promise<void>((resolve, reject) => {
      socket.on('connect', resolve);
      socket.on('connect_error', reject);
    });
    const disconnected = new Promise((resolve) =>
      socket.on('disconnect', resolve),
    );
    await app.close();
    await disconnected;
    expect(socket.connected).toBe(false);
  });
});

import { describe, expect, it } from 'vitest';
import { readConfig } from './config.ts';

const DATABASE_URL = 'postgres://localhost/test';

describe('readConfig', () => {
  it('utilise le port 3100 par défaut', () => {
    expect(readConfig({ DATABASE_URL }).port).toBe(3100);
  });

  it('refuse une base manquante', () => {
    expect(() => readConfig({})).toThrow('DATABASE_URL');
  });

  it.each(['abc', '0', '70000', '3.5'])('refuse le port %s', (PORT) => {
    expect(() => readConfig({ DATABASE_URL, PORT })).toThrow('PORT');
  });

  it('ne sert le client qu’en production', () => {
    expect(readConfig({ DATABASE_URL }).clientDir).toBeUndefined();
    expect(
      readConfig({ DATABASE_URL, NODE_ENV: 'production' }).clientDir,
    ).toMatch(/client\/dist$/);
  });
});

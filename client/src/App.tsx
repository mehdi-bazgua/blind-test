import { type ConnectionState, useConnection } from './useConnection.ts';

const messages: Record<ConnectionState, string> = {
  connecting: 'Connexion au serveur…',
  connected: 'Connecté au serveur',
  lost: 'Connexion perdue, nouvelle tentative…',
};

export function App() {
  const state = useConnection();
  return (
    <main>
      <h1>Blind-test</h1>
      <p>Le duel musical en un contre un. Bientôt ici.</p>
      <p role="status" className={`status ${state}`}>
        {messages[state]}
      </p>
    </main>
  );
}

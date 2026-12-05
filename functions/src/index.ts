import { initializeApp } from 'firebase-admin/app';
import { HttpsError, onCall } from 'firebase-functions/v2/https';

/**
 * CLOUD FUNCTIONS PLACEHOLDER.
 * These are the trust boundary for everything a client must not decide itself.
 * Each function below is intentionally UNIMPLEMENTED and says so; none pretends to work.
 */
initializeApp();

const NET_PROTOCOL_VERSION = 1;

/** Working: lets the client confirm that App Check and callable wiring are correct. */
export const healthCheck = onCall({ enforceAppCheck: true }, () => ({ ok: true, protocolVersion: NET_PROTOCOL_VERSION }));

function unimplemented(name: string, phase: string): never {
  throw new HttpsError('unimplemented', `${name} is not implemented yet (planned: ${phase}).`);
}

/** Phase 5: validates the request, writes a ticket to a server-owned queue. */
export const requestMatchmaking = onCall({ enforceAppCheck: true }, (req) => {
  if (!req.auth) throw new HttpsError('unauthenticated', 'Sign in first.');
  return unimplemented('requestMatchmaking', 'Phase 5');
});

/** Phase 5. */
export const cancelMatchmaking = onCall({ enforceAppCheck: true }, (req) => {
  if (!req.auth) throw new HttpsError('unauthenticated', 'Sign in first.');
  return unimplemented('cancelMatchmaking', 'Phase 5');
});

/** Phase 6: allocates a dedicated server and mints a short-lived per-player join token. */
export const allocateGameSession = onCall({ enforceAppCheck: true }, (req) => {
  if (!req.auth) throw new HttpsError('unauthenticated', 'Sign in first.');
  return unimplemented('allocateGameSession', 'Phase 6');
});

// Phase 9: an HTTPS endpoint (not callable) that dedicated game servers use to submit
// MatchResultSubmission payloads. It must verify the per-server signature before touching
// player progression. Clients must never be able to call it.

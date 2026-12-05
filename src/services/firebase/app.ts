import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import { env, isFirebaseConfigured } from '@/config/env';

let app: FirebaseApp | null = null;

/**
 * Lazily initialises Firebase. Returns null when env vars are missing so the UI
 * can fall back to the clearly-labelled offline preview instead of failing.
 */
export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured) return null;
  if (app) return app;
  app = getApps()[0] ?? initializeApp(env.firebase);

  if (env.appCheckSiteKey) {
    if (env.appCheckDebugToken) {
      (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
        env.appCheckDebugToken === 'true' ? true : env.appCheckDebugToken;
    }
    initializeAppCheck(app, { provider: new ReCaptchaV3Provider(env.appCheckSiteKey), isTokenAutoRefreshEnabled: true });
  }
  return app;
}

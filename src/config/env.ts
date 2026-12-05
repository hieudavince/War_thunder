/** Single place that reads import.meta.env. Only PUBLIC identifiers belong here. */
const e = import.meta.env;

export const env = {
  firebase: {
    apiKey: e.VITE_FIREBASE_API_KEY as string | undefined,
    authDomain: e.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
    projectId: e.VITE_FIREBASE_PROJECT_ID as string | undefined,
    storageBucket: e.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
    messagingSenderId: e.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
    appId: e.VITE_FIREBASE_APP_ID as string | undefined,
  },
  appCheckSiteKey: (e.VITE_APP_CHECK_SITE_KEY as string | undefined) || undefined,
  appCheckDebugToken: (e.VITE_APP_CHECK_DEBUG_TOKEN as string | undefined) || undefined,
  useEmulators: e.VITE_USE_FIREBASE_EMULATORS === 'true',
  assetBaseUrl: ((e.VITE_ASSET_BASE_URL as string | undefined) ?? '').replace(/\/$/, ''),
} as const;

export const isFirebaseConfigured = Boolean(env.firebase.apiKey && env.firebase.projectId && env.firebase.appId);

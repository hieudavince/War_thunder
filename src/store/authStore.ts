import { create } from 'zustand';
import type { Account } from '@/types';
import { MOCK_ACCOUNT } from '@/data/mockPlayer';
import { authService, toAccount } from '@/services/firebase/authService';
import { playerService } from '@/services/firebase/playerService';

export type AuthStatus = 'initializing' | 'authenticated' | 'anonymous' | 'offline-preview';

interface AuthState {
  status: AuthStatus;
  account: Account | null;
  error: string | null;
  initialize: () => void;
  signIn: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, callsign: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  /** Explicit, clearly-labelled mode with fabricated data and no backend. */
  enterOfflinePreview: () => void;
  clearError: () => void;
}

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/email-already-in-use': 'That email already has an account. Sign in instead.',
  'auth/weak-password': 'Use a password with at least 6 characters.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
};

function describe(err: unknown): string {
  const code = (err as { code?: string }).code;
  if (code && MESSAGES[code]) return MESSAGES[code];
  if (err instanceof Error && err.name !== 'FirebaseError') return err.message;
  return 'Something went wrong. Check your connection and try again.';
}

let initialised = false;

export const useAuthStore = create<AuthState>((set, get) => ({
  status: 'initializing',
  account: null,
  error: null,

  initialize: () => {
    if (initialised) return;
    initialised = true;
    const unsubscribe = authService.subscribe(async (user) => {
      if (get().status === 'offline-preview') return;
      if (user) set({ status: 'authenticated', account: await toAccount(user) });
      else set({ status: 'anonymous', account: null });
    });
    if (!unsubscribe) set({ status: 'anonymous' }); // Firebase not configured
  },

  signIn: async (email, password) => {
    set({ error: null });
    try { await authService.signIn(email, password); return true; }
    catch (err) { set({ error: describe(err) }); return false; }
  },

  register: async (email, password, callsign) => {
    set({ error: null });
    try {
      const user = await authService.register(email, password, callsign);
      await playerService.create(user.uid, callsign);
      return true;
    } catch (err) { set({ error: describe(err) }); return false; }
  },

  signOut: async () => {
    await authService.signOut();
    set({ status: 'anonymous', account: null });
  },

  enterOfflinePreview: () => set({ status: 'offline-preview', account: MOCK_ACCOUNT, error: null }),
  clearError: () => set({ error: null }),
}));

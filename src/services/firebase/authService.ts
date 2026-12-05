import {
  createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut,
  updateProfile, type User,
} from 'firebase/auth';
import type { Account } from '@/types';
import { getAuthClient } from './clients';

export class BackendNotConfiguredError extends Error {
  constructor() { super('Firebase is not configured. Copy .env.example to .env.local and fill in your project values.'); }
}

function requireAuth() {
  const auth = getAuthClient();
  if (!auth) throw new BackendNotConfiguredError();
  return auth;
}

/** Roles come from custom claims set by trusted server code, never from the client. */
export async function toAccount(user: User): Promise<Account> {
  const token = await user.getIdTokenResult();
  const roles: Account['roles'] = Array.isArray(token.claims.roles) ? (token.claims.roles as Account['roles']) : ['player'];
  return {
    uid: user.uid, email: user.email, emailVerified: user.emailVerified, roles, status: 'active',
    createdAt: user.metadata.creationTime ? new Date(user.metadata.creationTime).toISOString() : new Date().toISOString(),
    lastLoginAt: user.metadata.lastSignInTime ? new Date(user.metadata.lastSignInTime).toISOString() : new Date().toISOString(),
  };
}

export const authService = {
  async signIn(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(requireAuth(), email, password);
  },
  async register(email: string, password: string, callsign: string): Promise<User> {
    const cred = await createUserWithEmailAndPassword(requireAuth(), email, password);
    await updateProfile(cred.user, { displayName: callsign });
    return cred.user;
  },
  async signOut(): Promise<void> {
    const auth = getAuthClient();
    if (auth) await signOut(auth);
  },
  /** Returns an unsubscribe function, or null when Firebase is not configured. */
  subscribe(listener: (user: User | null) => void): (() => void) | null {
    const auth = getAuthClient();
    return auth ? onAuthStateChanged(auth, listener) : null;
  },
};

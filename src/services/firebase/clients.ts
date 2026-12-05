import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore';
import { connectFunctionsEmulator, getFunctions, type Functions } from 'firebase/functions';
import { connectStorageEmulator, getStorage, type FirebaseStorage } from 'firebase/storage';
import { env } from '@/config/env';
import { getFirebaseApp } from './app';

const connected = { auth: false, db: false, fn: false, st: false };

export function getAuthClient(): Auth | null {
  const app = getFirebaseApp(); if (!app) return null;
  const auth = getAuth(app);
  if (env.useEmulators && !connected.auth) { connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); connected.auth = true; }
  return auth;
}

export function getDb(): Firestore | null {
  const app = getFirebaseApp(); if (!app) return null;
  const db = getFirestore(app);
  if (env.useEmulators && !connected.db) { connectFirestoreEmulator(db, '127.0.0.1', 8080); connected.db = true; }
  return db;
}

export function getFunctionsClient(): Functions | null {
  const app = getFirebaseApp(); if (!app) return null;
  const fn = getFunctions(app);
  if (env.useEmulators && !connected.fn) { connectFunctionsEmulator(fn, '127.0.0.1', 5001); connected.fn = true; }
  return fn;
}

export function getStorageClient(): FirebaseStorage | null {
  const app = getFirebaseApp(); if (!app) return null;
  const st = getStorage(app);
  if (env.useEmulators && !connected.st) { connectStorageEmulator(st, '127.0.0.1', 9199); connected.st = true; }
  return st;
}

import { doc, getDoc, serverTimestamp, setDoc, updateDoc, type Timestamp } from 'firebase/firestore';
import type { Player, PlayerProgression, PlayerSettings } from '@/types';
import { getDb } from './clients';
import { BackendNotConfiguredError } from './authService';

const DEFAULT_SETTINGS: PlayerSettings = { preferredMode: 'arcade', uiScale: 1, masterVolume: 0.7, invertPitch: false };

function requireDb() {
  const db = getDb();
  if (!db) throw new BackendNotConfiguredError();
  return db;
}

const iso = (t: Timestamp | undefined) => (t ? t.toDate().toISOString() : new Date().toISOString());

/** Fields a client may write. Stats and progression are server-owned (see firestore.rules). */
export type EditablePlayerFields = Pick<Player, 'callsign' | 'selectedFactionId' | 'settings'>;

export const playerService = {
  async get(uid: string): Promise<Player | null> {
    const snap = await getDoc(doc(requireDb(), 'players', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return { ...(d as Omit<Player, 'id' | 'createdAt'>), id: snap.id, createdAt: iso(d.createdAt as Timestamp | undefined) };
  },

  async create(uid: string, callsign: string): Promise<void> {
    await setDoc(doc(requireDb(), 'players', uid), {
      callsign, selectedFactionId: null, avatarAssetId: null, settings: DEFAULT_SETTINGS,
      stats: { matchesPlayed: 0, wins: 0, losses: 0, vehicleKills: 0, objectivesCaptured: 0, secondsInService: 0 },
      createdAt: serverTimestamp(),
    });
  },

  async update(uid: string, fields: Partial<EditablePlayerFields>): Promise<void> {
    await updateDoc(doc(requireDb(), 'players', uid), fields);
  },

  /** Read-only for clients. Written by Cloud Functions. */
  async getProgression(uid: string): Promise<PlayerProgression | null> {
    const snap = await getDoc(doc(requireDb(), 'players', uid, 'private', 'progression'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return { ...(d as Omit<PlayerProgression, 'playerId' | 'updatedAt'>), playerId: uid, updatedAt: iso(d.updatedAt as Timestamp | undefined) };
  },
};

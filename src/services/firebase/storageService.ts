import { getDownloadURL, ref } from 'firebase/storage';
import { env } from '@/config/env';
import { getStorageClient } from './clients';

/**
 * Abstraction over where binary assets live so the renderer never depends on Firebase directly.
 * Large 3D models should be served from a CDN/bucket (VITE_ASSET_BASE_URL) or Firebase Storage.
 */
export interface AssetStorage {
  resolveUrl(path: string): Promise<string>;
}

export const cdnAssetStorage: AssetStorage = {
  async resolveUrl(path) {
    return `${env.assetBaseUrl}/${path.replace(/^\//, '')}`;
  },
};

export const firebaseAssetStorage: AssetStorage = {
  async resolveUrl(path) {
    const storage = getStorageClient();
    if (!storage) throw new Error('Firebase Storage is not configured.');
    return getDownloadURL(ref(storage, `game-assets/${path.replace(/^\//, '')}`));
  },
};

/** CDN base URL wins when set; otherwise fall back to Firebase Storage. */
export const assetStorage: AssetStorage = env.assetBaseUrl ? cdnAssetStorage : firebaseAssetStorage;

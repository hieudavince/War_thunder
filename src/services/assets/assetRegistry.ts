import type { AssetMetadata, Id } from '@/types';
import manifest from '../../../assets/manifest/assets.example.json';
import { assetStorage } from '@/services/firebase/storageService';

const registry = new Map<Id, AssetMetadata>((manifest.assets as unknown as AssetMetadata[]).map((a) => [a.id, a]));

export function getAssetMetadata(id: Id): AssetMetadata | undefined { return registry.get(id); }

/** Resolves a manifest asset ID to a loadable URL. Refuses assets without a recorded licence. */
export async function resolveAssetUrl(id: Id): Promise<string> {
  const meta = registry.get(id);
  if (!meta) throw new Error(`Unknown asset id: ${id}`);
  if (!meta.license) throw new Error(`Asset ${id} has no licence recorded`);
  return assetStorage.resolveUrl(meta.file);
}

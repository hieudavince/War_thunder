import type { Id } from './common';

export type AssetCategory =
  | 'aircraft' | 'tank' | 'helicopter' | 'naval' | 'submarine' | 'weapon' | 'map'
  | 'environment' | 'character' | 'animation' | 'texture' | 'audio' | 'ui' | 'effect';

export type AssetFormat = 'glb' | 'gltf' | 'fbx' | 'obj' | 'png' | 'jpg' | 'ktx2' | 'wav' | 'ogg' | 'mp3';
export type OptimizationStatus = 'raw' | 'cleaned' | 'optimized' | 'production-ready';
export type TextureMapType = 'albedo' | 'normal' | 'metallic' | 'roughness' | 'ao' | 'emissive';

export interface LodLevel {
  level: number;
  file: string;
  triangleCount: number | null;
  minScreenCoverage: number | null;
}

/** Mirrors assets/manifest/asset-manifest.schema.json. */
export interface AssetMetadata {
  id: Id;
  name: string;
  category: AssetCategory;
  format: AssetFormat;
  /** Path relative to the asset root (CDN/bucket), never an absolute local path. */
  file: string;
  sourceUrl: string | null;
  license: string;
  licenseUrl: string | null;
  attribution: string | null;
  commercialUseAllowed: boolean;
  polygonCount: number | null;
  textureResolution: string | null;
  textureMaps: TextureMapType[];
  lods: LodLevel[];
  animations: string[];
  optimization: OptimizationStatus;
  isPlaceholder: boolean;
  notes: string | null;
}

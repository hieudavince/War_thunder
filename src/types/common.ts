export type Id = string;
/** ISO-8601 string. Firestore Timestamps are converted at the service boundary. */
export type IsoTimestamp = string;
export interface Vec3 { x: number; y: number; z: number }
export interface Box3 { min: Vec3; max: Vec3 }
export type Region = 'eu-west' | 'us-east' | 'asia-southeast';
export type ThemeBounds1to5 = 1 | 2 | 3 | 4 | 5;

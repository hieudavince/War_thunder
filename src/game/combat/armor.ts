/**
 * Minimal geometric armour helpers (pure functions, no I/O).
 * Phase 7 builds the full penetration pipeline on top of these.
 * The client may call these for UI previews; client-submitted results are never trusted.
 */

/** Line-of-sight thickness through a plate hit at `obliquityDeg` from its normal. */
export function lineOfSightThicknessMm(plateThicknessMm: number, obliquityDeg: number): number {
  if (obliquityDeg < 0 || obliquityDeg >= 90) return Number.POSITIVE_INFINITY;
  return plateThicknessMm / Math.cos((obliquityDeg * Math.PI) / 180);
}

/** Obliquity between an incoming direction and the outward plate normal (both unit vectors). */
export function obliquityDeg(
  impactDir: { x: number; y: number; z: number },
  outwardNormal: { x: number; y: number; z: number },
): number {
  const dot = -(impactDir.x * outwardNormal.x + impactDir.y * outwardNormal.y + impactDir.z * outwardNormal.z);
  const clamped = Math.max(-1, Math.min(1, dot));
  return (Math.acos(clamped) * 180) / Math.PI;
}

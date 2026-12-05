export function formatDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  return `${h} h ${m.toString().padStart(2, '0')} min`;
}

export const formatNumber = (n: number): string => n.toLocaleString('en-US');

export const formatMass = (kg: number): string =>
  kg >= 1000 ? `${(kg / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 })} t` : `${kg} kg`;

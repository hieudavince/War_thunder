export function Loading({ label = 'Loading' }: { label?: string }) {
  return <p role="status" className="p-6 text-paper-dim">{label}…</p>;
}

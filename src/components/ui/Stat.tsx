export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-paper-dim">{label}</dt>
      <dd className="font-display text-2xl font-semibold text-paper">{value}</dd>
    </div>
  );
}

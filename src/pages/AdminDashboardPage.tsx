import { Notice } from '@/components/ui/Notice';
import { PageHeader } from '@/components/ui/PageHeader';
import { Panel } from '@/components/ui/Panel';

const PLANNED = [
  { name: 'Player management', text: 'Look up accounts, apply suspensions, review reports.', phase: 'Phase 2' },
  { name: 'Content catalogue', text: 'Edit vehicles, weapons and factions without a client release.', phase: 'Phase 3' },
  { name: 'Asset manifest', text: 'Review licences and optimisation status of imported assets.', phase: 'Phase 4' },
  { name: 'Server fleet', text: 'Monitor dedicated game servers and active sessions.', phase: 'Phase 6' },
  { name: 'Economy tuning', text: 'Adjust requisition rewards and contract targets.', phase: 'Phase 9' },
];

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader title="Administration" subtitle="Architecture placeholder. No administrative actions exist yet." />
      <div className="mb-4"><Notice>This screen is hidden from non-admins in the UI only. Every admin action must be authorised server-side via custom claims.</Notice></div>
      <div className="grid gap-4 md:grid-cols-2">
        {PLANNED.map((p) => (
          <Panel key={p.name} title={p.name} aside={<span className="text-sm text-paper-dim">{p.phase}</span>}><p className="text-paper-dim">{p.text}</p></Panel>
        ))}
      </div>
    </>
  );
}

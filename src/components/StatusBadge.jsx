import { CheckCircle2, Clock, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';

const STATUS_STYLES = {
  Pending: {
    classes: 'bg-amber-500/12 text-amber-300 border-amber-500/35',
    Icon: Clock,
  },
  Approved: {
    classes: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/35',
    Icon: CheckCircle2,
  },
  Rejected: {
    classes: 'bg-rose-500/12 text-rose-300 border-rose-500/35',
    Icon: XCircle,
  },
  Valid: {
    classes: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/35',
    Icon: ShieldCheck,
  },
  Revoked: {
    classes: 'bg-rose-500/12 text-rose-300 border-rose-500/35',
    Icon: ShieldAlert,
  },
};

export default function StatusBadge({ status }) {
  const config = STATUS_STYLES[status] || {
    classes: 'bg-slate-500/12 text-slate-300 border-slate-500/35',
    Icon: Clock,
  };
  const { classes, Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

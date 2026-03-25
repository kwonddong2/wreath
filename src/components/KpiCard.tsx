import type { ReactNode } from "react";

type KpiCardProps = {
  label: string;
  value: ReactNode;
  note: string;
  accent: string;
};

export function KpiCard({ label, value, note, accent }: KpiCardProps) {
  return (
    <div className={`rounded-[28px] border border-white/15 bg-gradient-to-br ${accent} p-5 text-white shadow-soft`}>
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">{label}</div>
      <div className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{value}</div>
      <div className="mt-3 text-sm text-white/80">{note}</div>
    </div>
  );
}

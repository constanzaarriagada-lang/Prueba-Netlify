export default function SignalTile({ label, value, hint }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-card">
      <p className="text-xs font-semibold uppercase tracking-wide text-laudus-azulgris">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-laudus-navy">{value}</p>
      {hint && <p className="mt-0.5 text-xs text-laudus-gris">{hint}</p>}
    </div>
  )
}

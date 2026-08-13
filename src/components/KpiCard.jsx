export default function KpiCard({ label, value, accent = 'navy', hint }) {
  const accentClasses = {
    navy: 'text-laudus-navy',
    teal: 'text-laudus-teal',
    coral: 'text-laudus-coral',
    rojo: 'text-laudus-rojo',
  }

  return (
    <div className="card flex flex-col gap-1">
      <span className="text-sm font-medium text-laudus-gris">{label}</span>
      <span className={`text-3xl font-semibold leading-tight ${accentClasses[accent] ?? accentClasses.navy}`}>
        {value}
      </span>
      {hint && <span className="text-xs text-laudus-azulgris">{hint}</span>}
    </div>
  )
}

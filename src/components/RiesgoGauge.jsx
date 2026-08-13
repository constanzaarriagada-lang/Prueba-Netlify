import { SEMAFORO_COLORS, SEMAFORO_LABELS } from '../utils/constants'

export default function RiesgoGauge({ riesgo, semaforo }) {
  const color = SEMAFORO_COLORS[semaforo] ?? SEMAFORO_COLORS.sin_datos
  const label = SEMAFORO_LABELS[semaforo] ?? SEMAFORO_LABELS.sin_datos

  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl p-6" style={{ backgroundColor: `${color}1A` }}>
      <span className="text-xs font-semibold uppercase tracking-wide text-laudus-azulgris">
        Riesgo de baja
      </span>
      <span className="text-6xl font-semibold leading-none" style={{ color: semaforo === 'sin_datos' ? '#94a3b8' : color }}>
        {riesgo ?? '—'}
      </span>
      <span
        className="rounded-full px-3 py-1 text-sm font-semibold"
        style={{ backgroundColor: color, color: semaforo === 'amarillo' || semaforo === 'sin_datos' ? '#1C2E50' : 'white' }}
      >
        {label}
      </span>
    </div>
  )
}

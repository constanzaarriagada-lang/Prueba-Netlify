import { SEMAFORO_COLORS, SEMAFORO_LABELS } from '../utils/constants'

/**
 * Punto de color + etiqueta del semáforo de riesgo.
 * semaforo: 'verde' | 'amarillo' | 'rojo' | 'sin_datos'
 */
export default function SemaforoBadge({ semaforo, showLabel = true, size = 'md' }) {
  const color = SEMAFORO_COLORS[semaforo] ?? SEMAFORO_COLORS.sin_datos
  const label = SEMAFORO_LABELS[semaforo] ?? SEMAFORO_LABELS.sin_datos
  const dotSize = size === 'lg' ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5'

  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`inline-block shrink-0 rounded-full ${dotSize}`}
        style={{ backgroundColor: color, border: semaforo === 'sin_datos' ? '1px solid #cbd5e1' : 'none' }}
        aria-hidden="true"
      />
      {showLabel && (
        <span className="text-sm font-medium text-laudus-azulgris">{label}</span>
      )}
    </span>
  )
}

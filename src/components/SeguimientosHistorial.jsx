import { TIPOS_SEGUIMIENTO } from '../utils/constants'
import { formatDate, formatDateTime } from '../utils/format'

const TIPO_LABELS = Object.fromEntries(TIPOS_SEGUIMIENTO.map((t) => [t.value, t.label]))

export default function SeguimientosHistorial({ seguimientos, loading }) {
  if (loading) {
    return <p className="text-sm text-laudus-gris">Cargando historial…</p>
  }

  if (seguimientos.length === 0) {
    return <p className="text-sm text-laudus-gris">Todavía no hay seguimientos registrados para este cliente.</p>
  }

  return (
    <ul className="flex flex-col gap-4">
      {seguimientos.map((s) => (
        <li key={s.id} className="rounded-xl border border-slate-100 bg-white p-4 shadow-card">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-laudus-navy/5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-laudus-navy">
              {TIPO_LABELS[s.tipo] ?? s.tipo}
            </span>
            <span className="text-xs text-laudus-gris">{formatDateTime(s.creado_en)}</span>
          </div>
          <p className="text-sm text-laudus-azulgris">{s.comentario}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-laudus-gris">
            <span>
              Estado: <span className="font-medium text-laudus-navy">{s.estado_cliente}</span>
            </span>
            {s.proxima_accion && (
              <span>
                Próxima acción: <span className="font-medium text-laudus-navy">{formatDate(s.proxima_accion)}</span>
                {s.proxima_accion_desc ? ` — ${s.proxima_accion_desc}` : ''}
              </span>
            )}
            <span>Por: {s.usuario_email}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

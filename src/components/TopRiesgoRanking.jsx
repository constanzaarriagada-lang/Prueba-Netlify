import { useNavigate } from 'react-router-dom'
import SemaforoBadge from './SemaforoBadge'
import LlamarBadge from './LlamarBadge'
import { formatCLP } from '../utils/format'

export default function TopRiesgoRanking({ clientes }) {
  const navigate = useNavigate()

  const top10 = [...clientes]
    .filter((c) => c.riesgo !== null && c.riesgo !== undefined)
    .sort((a, b) => b.riesgo - a.riesgo)
    .slice(0, 10)

  if (top10.length === 0) {
    return <p className="text-sm text-laudus-gris">No hay clientes con riesgo calculado.</p>
  }

  return (
    <ol className="divide-y divide-slate-100">
      {top10.map((cliente, index) => (
        <li key={cliente.rut}>
          <button
            type="button"
            onClick={() => navigate(`/clientes/${encodeURIComponent(cliente.rut)}`)}
            className="flex w-full items-center gap-3 py-3 text-left transition hover:bg-laudus-grisclaro/50 rounded-lg px-2"
          >
            <span className="w-5 shrink-0 text-sm font-semibold text-laudus-azulgris">{index + 1}</span>
            <span className="flex-1 min-w-0">
              <span className="block truncate text-sm font-medium text-laudus-navy">{cliente.cliente}</span>
              <span className="block truncate text-xs text-laudus-gris">
                {cliente.ejecutivo} · {formatCLP(cliente.mrr_actual)} MRR
              </span>
            </span>
            {cliente.llamar_urgente && <LlamarBadge />}
            <SemaforoBadge semaforo={cliente.semaforo} showLabel={false} size="lg" />
            <span className="w-10 shrink-0 text-right text-lg font-semibold text-laudus-navy">
              {cliente.riesgo}
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}

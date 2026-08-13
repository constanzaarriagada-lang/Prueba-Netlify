import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SemaforoBadge from './SemaforoBadge'
import LlamarBadge from './LlamarBadge'
import { formatCLP } from '../utils/format'

const COLUMNS = [
  { key: 'semaforo', label: 'Semáforo', sortable: true },
  { key: 'cliente', label: 'Cliente', sortable: true },
  { key: 'ejecutivo', label: 'Ejecutivo', sortable: true },
  { key: 'tier', label: 'Tier', sortable: true, align: 'right' },
  { key: 'riesgo', label: 'Riesgo', sortable: true, align: 'right' },
  { key: 'mrr_actual', label: 'MRR', sortable: true, align: 'right' },
  { key: 'nps_actual', label: 'NPS', sortable: true, align: 'right' },
  { key: 'csat', label: 'CSAT', sortable: true, align: 'right' },
  { key: 'dias_sin_acceso', label: 'Días sin acceso', sortable: true, align: 'right' },
  { key: 'llamar_urgente', label: '', sortable: false },
]

const SEMAFORO_ORDEN = { rojo: 0, amarillo: 1, verde: 2, sin_datos: 3 }

function compareValues(a, b, key) {
  if (key === 'semaforo') return SEMAFORO_ORDEN[a.semaforo] - SEMAFORO_ORDEN[b.semaforo]
  const va = a[key]
  const vb = b[key]
  if (va === null || va === undefined) return 1
  if (vb === null || vb === undefined) return -1
  if (typeof va === 'string') return va.localeCompare(vb, 'es')
  return va - vb
}

export default function ClientesTable({ clientes }) {
  const navigate = useNavigate()
  const [sort, setSort] = useState({ key: 'riesgo', dir: 'desc' })

  const ordenados = useMemo(() => {
    const copia = [...clientes]
    copia.sort((a, b) => {
      const cmp = compareValues(a, b, sort.key)
      return sort.dir === 'asc' ? cmp : -cmp
    })
    return copia
  }, [clientes, sort])

  const toggleSort = (key) => {
    setSort((prev) =>
      prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'desc' }
    )
  }

  return (
    <div className="thin-scrollbar overflow-x-auto rounded-xl border border-slate-100 bg-white shadow-card">
      <table className="w-full min-w-[860px] text-sm">
        <thead>
          <tr className="border-b border-slate-100 bg-laudus-grisclaro/60 text-left text-xs uppercase tracking-wide text-laudus-azulgris">
            {COLUMNS.map((col) => (
              <th
                key={col.key || col.label}
                className={`px-4 py-3 font-semibold ${col.align === 'right' ? 'text-right' : 'text-left'} ${
                  col.sortable ? 'cursor-pointer select-none hover:text-laudus-navy' : ''
                }`}
                onClick={() => col.sortable && toggleSort(col.key)}
              >
                {col.label}
                {col.sortable && sort.key === col.key && (sort.dir === 'asc' ? ' ▲' : ' ▼')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordenados.map((cliente, i) => (
            <tr
              key={cliente.rut}
              onClick={() => navigate(`/clientes/${encodeURIComponent(cliente.rut)}`)}
              className={`cursor-pointer border-b border-slate-50 transition hover:bg-laudus-teal/5 ${
                i % 2 === 1 ? 'bg-laudus-grisclaro/30' : ''
              }`}
            >
              <td className="px-4 py-3">
                <SemaforoBadge semaforo={cliente.semaforo} showLabel={false} />
              </td>
              <td className="px-4 py-3">
                <span className="block font-medium text-laudus-navy">{cliente.cliente}</span>
                <span className="block text-xs text-laudus-gris">{cliente.rut}</span>
              </td>
              <td className="px-4 py-3 text-laudus-azulgris">{cliente.ejecutivo}</td>
              <td className="px-4 py-3 text-right text-laudus-azulgris">{cliente.tier}</td>
              <td className="px-4 py-3 text-right font-semibold text-laudus-navy">
                {cliente.riesgo ?? '—'}
              </td>
              <td className="px-4 py-3 text-right text-laudus-azulgris">{formatCLP(cliente.mrr_actual)}</td>
              <td className="px-4 py-3 text-right text-laudus-azulgris">{cliente.nps_actual ?? '—'}</td>
              <td className="px-4 py-3 text-right text-laudus-azulgris">{cliente.csat ?? '—'}</td>
              <td className="px-4 py-3 text-right text-laudus-azulgris">{cliente.dias_sin_acceso ?? '—'}</td>
              <td className="px-4 py-3">{cliente.llamar_urgente && <LlamarBadge />}</td>
            </tr>
          ))}
          {ordenados.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className="px-4 py-8 text-center text-laudus-gris">
                No se encontraron clientes con estos criterios.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

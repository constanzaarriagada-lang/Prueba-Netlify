import { SEMAFORO_LABELS } from '../utils/constants'

const selectClass =
  'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-laudus-navy shadow-sm focus:border-laudus-teal focus:outline-none focus:ring-1 focus:ring-laudus-teal'

export default function FiltersBar({ ejecutivos, tiers, filters, onChange }) {
  const update = (patch) => onChange({ ...filters, ...patch })

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        className={selectClass}
        value={filters.ejecutivo}
        onChange={(e) => update({ ejecutivo: e.target.value })}
      >
        <option value="todos">Todos los ejecutivos</option>
        {ejecutivos.map((e) => (
          <option key={e} value={e}>
            {e}
          </option>
        ))}
      </select>

      <select
        className={selectClass}
        value={filters.tier}
        onChange={(e) => update({ tier: e.target.value })}
      >
        <option value="todos">Todos los tiers</option>
        {tiers.map((t) => (
          <option key={t} value={t}>
            Tier {t}
          </option>
        ))}
      </select>

      <select
        className={selectClass}
        value={filters.semaforo}
        onChange={(e) => update({ semaforo: e.target.value })}
      >
        <option value="todos">Todo el semáforo</option>
        {Object.entries(SEMAFORO_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      {(filters.ejecutivo !== 'todos' || filters.tier !== 'todos' || filters.semaforo !== 'todos') && (
        <button
          type="button"
          onClick={() => onChange({ ejecutivo: 'todos', tier: 'todos', semaforo: 'todos' })}
          className="text-sm font-medium text-laudus-teal hover:underline"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  )
}

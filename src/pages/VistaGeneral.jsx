import { useMemo, useState } from 'react'
import { useClientesHealth } from '../hooks/useClientesHealth'
import KpiCard from '../components/KpiCard'
import FiltersBar from '../components/FiltersBar'
import DonutSemaforoChart from '../components/DonutSemaforoChart'
import TopRiesgoRanking from '../components/TopRiesgoRanking'
import { formatCLP, formatNumber } from '../utils/format'

const FILTERS_INICIALES = { ejecutivo: 'todos', tier: 'todos', semaforo: 'todos' }

export default function VistaGeneral() {
  const { clientes, loading, error } = useClientesHealth()
  const [filters, setFilters] = useState(FILTERS_INICIALES)

  const ejecutivos = useMemo(
    () => [...new Set(clientes.map((c) => c.ejecutivo))].sort(),
    [clientes]
  )
  const tiers = useMemo(() => [...new Set(clientes.map((c) => c.tier))].sort(), [clientes])

  const filtrados = useMemo(() => {
    return clientes.filter((c) => {
      if (filters.ejecutivo !== 'todos' && c.ejecutivo !== filters.ejecutivo) return false
      if (filters.tier !== 'todos' && String(c.tier) !== String(filters.tier)) return false
      if (filters.semaforo !== 'todos' && c.semaforo !== filters.semaforo) return false
      return true
    })
  }, [clientes, filters])

  const kpis = useMemo(() => {
    const enRojo = filtrados.filter((c) => c.semaforo === 'rojo').length
    const llamarUrgente = filtrados.filter((c) => c.llamar_urgente).length
    const mrrEnRiesgo = filtrados
      .filter((c) => c.semaforo === 'amarillo' || c.semaforo === 'rojo')
      .reduce((sum, c) => sum + (c.mrr_actual ?? 0), 0)
    return { total: filtrados.length, enRojo, llamarUrgente, mrrEnRiesgo }
  }, [filtrados])

  if (loading) {
    return <p className="text-sm text-laudus-gris">Cargando cartera de clientes…</p>
  }
  if (error) {
    return <p className="text-sm text-laudus-rojo">Ocurrió un error al cargar los datos.</p>
  }

  return (
    <div className="flex flex-col gap-6">
      <FiltersBar ejecutivos={ejecutivos} tiers={tiers} filters={filters} onChange={setFilters} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total de clientes" value={formatNumber(kpis.total)} accent="navy" />
        <KpiCard label="Clientes en rojo" value={formatNumber(kpis.enRojo)} accent="rojo" />
        <KpiCard
          label="Llamar urgente"
          value={formatNumber(kpis.llamarUrgente)}
          accent="coral"
          hint="Requieren contacto inmediato"
        />
        <KpiCard
          label="MRR total en riesgo"
          value={formatCLP(kpis.mrrEnRiesgo)}
          accent="teal"
          hint="Suma de clientes amarillos + rojos"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="card lg:col-span-2">
          <h2 className="mb-2 text-base">Distribución por semáforo</h2>
          <DonutSemaforoChart clientes={filtrados} />
        </div>

        <div className="card lg:col-span-3">
          <h2 className="mb-2 text-base">Top 10 clientes con mayor riesgo</h2>
          <TopRiesgoRanking clientes={filtrados} />
        </div>
      </div>
    </div>
  )
}

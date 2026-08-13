import { Link, useParams } from 'react-router-dom'
import { useClientesHealth } from '../hooks/useClientesHealth'
import { useSeguimientos } from '../hooks/useSeguimientos'
import { useAuth } from '../context/AuthContext'
import RiesgoGauge from '../components/RiesgoGauge'
import SignalTile from '../components/SignalTile'
import LlamarBadge from '../components/LlamarBadge'
import SeguimientoForm from '../components/SeguimientoForm'
import SeguimientosHistorial from '../components/SeguimientosHistorial'
import { formatCLP, formatPercent, formatDateTime } from '../utils/format'

export default function FichaCliente() {
  const { rut } = useParams()
  const rutDecodificado = decodeURIComponent(rut)
  const { clientes, loading: cargandoClientes } = useClientesHealth()
  const { currentUser, isEjecutivo } = useAuth()
  const {
    seguimientos,
    loading: cargandoSeguimientos,
    guardando,
    agregarSeguimiento,
  } = useSeguimientos(rutDecodificado)

  if (cargandoClientes) {
    return <p className="text-sm text-laudus-gris">Cargando ficha del cliente…</p>
  }

  const cliente = clientes.find((c) => c.rut === rutDecodificado)

  if (!cliente) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-laudus-rojo">No se encontró un cliente con RUT {rutDecodificado}.</p>
        <Link to="/clientes" className="text-sm font-medium text-laudus-teal hover:underline">
          ← Volver a la lista de clientes
        </Link>
      </div>
    )
  }

  const tasaErrorApi =
    cliente.api_requests > 0
      ? `${((cliente.api_user_errors / cliente.api_requests) * 100).toFixed(1)}%`
      : '—'

  const handleGuardarSeguimiento = (form) =>
    agregarSeguimiento({
      ...form,
      usuario_email: currentUser.email,
    })

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link to="/clientes" className="text-sm font-medium text-laudus-teal hover:underline">
          ← Volver a la lista de clientes
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <h2 className="text-2xl">{cliente.cliente}</h2>
          <p className="text-sm text-laudus-gris">
            {cliente.rut} · {cliente.tamano} · Tier {cliente.tier} · {cliente.antiguedad} meses como cliente
          </p>
          <p className="text-sm text-laudus-gris">Ejecutivo a cargo: {cliente.ejecutivo}</p>
        </div>
        {cliente.llamar_urgente && <LlamarBadge />}
        {cliente.ya_en_churn && (
          <span className="rounded-full bg-laudus-gris/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-laudus-gris">
            Cliente dado de baja
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <RiesgoGauge riesgo={cliente.riesgo} semaforo={cliente.semaforo} />
        </div>
        <div className="card lg:col-span-2">
          <h3 className="mb-2 text-base">Acción sugerida</h3>
          <p className="text-sm text-laudus-azulgris">{cliente.accion_sugerida}</p>
          <p className="mt-3 text-xs text-laudus-gris">
            Última actualización del score: {formatDateTime(cliente.actualizado_en)} · Cobertura de datos:{' '}
            {formatPercent(Math.round(cliente.cobertura_datos * 100))}
          </p>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-base">Señales</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
          <SignalTile label="NPS" value={cliente.nps_actual ?? '—'} />
          <SignalTile label="CSAT" value={cliente.csat ?? '—'} />
          <SignalTile
            label="MRR actual"
            value={formatCLP(cliente.mrr_actual)}
            hint={`Variación: ${formatPercent(cliente.var_mrr, { signed: true })}`}
          />
          <SignalTile label="Tickets del período" value={cliente.tickets_periodo} />
          <SignalTile label="Días sin acceso" value={cliente.dias_sin_acceso} />
          <SignalTile
            label="Uso de API"
            value={cliente.api_requests}
            hint={`Errores de usuario: ${tasaErrorApi}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-3 text-base">Registrar seguimiento</h3>
          {isEjecutivo ? (
            <SeguimientoForm onSubmit={handleGuardarSeguimiento} guardando={guardando} />
          ) : (
            <p className="text-sm text-laudus-gris">
              Tu rol es de solo lectura (visualizador). Solo los ejecutivos pueden registrar seguimientos.
            </p>
          )}
        </div>

        <div>
          <h3 className="mb-3 text-base">Historial de seguimientos</h3>
          <SeguimientosHistorial seguimientos={seguimientos} loading={cargandoSeguimientos} />
        </div>
      </div>
    </div>
  )
}

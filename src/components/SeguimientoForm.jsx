import { useState } from 'react'
import { TIPOS_SEGUIMIENTO, ESTADOS_CLIENTE } from '../utils/constants'

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-laudus-navy shadow-sm focus:border-laudus-teal focus:outline-none focus:ring-1 focus:ring-laudus-teal'

const ESTADO_VACIO = {
  tipo: 'llamada',
  comentario: '',
  estado_cliente: ESTADOS_CLIENTE[0],
  proxima_accion: '',
  proxima_accion_desc: '',
}

export default function SeguimientoForm({ onSubmit, guardando }) {
  const [form, setForm] = useState(ESTADO_VACIO)
  const [enviado, setEnviado] = useState(false)

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.comentario.trim()) return
    await onSubmit(form)
    setForm(ESTADO_VACIO)
    setEnviado(true)
    setTimeout(() => setEnviado(false), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-laudus-azulgris">
          Tipo de contacto
          <select
            className={inputClass}
            value={form.tipo}
            onChange={(e) => update({ tipo: e.target.value })}
          >
            {TIPOS_SEGUIMIENTO.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-laudus-azulgris">
          Estado del cliente
          <select
            className={inputClass}
            value={form.estado_cliente}
            onChange={(e) => update({ estado_cliente: e.target.value })}
          >
            {ESTADOS_CLIENTE.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-1 text-sm text-laudus-azulgris">
        Comentario
        <textarea
          className={inputClass}
          rows={3}
          placeholder="¿Qué se conversó? ¿Cuál es la situación del cliente?"
          value={form.comentario}
          onChange={(e) => update({ comentario: e.target.value })}
          required
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-laudus-azulgris">
          Próxima acción — fecha
          <input
            type="date"
            className={inputClass}
            value={form.proxima_accion}
            onChange={(e) => update({ proxima_accion: e.target.value })}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-laudus-azulgris">
          Próxima acción — descripción
          <input
            type="text"
            className={inputClass}
            placeholder="Ej: Llamar para confirmar renovación"
            value={form.proxima_accion_desc}
            onChange={(e) => update({ proxima_accion_desc: e.target.value })}
          />
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={guardando}
          className="rounded-lg bg-laudus-teal px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-laudus-teal/90 disabled:opacity-60"
        >
          {guardando ? 'Guardando…' : 'Guardar seguimiento'}
        </button>
        {enviado && <span className="text-sm font-medium text-laudus-verde">Seguimiento guardado ✓</span>}
      </div>
    </form>
  )
}

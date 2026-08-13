import { useMemo, useState } from 'react'
import { useClientesHealth } from '../hooks/useClientesHealth'
import { useAuth } from '../context/AuthContext'
import ClientesTable from '../components/ClientesTable'

function normaliza(texto) {
  return (texto ?? '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

export default function ListaClientes() {
  const { clientes, loading, error } = useClientesHealth()
  const { currentUser, isEjecutivo } = useAuth()
  const [busqueda, setBusqueda] = useState('')
  const [soloMiCartera, setSoloMiCartera] = useState(false)

  const filtrados = useMemo(() => {
    let resultado = clientes
    if (isEjecutivo && soloMiCartera) {
      resultado = resultado.filter((c) => c.ejecutivo === currentUser.nombre)
    }
    const q = normaliza(busqueda.trim())
    if (q) {
      resultado = resultado.filter(
        (c) => normaliza(c.rut).includes(q) || normaliza(c.cliente).includes(q)
      )
    }
    return resultado
  }, [clientes, busqueda, soloMiCartera, isEjecutivo, currentUser])

  if (loading) {
    return <p className="text-sm text-laudus-gris">Cargando clientes…</p>
  }
  if (error) {
    return <p className="text-sm text-laudus-rojo">Ocurrió un error al cargar los datos.</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg">Clientes ({filtrados.length})</h2>

        <div className="flex flex-wrap items-center gap-3">
          {isEjecutivo && (
            <button
              type="button"
              onClick={() => setSoloMiCartera((v) => !v)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                soloMiCartera
                  ? 'border-laudus-teal bg-laudus-teal text-white'
                  : 'border-slate-200 bg-white text-laudus-navy hover:border-laudus-teal'
              }`}
            >
              Mi cartera
            </button>
          )}
          <input
            type="search"
            placeholder="Buscar por RUT o nombre…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-64 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-laudus-teal focus:outline-none focus:ring-1 focus:ring-laudus-teal"
          />
        </div>
      </div>

      <ClientesTable clientes={filtrados} />
    </div>
  )
}

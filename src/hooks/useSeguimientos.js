// Hook de lectura/escritura de `seguimientos` para un cliente puntual.
// Es la única tabla en la que la app escribe (ver CLAUDE.md).
import { useCallback, useEffect, useState } from 'react'
import { fetchSeguimientosByRut, createSeguimiento } from '../lib/dataService'

export function useSeguimientos(rut) {
  const [seguimientos, setSeguimientos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [guardando, setGuardando] = useState(false)

  const reload = useCallback(() => {
    if (!rut) return
    setLoading(true)
    setError(null)
    fetchSeguimientosByRut(rut)
      .then(setSeguimientos)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [rut])

  useEffect(() => {
    reload()
  }, [reload])

  const agregarSeguimiento = useCallback(
    async (payload) => {
      setGuardando(true)
      try {
        const nuevo = await createSeguimiento({ rut, ...payload })
        setSeguimientos((prev) => [nuevo, ...prev])
        return nuevo
      } finally {
        setGuardando(false)
      }
    },
    [rut]
  )

  return { seguimientos, loading, error, guardando, agregarSeguimiento, reload }
}

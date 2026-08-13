// Hook de lectura de `clientes_health`. Mantiene una caché simple en módulo
// para no re-disparar el fetch cada vez que se navega entre pantallas.
import { useCallback, useEffect, useState } from 'react'
import { fetchClientesHealth } from '../lib/dataService'

let cache = null
let inflightPromise = null

function getClientesHealth({ force = false } = {}) {
  if (cache && !force) return Promise.resolve(cache)
  if (!inflightPromise || force) {
    inflightPromise = fetchClientesHealth().then((data) => {
      cache = data
      inflightPromise = null
      return data
    })
  }
  return inflightPromise
}

export function useClientesHealth() {
  const [clientes, setClientes] = useState(cache)
  const [loading, setLoading] = useState(!cache)
  const [error, setError] = useState(null)

  const reload = useCallback(() => {
    setLoading(true)
    setError(null)
    getClientesHealth({ force: true })
      .then(setClientes)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let active = true
    if (!cache) {
      getClientesHealth()
        .then((data) => {
          if (active) setClientes(data)
        })
        .catch((err) => {
          if (active) setError(err)
        })
        .finally(() => {
          if (active) setLoading(false)
        })
    }
    return () => {
      active = false
    }
  }, [])

  return { clientes: clientes || [], loading, error, reload }
}

// Capa de datos. Es la ÚNICA parte de la app que sabe si los datos vienen de
// Supabase o de datos de ejemplo (mock) — el resto de la app (hooks, páginas,
// componentes) solo llama a estas funciones y no le importa el origen.
//
// Reglas que respeta esta capa (ver CLAUDE.md → "Regla de oro de arquitectura"):
//   - `clientes_health` es SOLO LECTURA. Nunca se calcula riesgo/salud/semaforo
//     acá: esos valores siempre vienen ya resueltos, sea de Supabase o del mock.
//   - `seguimientos` es la ÚNICA tabla en la que la app escribe.
//
// Cuando VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY estén configuradas (Netlify
// o .env local), isSupabaseConfigured pasa a true y estas funciones empiezan a
// leer/escribir directo en Supabase sin que haya que tocar ninguna pantalla.
import { supabase, isSupabaseConfigured } from './supabaseClient'
import { mockClientesHealth } from '../data/mockClientesHealth'
import { mockSeguimientos } from '../data/mockSeguimientos'

const MOCK_LATENCY_MS = 350

function delay(ms = MOCK_LATENCY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Copia mutable en memoria: simula la tabla `seguimientos` mientras no hay
// Supabase conectado. Se reinicia cada vez que se recarga la página.
let seguimientosEnMemoria = [...mockSeguimientos]
let mockIdCounter = seguimientosEnMemoria.length + 1

export async function fetchClientesHealth() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('clientes_health')
      .select('*')
      .order('riesgo', { ascending: false, nullsFirst: false })
    if (error) throw error
    return data
  }

  await delay()
  return [...mockClientesHealth]
}

export async function fetchSeguimientosByRut(rut) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('seguimientos')
      .select('*')
      .eq('rut', rut)
      .order('creado_en', { ascending: false })
    if (error) throw error
    return data
  }

  await delay(200)
  return seguimientosEnMemoria
    .filter((s) => s.rut === rut)
    .sort((a, b) => new Date(b.creado_en) - new Date(a.creado_en))
}

export async function createSeguimiento(payload) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('seguimientos')
      .insert([payload])
      .select()
      .single()
    if (error) throw error
    return data
  }

  await delay(250)
  const nuevo = {
    id: `seg-mock-${mockIdCounter++}`,
    creado_en: new Date().toISOString(),
    ...payload,
  }
  seguimientosEnMemoria = [nuevo, ...seguimientosEnMemoria]
  return nuevo
}

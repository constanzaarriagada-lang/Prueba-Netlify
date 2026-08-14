// Contexto de autenticación con Supabase Auth real.
// El rol del usuario viene de user.user_metadata.rol ("ejecutivo" | "visualizador")
// y, para los ejecutivos, su cartera viene de user.user_metadata.nombre_ejecutivo
// (debe coincidir con la columna `ejecutivo` de la tabla clientes_health).
// Este provider es el único lugar de la app que habla con supabase.auth.
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { ROLES } from '../utils/constants'

const AuthContext = createContext(null)

function buildUser(session) {
  const authUser = session?.user
  if (!authUser) return null

  const metadata = authUser.user_metadata ?? {}
  const rol = metadata.rol === ROLES.EJECUTIVO ? ROLES.EJECUTIVO : ROLES.VISUALIZADOR

  return {
    id: authUser.id,
    email: authUser.email,
    rol,
    // Cartera del ejecutivo: debe calzar con la columna `ejecutivo` de clientes_health.
    nombreEjecutivo: metadata.nombre_ejecutivo ?? null,
    nombre: metadata.nombre_ejecutivo || metadata.nombre || authUser.email,
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    // Mantiene la sesión sincronizada (login, logout, refresh de token, recarga de página).
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nuevaSesion) => {
      setSession(nuevaSesion)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const currentUser = useMemo(() => buildUser(session), [session])

  const value = useMemo(
    () => ({
      session,
      currentUser,
      loading,
      isAuthenticated: Boolean(currentUser),
      isEjecutivo: currentUser?.rol === ROLES.EJECUTIVO,
      isVisualizador: currentUser?.rol === ROLES.VISUALIZADOR,

      async signIn(email, password) {
        if (!isSupabaseConfigured) {
          return { error: 'Supabase no está configurado. Define VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.' }
        }
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
          return { error: 'Correo o contraseña incorrectos.' }
        }
        return { error: null }
      },

      async signOut() {
        if (!isSupabaseConfigured) {
          setSession(null)
          return
        }
        await supabase.auth.signOut()
      },
    }),
    [session, currentUser, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}

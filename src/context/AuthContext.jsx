// Contexto de autenticación. Hoy es un MOCK (selector manual de usuario en el
// header) para poder ver el dashboard funcionando sin Supabase Auth conectado.
// Cuando se conecte Supabase, este provider es el único lugar que hay que
// cambiar: reemplazar el estado local por supabase.auth.getSession() /
// onAuthStateChange(), y leer el rol desde la tabla de usuarios/roles de RLS.
import { createContext, useContext, useMemo, useState } from 'react'
import { ROLES } from '../utils/constants'

const AuthContext = createContext(null)

// Usuarios de ejemplo para el selector de "sesión" mientras no hay login real.
export const MOCK_USERS = [
  {
    email: 'director@laudus.cl',
    nombre: 'Directorio Laudus',
    rol: ROLES.VISUALIZADOR,
  },
  {
    email: 'maria.bermudez@laudus.cl',
    nombre: 'María Bermúdez',
    rol: ROLES.EJECUTIVO,
  },
  {
    email: 'cristian.rodriguez@laudus.cl',
    nombre: 'Cristian Rodríguez',
    rol: ROLES.EJECUTIVO,
  },
  {
    email: 'alexander.hermosilla@laudus.cl',
    nombre: 'Alexander Hermosilla',
    rol: ROLES.EJECUTIVO,
  },
]

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(MOCK_USERS[1])

  const value = useMemo(
    () => ({
      currentUser,
      setCurrentUserByEmail: (email) => {
        const user = MOCK_USERS.find((u) => u.email === email)
        if (user) setCurrentUser(user)
      },
      isEjecutivo: currentUser.rol === ROLES.EJECUTIVO,
      isVisualizador: currentUser.rol === ROLES.VISUALIZADOR,
    }),
    [currentUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}

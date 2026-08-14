import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { isSupabaseConfigured } from '../lib/supabaseClient'

export default function Login() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setEnviando(true)
    const { error: signInError } = await signIn(email.trim(), password)
    setEnviando(false)
    if (signInError) {
      setError(signInError)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-laudus-navy px-4 py-10">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-card">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-laudus-teal">Laudus</p>
          <h1 className="mt-1 text-xl">Health Score</h1>
          <p className="mt-1 text-sm text-laudus-gris">Customer Success Laudus</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm text-laudus-navy">
            Correo
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@laudus.cl"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-laudus-teal focus:outline-none focus:ring-1 focus:ring-laudus-teal"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm text-laudus-navy">
            Contraseña
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-laudus-teal focus:outline-none focus:ring-1 focus:ring-laudus-teal"
            />
          </label>

          {error && (
            <p className="rounded-lg bg-laudus-rojo/10 px-3 py-2 text-sm text-laudus-rojo">{error}</p>
          )}

          {!isSupabaseConfigured && (
            <p className="rounded-lg bg-laudus-amarillo/20 px-3 py-2 text-xs text-laudus-navy">
              Supabase no está configurado en este entorno (faltan VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).
            </p>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="mt-2 rounded-lg bg-laudus-teal px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {enviando ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  )
}

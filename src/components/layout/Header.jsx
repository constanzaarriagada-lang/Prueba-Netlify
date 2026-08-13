import { useAuth, MOCK_USERS } from '../../context/AuthContext'
import { ROLES } from '../../utils/constants'

export default function Header() {
  const { currentUser, setCurrentUserByEmail } = useAuth()

  return (
    <header className="flex flex-col gap-3 border-b border-slate-100 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <h1 className="text-xl">Dashboard Health Score</h1>
        <p className="text-sm text-laudus-gris">Riesgo de baja de la cartera de clientes Laudus</p>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
            currentUser.rol === ROLES.EJECUTIVO
              ? 'bg-laudus-teal/10 text-laudus-teal'
              : 'bg-laudus-violeta/10 text-laudus-violeta'
          }`}
        >
          {currentUser.rol === ROLES.EJECUTIVO ? 'Ejecutivo' : 'Visualizador'}
        </span>

        <label className="flex items-center gap-2 text-sm text-laudus-navy">
          <span className="hidden text-laudus-gris sm:inline">Sesión:</span>
          <select
            value={currentUser.email}
            onChange={(e) => setCurrentUserByEmail(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm shadow-sm focus:border-laudus-teal focus:outline-none focus:ring-1 focus:ring-laudus-teal"
          >
            {MOCK_USERS.map((user) => (
              <option key={user.email} value={user.email}>
                {user.nombre}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  )
}

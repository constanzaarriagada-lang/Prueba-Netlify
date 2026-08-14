import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../utils/constants'

export default function Header() {
  const { currentUser, isEjecutivo, signOut } = useAuth()

  return (
    <header className="flex flex-col gap-3 border-b border-slate-100 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <h1 className="text-xl">Dashboard Health Score</h1>
        <p className="text-sm text-laudus-gris">Riesgo de baja de la cartera de clientes Laudus</p>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
            isEjecutivo
              ? 'bg-laudus-teal/10 text-laudus-teal'
              : 'bg-laudus-violeta/10 text-laudus-violeta'
          }`}
        >
          {currentUser.rol === ROLES.EJECUTIVO ? 'Ejecutivo' : 'Visualizador'}
        </span>

        <div className="text-right text-sm leading-tight text-laudus-navy">
          <p className="font-medium">{currentUser.nombre}</p>
          {currentUser.nombre !== currentUser.email && (
            <p className="text-xs text-laudus-gris">{currentUser.email}</p>
          )}
        </div>

        <button
          type="button"
          onClick={signOut}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-laudus-navy shadow-sm transition hover:border-laudus-teal hover:text-laudus-teal"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  )
}

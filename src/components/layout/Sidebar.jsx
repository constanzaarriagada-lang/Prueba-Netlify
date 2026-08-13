import { NavLink } from 'react-router-dom'
import { isSupabaseConfigured } from '../../lib/supabaseClient'

const linkBase =
  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors'

const links = [
  { to: '/', label: 'Vista general', icon: '◧' },
  { to: '/clientes', label: 'Clientes', icon: '☰' },
]

export default function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col bg-laudus-navy px-4 py-6 md:flex">
      <div className="mb-8 px-2">
        <p className="text-lg font-semibold text-white">Laudus</p>
        <p className="text-xs text-white/60">Health Score · Customer Success</p>
      </div>
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `${linkBase} ${
                isActive ? 'bg-laudus-teal text-laudus-navy' : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <span aria-hidden="true">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto px-2 pt-6 text-xs text-white/40">
        {isSupabaseConfigured ? 'Conectado a Supabase' : 'Datos de ejemplo — Supabase no conectado'}
      </div>
    </aside>
  )
}

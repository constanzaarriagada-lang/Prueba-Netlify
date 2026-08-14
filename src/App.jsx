import { Routes, Route } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import AppLayout from './components/layout/AppLayout'
import Login from './pages/Login'
import VistaGeneral from './pages/VistaGeneral'
import ListaClientes from './pages/ListaClientes'
import FichaCliente from './pages/FichaCliente'

export default function App() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-laudus-navy">
        <p className="text-sm text-white/80">Cargando sesión…</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<VistaGeneral />} />
        <Route path="/clientes" element={<ListaClientes />} />
        <Route path="/clientes/:rut" element={<FichaCliente />} />
      </Route>
    </Routes>
  )
}

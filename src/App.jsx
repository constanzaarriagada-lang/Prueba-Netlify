import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import VistaGeneral from './pages/VistaGeneral'
import ListaClientes from './pages/ListaClientes'
import FichaCliente from './pages/FichaCliente'

export default function App() {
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

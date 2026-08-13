import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { SEMAFORO_COLORS, SEMAFORO_LABELS } from '../utils/constants'

const ORDEN = ['rojo', 'amarillo', 'verde', 'sin_datos']

export default function DonutSemaforoChart({ clientes }) {
  const data = ORDEN.map((semaforo) => ({
    semaforo,
    label: SEMAFORO_LABELS[semaforo],
    value: clientes.filter((c) => c.semaforo === semaforo).length,
  })).filter((d) => d.value > 0)

  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-laudus-gris">
        No hay clientes para los filtros seleccionados.
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          innerRadius={70}
          outerRadius={100}
          paddingAngle={2}
          strokeWidth={0}
        >
          {data.map((entry) => (
            <Cell key={entry.semaforo} fill={SEMAFORO_COLORS[entry.semaforo]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value, name) => [`${value} clientes`, name]}
          contentStyle={{ borderRadius: 8, border: '1px solid #EEEEEE', fontSize: 13 }}
        />
        <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: 13 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}

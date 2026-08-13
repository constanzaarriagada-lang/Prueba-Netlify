// Paleta de marca Laudus — fuente única de verdad para HEX (debe coincidir con
// tailwind.config.js). Usar siempre estos tokens en vez de HEX sueltos en componentes.
export const BRAND = {
  navy: '#1C2E50',
  teal: '#49BCC5',
  coral: '#EE743B',
  amarillo: '#FFD84D',
  violeta: '#605BA4',
  verde: '#57B789',
  azulGris: '#405468',
  gris: '#595959',
  grisClaro: '#EEEEEE',
  rojo: '#E6462D', // rojo derivado del coral, solo para el semáforo en estado crítico
}

// Orden de colores para charts multi-serie (navy → teal → coral → violeta → amarillo → verde → azul-gris)
export const CHART_SERIES_ORDER = [
  BRAND.navy,
  BRAND.teal,
  BRAND.coral,
  BRAND.violeta,
  BRAND.amarillo,
  BRAND.verde,
  BRAND.azulGris,
]

export const SEMAFORO_COLORS = {
  verde: BRAND.verde,
  amarillo: BRAND.amarillo,
  rojo: BRAND.rojo,
  sin_datos: BRAND.grisClaro,
}

export const SEMAFORO_LABELS = {
  verde: 'Verde',
  amarillo: 'Amarillo',
  rojo: 'Rojo',
  sin_datos: 'Sin datos',
}

export const SEMAFORO_TEXT_COLORS = {
  verde: BRAND.verde,
  amarillo: '#8a6d00', // variante oscura del amarillo para que el texto sea legible sobre fondo claro
  rojo: BRAND.rojo,
  sin_datos: BRAND.gris,
}

export const TIPOS_SEGUIMIENTO = [
  { value: 'llamada', label: 'Llamada' },
  { value: 'correo', label: 'Correo' },
  { value: 'reunion', label: 'Reunión' },
  { value: 'nota', label: 'Nota' },
]

export const ESTADOS_CLIENTE = [
  'Activo',
  'Contactado - en seguimiento',
  'Riesgo confirmado',
  'Recuperado',
  'Perdido',
]

export const ROLES = {
  VISUALIZADOR: 'visualizador',
  EJECUTIVO: 'ejecutivo',
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Paleta de marca Laudus — usar SIEMPRE estos tokens (ver CLAUDE.md)
      colors: {
        laudus: {
          navy: '#1C2E50',
          teal: '#49BCC5',
          coral: '#EE743B',
          amarillo: '#FFD84D',
          violeta: '#605BA4',
          verde: '#57B789',
          azulgris: '#405468',
          gris: '#595959',
          grisclaro: '#EEEEEE',
          // Rojo derivado del coral, para el semáforo en estado crítico (riesgo > 60)
          rojo: '#E6462D',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px 0 rgba(28, 46, 80, 0.08)',
      },
    },
  },
  plugins: [],
}

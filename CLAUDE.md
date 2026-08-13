# Proyecto: Dashboard Health Score — Customer Success Laudus

## Qué es
Dashboard web para el equipo de Customer Success de Laudus (ERP SaaS chileno).
Muestra el riesgo de baja (churn) de ~2.500 clientes con un semáforo, para que
directores y ejecutivos vean qué cuentas están en riesgo y actúen.

## Regla de oro de arquitectura
Esta app es SOLO EL FRONTEND (la pantalla). NO calcula el health score y NO llama
a APIs externas (Laudus, Freshsales, etc.). El score ya viene calculado en una tabla
de Supabase. La app solo LEE esa tabla y la muestra. La ÚNICA escritura permitida es
en la tabla `seguimientos` (notas y acciones que registran los ejecutivos).

## Stack
- Frontend: React + Vite + Tailwind CSS.
- Datos y auth: Supabase (Postgres + Auth + Row Level Security).
- Variables de entorno: VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (se configuran en Netlify).
- Deploy: Netlify (auto-deploy al hacer push a la rama main en GitHub).
- Tipografía: Montserrat (SemiBold para títulos, Regular para cuerpo).

## Paleta de marca Laudus (usar SIEMPRE estos HEX)
- Navy #1C2E50 — color principal: texto, titulares, fondos oscuros.
- Teal #49BCC5 — acento principal: botones de acción, links, charts.
- Coral #EE743B — acento cálido: destacar "nuevo" o urgente.
- Amarillo #FFD84D — highlights y badges.
- Violeta #605BA4 — decorativo, 4ta serie de charts.
- Verde #57B789 — éxito, confirmaciones, semáforo verde.
- Azul-gris #405468 — texto secundario, bordes.
- Gris #595959 — párrafos sobre fondo blanco.
- Gris claro #EEEEEE — fondos de cards, filas alternadas de tablas.
- Orden de colores para charts multi-serie: navy → teal → coral → violeta → amarillo → verde → azul-gris.
- Semáforo de riesgo: verde #57B789 (riesgo <30), amarillo #FFD84D (30–60), rojo (>60, usar un rojo derivado del coral), gris #EEEEEE (sin datos).

## Modelo de datos (Supabase)
Tabla `clientes_health` (una fila por cliente, solo lectura para la app):
  rut (text), cliente (text), tamano (text), tier (int), antiguedad (int),
  ejecutivo (text), mrr_actual (numeric), var_mrr (numeric),
  tickets_periodo (int), nps_actual (numeric), csat (numeric),
  dias_sin_acceso (int), api_requests (int), api_user_errors (int),
  riesgo (int 0-100), salud (int), semaforo (text: verde|amarillo|rojo|sin_datos),
  accion_sugerida (text), llamar_urgente (boolean), cobertura_datos (numeric 0-1),
  ya_en_churn (boolean), actualizado_en (timestamptz).

Tabla `seguimientos` (acciones que registran los ejecutivos, lectura y escritura):
  id (uuid), rut (text), usuario_email (text),
  tipo (text: llamada|correo|reunion|nota),
  comentario (text), estado_cliente (text), proxima_accion (date),
  proxima_accion_desc (text), creado_en (timestamptz).

## Usuarios y roles (Supabase Auth + RLS)
- Rol "visualizador" (directores): solo lectura de todo.
- Rol "ejecutivo": lee todo y además puede crear seguimientos y actualizar el
  estado de sus clientes. Un ejecutivo debe poder filtrar "Mi cartera"
  (clientes donde `ejecutivo` coincide con su nombre/email).
Contexto: los ejecutivos usan esto para actuar sobre alertas. Ejemplo real: un
ejecutivo ve que un cliente tiene NPS bajo o lleva días sin entrar al sistema,
lo llama, y deja una nota + una próxima acción para retenerlo.

## Estética
Dashboard ejecutivo, sobrio y profesional (lo ven directores). Fondo claro,
mucho espacio en blanco, cards con sombra suave, números grandes y legibles,
navy como color dominante y teal para lo accionable. Responsive (notebook y celular).

## Datos de ejemplo
Mientras no esté conectado Supabase, usar datos de ejemplo realistas: 8-10 clientes
chilenos con RUT tipo "76.248.488-9", y los ejecutivos "María Bermúdez",
"Cristian Rodríguez" y "Alexander Hermosilla".

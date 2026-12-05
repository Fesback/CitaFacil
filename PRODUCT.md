# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

static HTML/CSS/JS (no build step, no bundler; must open by double-click over `file://`). Bootstrap 5.3.3, Bootstrap Icons, Chart.js via CDN. Classic `<script>` tags only (no ES modules). Global namespace `window.CitaFacil`.

## Users

- **Paciente** (primary): persona de cualquier edad que necesita una cita en un centro de salud de primer nivel. Muchos llegan con poca familiaridad digital, cansancio o ansiedad por el trámite; algunos usan lector de pantalla o necesitan texto grande. Su trabajo: reservar una cita en minutos, con confianza de que quedó registrada, y poder cancelarla si ya no puede asistir.
- **Admisión** (staff): jefa/personal de admisión que monitorea ocupación de cupos, inasistencias, canal de reserva (digital vs. presencial) y uso de accesibilidad para tomar decisiones operativas.

## Product Purpose

CitaFácil digitaliza la reserva de citas de un centro de salud de primer nivel, reduciendo colas y llamadas telefónicas y liberando cupos cuando un paciente cancela. El éxito significa: un paciente completa su reserva sin ayuda y sin errores, confía en que quedó guardada, y admisión ve datos reales y legibles para gestionar la demanda.

## Positioning

Un flujo de reserva pensado primero para accesibilidad (WCAG 2.2 AA), no adaptado después: lenguaje claro, pasos cortos, validación en línea comprensible, lectura en voz alta y alto contraste integrados, sobre un panel operativo que traduce esos mismos datos en decisiones.

## Operating Context

- Proyecto académico; se presenta abriendo el archivo en un navegador (sin servidor).
- Sesión simulada en `localStorage`: cuenta, citas, preferencias de accesibilidad y cupos ocupados por fecha-hora.
- Fechas del calendario de reserva: semanas del 1 de setiembre al 31 de diciembre (mapeo semana → mes: setiembre semanas 1-4, octubre 5-8, noviembre 9-11, diciembre 12).
- Roles con guardas de sesión: reservar / mis citas / dashboard exigen sesión; admisión y paciente ven paneles distintos.
- Cuentas demo conocidas: DNI 12345678 (Rosa Quispe), 87654321 (Juan Pérez), 11223344 (Lucía Mamani); acceso admisión con código ADM-01.

## Capabilities and Constraints

- Registro real persistente: el paciente crea cuenta (DNI 8 dígitos, nombres, apellidos, celular 9 dígitos que inicia en 9, correo opcional) y luego inicia sesión con su DNI. Cuentas demo siguen disponibles para pruebas rápidas.
- Reserva en asistente por pasos: (1) paciente y especialidad, (2) día y hora entre cupos disponibles, (3) resumen y confirmación con código de cita tipo `CF-XXXX`.
- Regla de negocio: máximo una cita activa por DNI + especialidad; reservar descuenta cupo; cancelar lo devuelve.
- Mis citas: búsqueda por DNI o código, listado de citas activas, cancelación con confirmación.
- Panel de admisión: KPIs de ocupación, inasistencia, canal presencial y uso de accesibilidad; filtros por mes y especialidad; dos gráficos (barras por especialidad, evolución semanal); tabla de respaldo accesible. Debe leer los datos reales de `localStorage`.
- Preferencias de accesibilidad persistentes: letra grande, alto contraste, lectura en voz alta.
- Sin backend, sin autenticación real, sin datos de producción: todo es simulado y debe etiquetarse como tal en el panel.

## Evidence on Hand

- Datos demo de especialidades, médicos, horarios y 60 registros semanales ya definidos en `js/data.js`.
- No hay imágenes de marca, logos, testimonios ni métricas reales. No inventar testimonios, clientes ni resultados de producción; datos ilustrativos deben rotularse como sintéticos.

## Product Principles

1. Claridad primero: cada pantalla tiene un objetivo obvio y un único siguiente paso visible.
2. Confianza visible: el paciente siempre sabe qué quedó registrado y qué pasará después.
3. Accesibilidad como fundamento, no como extra.
4. Orden operativo: admisión entiende la situación de un vistazo.
5. Honestidad académica: los datos simulados se declaran como tales.

## Accessibility & Inclusion

- Objetivo WCAG 2.2 AA: contraste, foco visible, navegación por teclado, regiones aria-live para anuncios, etiquetas en formularios, objetivos táctiles amplios.
- Opciones persistentes: letra grande, alto contraste, lectura en voz alta (SpeechSynthesis).
- Lenguaje claro en español peruano; evitar jerga administrativa.

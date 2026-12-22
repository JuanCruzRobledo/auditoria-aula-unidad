# Informe formal en PDF

Base: `assets/templates/informe-base.html` (estilos listos para imprimir en A4). Se completa a mano con el contenido consolidado
y se convierte con `node scripts/generar_pdf.mjs <entrada.html> <salida.pdf>`.

## Estructura (en este orden)
0. **Portada**: materia y cursada, unidad auditada, URL, fecha de la auditoría, modalidad (solo lectura), método, y la nota
   "Elaborado con asistencia de Claude; borrador basado en evidencia: las decisiones las toma el equipo docente". El campo
   **Revisor** lo completa el tutor (si dio su nombre, va; si no, queda en blanco). No agregues datos personales no pedidos.
1. **Resumen ejecutivo**: cuántos hallazgos brutos y cuántos consolidados, los 10 más urgentes (tabla con severidad y ID), lo que
   está bien.
2. **Alcance, método y limitaciones**: qué se auditó, cómo, y **lo que no se pudo verificar** (videos, vista de alumno,
   compilación, recursos con cuenta, API). Contradicciones resueltas.
3. **Inventario de la unidad**: tabla por pestaña (sección, nombre, contenido, acceso) y tabla de videos con duración real y
   declarada.
4. **Hallazgos consolidados**: agrupados por tema (acceso y configuración, hilo conductor y contenido, cuestionarios y
   evaluación, material de apoyo, navegación y consistencia). Cada hallazgo: ID, severidad, evidencia, impacto, propuesta y
   origen. Usá `<div class="hall">`.
5. **Recuento por pestaña** y severidad (con la salida de `contar_hallazgos.mjs`).
6. **Hilo conductor**: mapa de conceptos, huecos, decisión que debe tomar la cátedra (opciones A/B), estructura propuesta, orden del TP.
7. **Propuestas por tipo de material**: PDF y presentaciones, videos (incluyendo videos nuevos sugeridos), código y repositorios,
   cuestionarios.
8. **Plan de acción priorizado**: bloqueantes antes de abrir el aula, primera cursada, mejora continua. Con responsable sugerido.
   Incluí qué se corrige con `revision-apuntes-unidad` y qué lo aplica el tutor en el aula.
9. **Anexos**: lista de los informes por pestaña.

## Reglas
- Tono formal, en tercera persona, sin juzgar a personas. Español.
- Todo número sale de una fuente: recontá, no copies resúmenes.
- Marcá lo inferido como inferido. Marcá lo no verificado en un recuadro.
- Un hallazgo repetido en varias pestañas es **uno** con varias ubicaciones.
- No incluyas datos de alumnos reales. Si el aula tiene alumnos, el informe habla de grupos, no de personas.
- Revisá el PDF antes de entregarlo: portada, una página con tablas y una con hallazgos; que no haya tablas cortadas ni
  encabezados huérfanos. Si no podés mirar el PDF, decilo.
- Guardá junto al PDF el `.html` fuente y la carpeta `anexos_informes_por_pestana/`.

## Nombre de archivos
`Informe_Auditoria_<aula>_<unidad>.pdf`, `informe.html`, `INFORME_….md` (opcional) en `<carpeta de salida>`.

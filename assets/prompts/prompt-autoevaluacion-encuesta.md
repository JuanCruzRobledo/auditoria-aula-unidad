# Prompt: Autoevaluación y Encuesta de cierre

TU TAREA: las pestañas **Autoevaluación** (sección {{SECCION_A}}) y **Encuesta de cierre** (sección {{SECCION_B}}) de la unidad.
URLs: `{{URL_SECCION_A}}` y `{{URL_SECCION_B}}`.
NOMBRE_TU_PESTAÑA = `P{{SECCION_A}}_{{SECCION_B}}_autoeval_encuesta`, prefijo `P{{SECCION_A}}` (autoevaluación) y `P{{SECCION_B}}` (encuesta).

## Autoevaluación (cuestionario)
- `view.php`: intentos, límite de tiempo, calificación para aprobar, método, apertura y cierre, descripción, finalización.
  **Restricciones de la actividad y de la sección**, con texto exacto.
- Configuración completa por `modedit.php` en solo lectura (comportamiento, revisión, barajado, retroalimentación global).
- Edición del cuestionario (`mod/quiz/edit.php`, solo lectura): cantidad de preguntas (la planilla de la cátedra, si se conoce,
  indica el estándar; por ejemplo 10), y **cada pregunta**: enunciado, opciones, correcta, retroalimentación por opción y general,
  ambigüedades (¿hay dos opciones defendibles?), imprecisiones técnicas, pistas de formato (la correcta más larga, única sin
  punto final), símbolos de formato visibles (backticks de Markdown), repetición de conceptos, cobertura del tema (¿evalúa lo
  enseñado y solo eso? ¿hay saltos en la numeración del banco?).
- **Política**: umbral de aprobación frente a la cantidad de preguntas (¿cuántos errores se permiten?), intentos ilimitados,
  preguntas fijas, y qué habilita aprobar (la encuesta, la unidad siguiente). Comparala con las autoevaluaciones de las
  unidades vecinas.
- Nombre y texto guía: ¿informan nota mínima, intentos y qué se habilita al aprobar?

## Encuesta (feedback)
- `view.php` y, si tu rol lo permite, `mod/feedback/edit.php` en solo lectura: preguntas, tipos, obligatoriedad, anonimato,
  modo de grupos, respuestas enviadas, restricción. **No la completes.**
- ¿Es realmente la de esta unidad y no una copia con otro título? ¿Tiene preguntas propias de la unidad o es genérica?
  Ortografía (tildes, "Sí"), registro (voseo y tuteo mezclados), coherencia entre la introducción y lo que pregunta,
  escalas, modo de grupos comparado con las otras unidades (quién ve las respuestas), nombre y ícono frente a las demás.
- Su papel en la cadena de desbloqueo (¿qué abre?).

## Textos guía de ambas pestañas
Íconos, nombres, mayúsculas, coherencia con las unidades vecinas.

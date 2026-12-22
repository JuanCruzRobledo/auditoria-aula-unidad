# Lista de verificación por tipo de recurso

Se aplica a cada recurso de la unidad. Marcá siempre: **qué se verificó**, **cómo** y **qué quedó sin verificar**. Si encontrás un
tipo que no está acá, aplicá la lista general, y agregalo a tu informe en "Qué se aprendió de este tipo de recurso".

## Lista general (todo recurso)
- Título exacto, tipo, URL o `cmid`, ubicación (sección y orden).
- Visible u oculto ("Ocultado a los estudiantes"); fechas de disponibilidad.
- Restricción de acceso: texto exacto; qué la desbloquea; ¿hay una cadena que puede dejar trabado a un alumno?
- Finalización: ¿manual o automática?, ¿qué condición?, ¿coincide con el texto?
- Nombre y ortografía (tildes, mayúsculas, espacios finales, doble espacio), coherencia con unidades vecinas.
- Íconos y emojis: ¿orientan o sobran?, ¿se leen bien con un lector de pantalla?
- Registro (tuteo, voseo, usted, tercera persona): ¿consistente?
- ¿Para quién es (alumno o docente)? ¿Hay contenido de uso docente visible al alumno?

## Label (texto/medios)
- Leer completo, incluso los `<details>` colapsados. Extraer enlaces, imágenes, iframes, botones y `<script>`.
- Los tiempos y cantidades declarados: sumalos y compará con la realidad.
- Orden y claridad: ¿se entiende qué hacer primero y qué después?
- Botones que dependen de scripts o estilos que Moodle puede filtrar.
- Texto alternativo de imágenes.

## Archivo PDF / Word / presentación
- Abre sin error; páginas; peso (MB); metadatos (autor, fecha de creación, herramienta).
- Índice contra contenido real: ¿cumple lo que promete?
- Contenido técnico: errores del lenguaje o del tema, ejemplos que no compilan o no funcionan, estadísticas sin fuente.
- Conceptos usados que todavía no se enseñaron (hilo conductor).
- Redacción: errores, registro, frases genéricas, rastros de IA (`[cite…]`, "Made with…", "Guía definitiva", viñetas repetidas).
- Código como texto o como imagen; imágenes con texto ilegible o con errores de tipeo.
- Portada (materia, unidad, tema, revisor), bibliografía, autoría, fecha.
- Para el material de documentos del aula: derivar a `revision-apuntes-unidad` para la corrección.

## Video
- Si es YouTube: id, título, canal, duración, fecha, estado (público, no listado, privado, eliminado o con restricciones), subtítulos
  (manuales o automáticos).
- Coincide con el tema y el orden pedagógico; versión de herramientas (IDE, JDK, framework) acorde al curso.
- Duración razonable (más de 15 minutos sin capítulos es señal); suma por actividad contra la declarada.
- Canal: ¿institucional o personal? Un video "no listado" en un canal personal es un riesgo de continuidad.
- Transcripción: solo si es barata; si YouTube bloquea, declarar "contenido no verificado" y dejar un checklist al tutor.
- Nunca afirmar qué cubre un video sin haberlo visto o transcripto: se deduce del título y se marca como tal.

## Enlace externo
- Estado HTTP, redirecciones, tiempo de respuesta; si pide iniciar sesión (Google, NotebookLM, Drive, Colab).
- Un login no prueba que el recurso exista: declarar "no verificable sin cuenta" y avisar que el alumno necesita cuenta.
- Repositorios: apunta a la carpeta correcta o a la raíz; README; archivos compilados; datos personales; licencia.
- Dependencia de terceros (publicidad, cookies, planes gratuitos con límites).

## Cuestionario (`quiz`) — solo lectura
- Configuración: apertura y cierre, límite de tiempo, intentos, método de calificación, nota para aprobar, comportamiento, revisión,
  barajado, descripción (¿informa preguntas, intentos y umbral?).
- Preguntas: cantidad; cada enunciado, opciones, correcta, retroalimentación (por opción y general); ambigüedades; dos opciones
  defendibles; preguntas que no se pueden resolver con el material; pistas de formato (la correcta más larga, única con punto);
  símbolos de Markdown visibles; errores técnicos; restos de otros documentos; nombres internos con autoría.
- Cobertura: temas evaluados contra temas enseñados; conceptos repetidos; huecos.
- Política: ¿se puede aprobar por ensayo y error?, ¿cuántos errores permite el umbral?, ¿qué habilita aprobar?
- Restricción: ¿exige otra actividad "realizada" o "superada"?
- **No iniciar intentos.**

## Tarea (`assign`) — solo lectura
- Fechas: inicio, entrega, cierre, fecha esperada de finalización; ¿hay alguna?
- Tipo de entrega: archivo, texto; formatos y tamaño; cantidad de archivos.
- Intentos máximos y reapertura: ¿la regla funciona con ese máximo?
- Calificación: escala, nota de aprobación, rúbrica o guía, calificación simple; ¿criterios publicados?
- Finalización: por envío o por aprobación; ¿un envío vacío desbloquea cosas?
- Grupos: modo, grupos de ciclos anteriores en el selector.
- Notificaciones, anotación de PDF, texto de la consigna contra la configuración.
- **No entregar nada.**

## Foro
- Debates y mensajes (sin responder, de otros ciclos), suscripción (¿forzada?), finalización, nombre contra otras unidades.
- ¿Los textos de la unidad lo enlazan ("foro de dudas")?
- Tipo de foro y modo de grupos.

## Encuesta (`feedback`)
- Preguntas y tipos, obligatoriedad, anonimato, modo de grupos (quién ve las respuestas), restricción.
- Ortografía, registro, coherencia entre la introducción y las preguntas, preguntas específicas de la unidad.
- **No completarla.**

## Carpeta / archivo de código / ZIP
- Contenido completo, árbol de archivos, tamaño, versión.
- Build: archivos de configuración coherentes (clase principal, versión del lenguaje), carpetas de compilación incluidas,
  archivos de IDE, README.
- Código: compila (si hay entorno) y ejecuta; convenciones; nombres coherentes con el material; mensajes; validaciones; datos
  personales (alias, `@author`); rastros de IA; dependencias de temas no vistos; coincidencia con la consigna.
- Si no hay entorno para compilar: revisar a mano y **declararlo**.

## Otros tipos frecuentes
- **Glosario / wiki / libro / página:** completitud, enlaces internos, estructura, si es de edición libre y quién edita.
- **Lección:** páginas, saltos, preguntas, calificación, si exige completarla.
- **H5P / SCORM / Genially / Kahoot:** ¿registra nota?, ¿finaliza solo?, ¿cuánto dura de verdad?, publicidad, cookies, cuenta requerida.
- **Herramienta externa (LTI) / reunión virtual / asistencia:** requisitos de cuenta, fechas, quién los administra.
- **Base de datos / taller:** fases, fechas, criterios, quién evalúa a quién.

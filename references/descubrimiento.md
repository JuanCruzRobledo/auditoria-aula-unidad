# Descubrimiento de la unidad y reparto de subagentes

**No supongas la numeración de secciones.** En una auditoría real la Unidad 3 eran las secciones 14 a 20, pero eso es propio de
ese curso. Cada aula se descubre.

## 1. Correr el inventario
1. Abrí cualquier página del curso en el navegador del tutor (ya con sesión).
2. Ejecutá `scripts/inventario_curso.js` con `javascript_tool`: pegá el contenido del archivo y, al final, llamá
   `inventarioCurso({ curso: <ID>, desde: 0, hasta: <última sección>, pausaMs: 1200 })`. Devuelve JSON.
   - Sin `hasta`, intenta detectarlo leyendo el índice del curso.
   - Para una sola unidad: `inventarioCurso({ curso: <ID>, secciones: [14,15,16] })`.
3. El resultado, por sección: `id`, `titulo`, `visible`, `restriccion` (texto exacto), `modulos[]` con `cmid`, `tipo`, `nombre`,
   `url`, `oculto`, `restriccionModulo`, `finalizacion`; más `enlaces[]`, `iframes[]` y `largoHtml`.
4. Las pestañas hijas se agrupan bajo su unidad por la **barra de pestañas** de la sección (`ul.nav-tabs` / `.tabs-onetopic`) o por
   el título ("1- …", "Unidad 3 …"). Si no se puede deducir, preguntale al tutor.

## 2. Qué mostrarle al tutor (y esperar el OK)
- Tabla de pestañas: sección, nombre, visible/oculta, cantidad y tipos de módulos, restricción.
- **Señales a destacar** antes de repartir:
  - pestañas ocultas (`visible: false`);
  - restricciones con fechas de otro año o que rompen el ritmo de las demás unidades;
  - tipos de módulo poco comunes (lesson, wiki, glossary, workshop, scorm, h5pactivity, lti, bigbluebuttonbn, data, book, page);
  - secciones vacías o sin título;
  - cantidad de módulos mayor a 15 (se divide el subagente);
  - pestañas de un tipo que no tiene prompt propio.

## 3. Qué prompt usar por tipo de pestaña
Se decide por el **contenido** (módulos y títulos), no por el número de sección:

| Si la pestaña tiene… | Prompt |
|---|---|
| Foro de consultas y un label de hoja de ruta (la sección "padre" de la unidad) | `prompt-portada-foro.md` |
| Labels con videos, carpetas de apuntes, cuestionarios, lúdica (suele llamarse Actividades) | `prompt-actividades.md` |
| Un TP en archivo, una tarea (`assign`) y un archivo de soluciones | `prompt-practica.md` |
| Label con video y repositorio, apunte, presentación | `prompt-microteaching.md` |
| Un cuestionario de cierre (autoevaluación) o una encuesta (`feedback`) | `prompt-autoevaluacion-encuesta.md` |
| Label con botones a videos de resolución | `prompt-soluciones.md` |
| Todo el curso (una vez por auditoría) | `prompt-linea-base.md` |
| **Cualquier otra cosa** (glosario, laboratorio, repaso, reuniones, evaluaciones, SCORM, H5P, LTI, base de datos, wiki…) | `prompt-pestana-nueva.md` |
| Derivaciones a confirmar (segunda ronda) | `prompt-verificacion-cruzada.md` |

Si una pestaña mezcla tipos (por ejemplo, Práctica con un cuestionario), usá el prompt principal y agregale al final: "Además
revisá <módulo> con la lista de `references/checklist-por-recurso.md`".

## 4. Reparto
- **Un subagente por pestaña**, más uno de línea base. Si hay otras pestañas ocultas o desconocidas, un subagente por cada una.
- Pestaña grande (más de 15 módulos o más de 30 mil caracteres de HTML): dos subagentes, uno con los primeros módulos y otro con
  el resto; el prompt lleva `{{PARTE}}`.
- Reemplazá los `{{...}}` del prompt común y del específico. Guardá cada prompt armado en `<salida>/prompts/` por trazabilidad.
- Lanzalos en segundo plano. Con el campus lento: tandas de 3 o 4.
- Cada subagente: pestaña propia del navegador, solo lectura, informe en `<salida>/hallazgos/<pestaña>.md`.

## 5. Cuando aparece algo nuevo en el camino
Durante la auditoría surgen cosas que no estaban en el plan: un módulo oculto, un enlace a un sitio que no se conocía, una pestaña
agregada, un tipo de recurso nuevo en una derivación. Regla: **se revisa**. Se asigna un subagente con `prompt-pestana-nueva.md`
(o la coordinación lo revisa directo si es chico) y el hallazgo se agrega al informe. Al cerrar, el informe debe decir cuántas
cosas "nuevas" aparecieron y qué se hizo con cada una.

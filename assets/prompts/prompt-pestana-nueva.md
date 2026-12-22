# Prompt: pestaña, módulo o tipo de recurso que no tiene prompt propio

Usalo cuando el inventario muestre algo que ninguno de los otros prompts cubre: una pestaña con nombre nuevo (por ejemplo
"Laboratorio", "Glosario", "Repaso", "Encuentros", "Evaluación"), un módulo de un tipo poco común (lección, glosario, wiki, taller,
SCORM, H5P, reunión virtual, asistencia, base de datos, herramienta externa LTI, libro, página, URL) o un bloque que apareció
durante la auditoría.

TU TAREA: auditar **{{QUE_AUDITAR}}** (sección {{SECCION}}: `{{URL_SECCION}}`, o el módulo `{{URL_MODULO}}`).
NOMBRE_TU_PESTAÑA = `P{{SECCION}}_{{NOMBRE_CORTO}}`, prefijo `P{{SECCION}}`.

Método:
1. **Identificá qué es**: tipo de módulo (clase `modtype_*` del HTML), para quién es (alumno o docente), qué función cumple en la
   unidad y en qué momento del recorrido aparece.
2. **Buscá su lista en `references/checklist-por-recurso.md`** y aplicala. Si no hay lista para ese tipo, construí una con estas
   preguntas y dejala escrita en tu informe para que la skill la incorpore:
   - ¿Abre? ¿Para quién? ¿Con qué restricciones y fechas?
   - ¿Se entiende qué hay que hacer y cuándo? ¿Hay guía, plazo, criterio de evaluación?
   - ¿Qué dependencias tiene (de qué se desbloquea, qué desbloquea)? ¿Se puede quedar un alumno trabado?
   - ¿Registra nota o finalización? ¿Es coherente con lo que dice el texto?
   - ¿Depende de terceros (cuentas, servicios externos, cookies, publicidad)?
   - ¿Tiene contenido que no debería ser visible para el alumno (respuestas, guiones docentes)?
   - ¿Es accesible (texto alternativo, subtítulos, contraste, lectores de pantalla)?
   - ¿Es coherente en nombre, ícono, registro y formato con el resto del aula?
3. **Leé el contenido completo** (documentos, videos, enlaces, preguntas) como en el resto de las pestañas.
4. **Compará** con recursos equivalentes de otras unidades, si los hay.
5. Si descubrís otro tipo de recurso dentro de este, auditalo también y avisalo en DERIVACIONES ("recurso nuevo").

Sumá a tu informe una sección **"Qué se aprendió de este tipo de recurso"** (3 a 8 líneas) para actualizar la lista de
verificación de la skill.

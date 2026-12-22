# Ciclo de corrección hasta llegar a 10/10

La auditoría no termina en el informe: el objetivo es que el aula quede lista. El informe incluye un plan; este es el ciclo para
ejecutarlo. **La skill no modifica el aula por su cuenta.**

## 1. Clasificar cada hallazgo por quién lo resuelve
| Tipo | Quién | Cómo |
|---|---|---|
| **Documento** (Word, PDF, presentación, apunte, TP) | Tutor con ayuda de `revision-apuntes-unidad` | Esa skill corrige sobre una copia, regenera con plantilla y exige revisión manual; el tutor sube al aula |
| **Configuración del aula** (fechas, restricciones, visibilidad, intentos, finalización, nombres, enlaces, orden) | Tutor, o el agente con OK explícito por cambio | La skill entrega un **ticket**: dónde (URL del formulario), qué hay, qué poner. Si el tutor autoriza, se aplica un cambio por vez y se verifica leyendo de nuevo |
| **Contenido nuevo** (videos, preguntas, ejercicios) | Equipo docente | La skill entrega borrador y criterios (guion de video, banco de preguntas con retroalimentación, enunciado con ejemplos) |
| **Decisión pedagógica** | Cátedra | Opciones con ventajas y costos |
| **Externo** (canal de video, repositorio ajeno, servicio de terceros) | Su dueño | Se informa; se propone alternativa institucional |

## 2. Ticket de cambio de configuración (formato)
```
Cambio C-NN (hallazgo H-NN)
Dónde:    <URL del formulario o de la sección>
Ahora:    <valor actual, copiado del aula>
Poner:    <valor propuesto>
Motivo:   <una línea>
Verificar después: <qué se debe ver al terminar>
```

## 3. Aplicar cambios con el agente (solo si el tutor lo pide)
- Un cambio por vez, con OK explícito del tutor para **ese** cambio (el OK de uno no vale para otro).
- Mostrar el antes y el después; guardar; **releer** el aula y confirmar el valor.
- Nunca borrar contenido; ocultar o renombrar sí, con OK.
- Nunca tocar calificaciones ni datos de alumnos.
- Registrar cada cambio aplicado en `<salida>/CAMBIOS_APLICADOS.md` (fecha, ticket, antes, después).

## 4. Re-auditoría selectiva
Tras cada tanda:
1. Elegí las pestañas afectadas.
2. Relanzá solo esos subagentes con los mismos prompts, indicando en el contexto qué hallazgos se declararon corregidos
   (para que verifiquen **eso** y busquen regresiones).
3. Actualizá el informe: marcá cada hallazgo como Corregido, Parcial o Pendiente, con evidencia.
4. Repetí hasta cumplir `criterio-10-de-10.md`.

## 5. Cierre
- Informe final con "estado del aula": hallazgos corregidos, pendientes y decisiones tomadas.
- Lista de lo que sigue sin verificarse (vista de alumno, videos) y quién la hace.
- Recordatorio: **la subida y la publicación al aula las hace siempre el tutor.**

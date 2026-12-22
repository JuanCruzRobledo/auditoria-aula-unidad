# Severidades y formato de hallazgo

## Formato obligatorio (un script los cuenta)
```
### <PREFIJO>-<NN> | <Severidad> | <Título corto>
**Evidencia.** …cita corta, URL o cmid, página…
**Impacto.** …qué le pasa al alumno…
**Propuesta.** …qué cambiar, concreta…
```
El encabezado es una sola línea que empieza con `### `, tiene el ID, la severidad y el título separados por ` | `. Severidades
válidas: `Alta`, `Media`, `Baja`, `Mejora`. Los hallazgos nuevos agregados por la coordinación usan prefijo `X` o `C`.

## Escala
| Severidad | Criterio | Ejemplos |
|---|---|---|
| **Alta** | El alumno no puede acceder o avanzar; el material enseña algo incorrecto; una evaluación es injusta o irresoluble; hay riesgo de que el aula no abra o de publicar contenido que no debe; datos inventados | Fecha de apertura de otro año; pregunta sin respuesta posible; "variable local vale null"; solución liberada con un envío vacío |
| **Media** | Degrada la calidad o la coherencia sin impedir avanzar; el alumno se confunde o pierde tiempo | Tiempos declarados incorrectos; ejemplos que cambian de dominio; falta retroalimentación; nombres inconsistentes con efecto en la comprensión |
| **Baja** | Forma, ortografía, estética, detalle sin efecto pedagógico directo | Doble espacio, tilde faltante, ícono repetido |
| **Mejora** | No es un error: es una oportunidad (nuevo recurso, mejor orden, accesibilidad) | Agregar un diagrama; unificar plantillas; capítulos en videos |

Si dudás entre dos, elegí la más grave y explicá el motivo. Un hallazgo de **solo información** ("la presentación del tutor está
oculta") va como `Mejora` con la nota "Información".

## Qué es un hallazgo y qué no
- Un hallazgo es un **hecho verificado** con evidencia, o un **riesgo** claramente marcado como tal.
- No es un hallazgo una opinión de estilo sin impacto; eso va como Mejora.
- Una inferencia (por ejemplo, el contenido de un video deducido del título) se marca "No verificado" y no se cuenta como Alta
  salvo que sea una señal fuerte, y se redacta como "a confirmar".
- **No se juzga a personas.** "La tarea no tiene fecha" sí; "el autor descuidó la tarea" no.
- Se evita el sesgo del volumen: un solo problema repetido en 12 lugares es **un** problema con 12 ubicaciones, no 12 problemas.

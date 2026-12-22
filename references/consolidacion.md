# Consolidación de los informes

Pasos de la coordinación cuando todos los subagentes terminaron.

1. **Leé cada informe completo.** El mensaje final de un subagente es un resumen, no la fuente.
2. **Recontá las severidades** sobre los encabezados `### ID | Severidad | Título`:
   `node scripts/contar_hallazgos.mjs <carpeta_hallazgos>`. Usá estos números en el informe; no los del resumen de cada agente
   (suelen diferir porque mezclan categorías o cuentan distinto).
3. **Resolvé contradicciones verificando en el aula.** Ejemplo real: un informe decía que un archivo era visible para los
   alumnos y otro que estaba oculto; se leyó el HTML del módulo ("Ocultado a los estudiantes") y se corrigió. Anotá en el informe qué
   contradicción hubo y cómo se resolvió (sección "Contradicciones resueltas").
4. **Atendé las derivaciones.** Agrupalas por pestaña destino. Descartá las que otro informe ya contestó, verificá vos las
   puntuales, delegá el resto (`prompt-verificacion-cruzada.md`). Repetí hasta que no queden pendientes.
5. **Unificá en problemas consolidados.** Un problema consolidado agrupa hallazgos equivalentes de varias pestañas (por ejemplo,
   "fechas de ciclo viejo" aparece en la portada, en actividades, en práctica y en autoevaluación). Dale un ID propio `H-NN`,
   la severidad más alta del grupo, y listá los IDs de origen. Descartá duplicados exactos; no uses "relleno".
6. **Separá lo verificado de lo inferido.** Todo lo que se dedujo (contenido de un video por su título, por ejemplo) va marcado.
7. **Armá el mapa de conceptos** (`references/hilo-conductor.md`) con la línea base y lo que hallaron las pestañas.
8. **Calculá lo que se puede calcular:** sumas de duración de videos, totales de peso, cantidad de módulos, tabla de recuento por
   pestaña y severidad.
9. **Escribí el resumen ejecutivo** con: cuántos hallazgos brutos y cuántos consolidados, los diez más urgentes, lo que está bien.
10. **Guardá todo** en `<salida>/`: informes originales en `anexos_informes_por_pestana/`, la consolidación en Markdown
    (`INFORME_…md`) y el HTML/PDF.

## Qué NO hacer
- No cambies una severidad "para que cierre": si cambia, explicá por qué.
- No agregues hallazgos sin evidencia.
- No elimines una derivación no resuelta: pasa a "lo que no se pudo verificar".
- No nombres personas como causa; describí el hecho.

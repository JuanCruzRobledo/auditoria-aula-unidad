# Prompt: verificación cruzada de derivaciones (segunda ronda)

La coordinación reunió las derivaciones que los demás subagentes dejaron sobre la pestaña **{{PESTAÑA_DESTINO}}**
(sección {{SECCION}}: `{{URL_SECCION}}`). Tu tarea es **confirmarlas o refutarlas con evidencia**, no rehacer la auditoría de la
pestaña.

Usá el contexto común (acceso, reglas de solo lectura, pestaña propia del navegador, rutas de salida). Escribí tu informe en
`{{CARPETA_SALIDA}}/hallazgos/X{{SECCION}}_verificacion.md`.

## Derivaciones a verificar
{{LISTA_DE_DERIVACIONES}}

Cada una trae: quién la planteó (ID del hallazgo de origen), qué se sospecha y qué dato pide.

## Formato
Para cada derivación, una entrada:
`### X<SECCION>-<NN> | <Severidad o "Sin hallazgo"> | <qué se verificó>`
- **Veredicto**: Confirmada, Refutada, Parcial o No verificable.
- **Evidencia**: cita, URL, página, valor exacto leído.
- **Si cambia la severidad o los hechos del hallazgo de origen**, decilo con su ID.

Si al verificar encontrás algo nuevo, informalo como hallazgo nuevo en la misma pestaña (y avisá si toca otra). No juzgues
personas. Cerrá con "Lo que NO pude verificar".

# Lecciones aprendidas (de una auditoría real de una unidad: 7 revisiones en paralelo)

Leelas ante cualquier tropiezo. Cada una costó tiempo la primera vez.

1. **Cada subagente, su propia pestaña del navegador.** Si comparten pestaña se pisan. Con `tabs_create` y pasando siempre el `tabId`.
2. **El campus se pone lento con varios agentes** leyendo en paralelo (hasta 40 s por página). Tandas de 3 o 4, `fetch` de a una
   página con pausas y tiempo máximo. Una consulta masiva se cuelga.
3. **YouTube bloquea los subtítulos** con muchas consultas (429). No insistir, no usar proxies. El contenido de los videos queda
   "no verificado" y se entrega un checklist al tutor para que los vea.
4. **El navegador no puede guardar archivos a disco** (no puede enviar a un servidor local). Los PDF y ZIP se analizan en memoria
   con pdf.js, JSZip o fflate. Se dice en el informe.
5. **La API del campus puede fallar** ("Acceso inválido" al emitir token) cuando las credenciales guardadas vencieron. No frena la
   auditoría: se hace por navegador, y se avisa al tutor para que rehaga `configurar`.
6. **Nunca ingreses credenciales.** El tutor inicia sesión él mismo en el navegador integrado.
7. **Los resúmenes de los subagentes se contradicen.** Un informe decía que un archivo estaba visible y otro que estaba oculto: se
   resolvió leyendo el HTML ("Ocultado a los estudiantes"). Verificá antes de consolidar.
8. **Los conteos de los resúmenes no cierran.** Recontá con `contar_hallazgos.mjs` sobre los encabezados.
9. **Las derivaciones se pierden si no hay quien las reparta.** Los subagentes no se hablan: la coordinación agrupa y reparte.
10. **Rol docente ≠ vista de alumno.** Declaralo siempre; probá cambiando de rol si el tutor lo autoriza.
11. **No hay JDK (u otro compilador) en todos los equipos.** Si falta, el código se revisa a mano y se declara "no compilado".
12. **El contenido real manda sobre el índice.** Un complemento cuyo índice prometía otro tema (copiado de otra unidad) solo se
    detecta leyendo el cuerpo.
13. **Los materiales "opcionales" terminan siendo la fuente principal.** Si el apunte obligatorio tiene 2 páginas y el
    complemento 9, el alumno estudia del complemento: auditalo con el mismo rigor.
14. **El hilo conductor se rompe en los ejemplos, no en los títulos.** Un título de unidad coherente no garantiza que los
    ejemplos de los ZIP, apuntes o video no usen conceptos futuros. Leé el código.
15. **Las fechas de otro ciclo son lo más frecuente y lo más grave.** Revisá todas las restricciones, de secciones y de módulos, y
    las de unidades vecinas para comparar el ritmo.
16. **La cadena de bloqueos puede dejar trabado al alumno.** Mapeala completa: qué desbloquea qué, y con qué criterio ("realizada"
    contra "superada").
17. **Una tarea "completada al hacer un envío" libera cosas con un archivo vacío.** Revisá siempre la finalización.
18. **Un 0 no es lo mismo que "sin datos".** Un foro con 0 debates puede ser un aula limpia o un curso sin alumnos. Distinguilo.
19. **Los textos de guía suelen estar desactualizados** respecto de las pestañas reales (faltan pestañas, nombres distintos).
20. **Recursos que piden cuenta (NotebookLM, Drive, Colab) no se pueden verificar** sin cuenta: se registra "requiere cuenta" y
    se avisa al alumno.
21. **Genially y similares:** banner de cookies, publicidad y falta de registro de nota son la regla, no la excepción.
22. **Los videos en canales personales "no listados" son un riesgo de continuidad**: si el autor los borra, se rompen sin aviso.
23. **No inventes.** Todo lo que no se pudo ver va a "lo que no se pudo verificar". Es lo que más valora el tutor.
24. **Un solo problema repetido en 12 lugares es un problema.** Consolidá para que el informe sea útil.
25. **No juzgues a personas.** Los hechos y su impacto son suficientes.
26. **Revisá el PDF del informe antes de entregarlo**: tablas cortadas, encabezados huérfanos, portada.
27. **Dejá un registro de lo nuevo que apareció.** Si durante la auditoría surgieron pestañas o recursos no previstos, el informe lo
    dice y explica cómo se revisaron.

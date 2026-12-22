# Prompt: pestaña de Actividades (la más pesada)

TU TAREA: la pestaña **Actividades** (sección {{SECCION}}: `{{URL_SECCION}}`). Suele ser la más grande: varios labels con
videos, carpetas de apuntes, cuestionarios, infografías, código de apoyo y una actividad lúdica. Si el mapa indica que fue
dividida, hacé solo tu parte: {{PARTE}}.
NOMBRE_TU_PESTAÑA = `P{{SECCION}}_actividades`, prefijo `P{{SECCION}}`.

Revisá, **sin saltear nada**:
1. **Labels de cada actividad**: leelos completos (pueden ser bloques `<details>` colapsados; el HTML los trae igual). Extraé
   TODOS los videos, enlaces, imágenes, iframes, botones y scripts. Verificá que cada texto guía diga lo que hay (tiempos,
   contenidos, orden). Contá los emojis y señalá si se repiten sin función.
2. **Videos**: por cada uno, id, título, canal, **duración real**, fecha, estado (público, no listado, privado, eliminado),
   si tiene subtítulos y de qué trata. Sumá la duración real por actividad y compará con la declarada. ¿Siguen el hilo del
   tema? ¿Están en orden pedagógico? ¿Alguno es muy largo? ¿Son de un autor externo y de qué año (IDE, versión)?
3. **Enlaces externos**: estado, redirecciones, si piden iniciar sesión (cuadernos de NotebookLM, Drive, Genially,
   Colab, GitHub). Un login no prueba que el recurso exista: declaralo "no verificable sin cuenta" y avisá que el alumno
   necesita cuenta. Repositorios: ¿el enlace lleva a la carpeta correcta?, ¿README?, ¿archivos compilados versionados?
4. **Carpetas de apuntes y archivos**: abrí y leé el CONTENIDO COMPLETO de cada PDF, Word y presentación: páginas, peso,
   índice, temas, errores técnicos del lenguaje, errores conceptuales, redacción, rastros de IA ("[cite…]", frases genéricas,
   estadísticas sin fuente, marcas "Made with…"), registro (tuteo, voseo, usted, tercera persona), bibliografía, autoría,
   coherencia entre actividades y orden pedagógico. Si el índice promete algo que el cuerpo no trata, es un hallazgo.
   ¿Los ejemplos usan conceptos que todavía no se enseñaron? (anotalos; es el hallazgo más importante para el hilo conductor).
5. **Infografías e imágenes**: renderizalas a tamaño completo y leé el texto (errores de tipeo, códigos mal escritos, tablas
   duplicadas), peso en MB, texto alternativo.
6. **Código de apoyo (ZIP, repos)**: descomprimilo en memoria, leé todos los archivos; ¿compila?, ¿configuración de build
   coherente?, ¿carpetas de compilación incluidas?, ¿datos personales (alias, `@author`)?, ¿nombres que contradicen el material?
   Si hay un JDK o el runtime correspondiente, compilalo y ejecutalo; si no, revisalo a mano y declaralo.
7. **Cuestionarios**: de cada uno, `view.php` (intentos, tiempo, calificación para aprobar, método, fechas, descripción) y, si
   tu rol lo permite, la edición en **solo lectura** (`mod/quiz/edit.php` y el formulario de cada pregunta, sin guardar) para
   leer **cada pregunta**: enunciado, opciones, respuesta correcta, retroalimentación (¿vacía?), ambigüedades, preguntas que no
   se pueden resolver con el material, errores técnicos, pistas de formato (la correcta es la más larga o la única con punto),
   temas evaluados vs. temas enseñados. Anotá la restricción de cada cuestionario.
8. **Actividad lúdica o interactiva** (H5P, Genially, Kahoot, etc.): ¿registra nota?, ¿finaliza sola?, ¿pide cuenta?,
   ¿muestra publicidad o cookies de terceros?, ¿el tiempo declarado es real? Jugala si podés sin enviar nada.
9. **Cobertura**: contrastá lo que enseñan videos y apuntes con lo que preguntan los cuestionarios y con la práctica. ¿Falta algún
   concepto base? ¿Se evalúa algo que no se enseñó? Comparala con la pestaña de Actividades de las unidades vecinas.

# Dependencias: instalar y verificar las dos skills

La skill `auditoria-aula-unidad` **no copia** el código de las otras dos: las usa. Al activarse, verificá que existan. Si falta
alguna, decile al tutor cuál y **pedile OK para instalarla vos**; con su OK corré los comandos de abajo con Bash (solo desde
esos repositorios) y verificá que quedó la carpeta. Sin OK, mostrale el comando y esperá. Reiniciar Claude Code y correr
`configurar` (credenciales) siguen siendo del tutor.

## 1. `tup-campus-navigator` (versión del grupo)

Opera el campus por API REST oficial (mapeo de comisiones, `auditar_aula` para la matriz de unidades, foros, mensajes, informes).
Repositorio del grupo: https://github.com/Group-Active-IA/Skill-Moodle

Cómo verificar: existe la carpeta `~/.claude/skills/tup-campus-navigator` (en Windows `%USERPROFILE%\.claude\skills\tup-campus-navigator`)
o la skill figura en la lista de skills disponibles, o hay herramientas `mcp__moodle-tutor__*`.

Si falta:

```
git clone https://github.com/Group-Active-IA/Skill-Moodle.git ~/.claude/skills/tup-campus-navigator
bash ~/.claude/skills/tup-campus-navigator/install.sh
```

El instalador crea un entorno Python aislado y registra el servidor MCP. Después hay que **reiniciar Claude Code** y correr la
herramienta `configurar` (usuario y contraseña del campus; **los escribe el tutor**, nunca vos). Detalle en el README de esa skill.

Si el tutor ya la tiene instalada desde otro origen (por ejemplo un fork propio), no se la reemplaces: alcanza con que funcione.

Si el campus no es el de la TUP, esta skill no aplica; seguí solo con el navegador.

## 2. `revision-apuntes-unidad`

Revisa y corrige cualquier documento del aula (Word, PDF, presentaciones, Markdown) con un subagente detector y uno corrector por
documento, plantilla única para teoría y TP y **revisión manual obligatoria** antes de subir.
Repositorio: https://github.com/JuanCruzRobledo/revision-apuntes-unidad

Cómo verificar: existe `.claude/skills/revision-apuntes-unidad` en el proyecto o `~/.claude/skills/revision-apuntes-unidad`, o figura
en la lista de skills.

Si falta (instalación personal, para todos los proyectos):

```
git clone https://github.com/JuanCruzRobledo/revision-apuntes-unidad.git ~/.claude/skills/revision-apuntes-unidad
```

Esa skill necesita Python 3.10 o superior con PyMuPDF, python-docx y Pillow (su propio `preflight.py` lo verifica). **No es
necesaria para auditar**: solo para corregir documentos (Fase 7). Si el tutor no la quiere todavía, auditá igual y dejá el paso
de corrección documentado como pendiente.

## Qué hacer según lo que falte

| Situación | Acción |
|---|---|
| Faltan las dos | Mostrar los dos comandos, esperar. Se puede empezar a auditar solo con el navegador, pero decilo. |
| Falta `tup-campus-navigator` | Auditar por navegador (todo funciona); `auditar_aula` y la API quedan sin usar. Avisarlo en "lo que no se pudo verificar". |
| Falta `revision-apuntes-unidad` | Auditar normalmente; la corrección de documentos queda bloqueada hasta instalarla. |
| La API falla ("Acceso inválido" al emitir token) | Las credenciales guardadas están vencidas: pedirle al tutor que corra `configurar` de nuevo. No bloquea la auditoría. |

## Otras herramientas (las verifica `scripts/preflight.mjs`)
- Node.js 18 o superior (para los scripts de esta skill).
- Chrome o Edge (para generar el PDF del informe sin interfaz).
- Un navegador con la sesión del tutor: el integrado de Claude (`mcp__Claude_Browser__*`) o Claude in Chrome.
- Opcional: un JDK (u otro entorno del lenguaje de la materia) para compilar el código de ejemplo y las soluciones.

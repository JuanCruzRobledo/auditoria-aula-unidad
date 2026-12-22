/*
 * inventario_curso.js — Inventario de secciones y módulos de un curso Moodle (solo lectura).
 *
 * Uso: pegar el archivo en `javascript_tool` del navegador (ya con sesión iniciada en el campus), y luego ejecutar:
 *   await inventarioCurso({ curso: 98 })                         // todo el curso
 *   await inventarioCurso({ curso: 98, secciones: [14, 15, 16] }) // solo esas secciones
 * Devuelve un objeto JSON (copiá el resultado; es el inventario que se le muestra al tutor).
 *
 * Qué hace: pide cada `course/view.php?id=<curso>&section=<n>` con fetch (de a una, con pausa), lo parsea con DOMParser y extrae
 * título, visibilidad, restricciones y los módulos. No modifica nada.
 * Limitaciones: depende del tema/formato de Moodle (probado con el formato por pestañas "onetopic" en Moodle 4.x). Si los
 * selectores no encuentran nada, revisá `avisos` y el campo `largoHtml`.
 */
async function inventarioCurso({ curso, secciones, desde = 0, hasta, pausaMs = 1200, timeoutMs = 30000 } = {}) {
  if (!curso) throw new Error('Falta "curso" (id numérico).');
  const base = location.origin;
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  const limpiar = (t) => (t || '').replace(/\s+/g, ' ').trim();

  async function pedir(url) {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), timeoutMs);
    try {
      const r = await fetch(url, { credentials: 'same-origin', signal: ac.signal });
      const html = await r.text();
      return { status: r.status, url: r.url, html };
    } finally { clearTimeout(t); }
  }

  // 1) Determinar el rango de secciones
  let lista = secciones;
  const avisos = [];
  if (!lista) {
    let max = hasta;
    if (max === undefined) {
      const idx = await pedir(`${base}/course/view.php?id=${curso}`);
      const doc0 = new DOMParser().parseFromString(idx.html, 'text/html');
      const nums = [...doc0.querySelectorAll('a[href*="section="]')]
        .map((a) => Number((a.href.match(/[?&]section=(\d+)/) || [])[1]))
        .filter((n) => Number.isFinite(n));
      max = nums.length ? Math.max(...nums) : 0;
      if (!nums.length) avisos.push('No se pudo deducir la última sección; pasá "hasta" o "secciones".');
    }
    lista = Array.from({ length: max - desde + 1 }, (_, i) => desde + i);
  }

  const salida = { curso, origen: base, fecha: new Date().toISOString(), secciones: [], avisos };

  for (const n of lista) {
    let r;
    try { r = await pedir(`${base}/course/view.php?id=${curso}&section=${n}`); }
    catch (e) { salida.secciones.push({ seccion: n, error: e.name === 'AbortError' ? 'tiempo agotado' : String(e) }); continue; }
    if (/login\/index\.php/.test(r.url) || /name="username"/.test(r.html.slice(0, 20000)))
      throw new Error('Sesión no iniciada: pedile al tutor que inicie sesión y reintentá.');

    const doc = new DOMParser().parseFromString(r.html, 'text/html');
    const raiz = doc.querySelector('#region-main') || doc.body;

    // Título de la sección
    const titulo = limpiar(
      (raiz.querySelector('.sectionname, h2.sectionname, h3.sectionname, .section-title, li.section.main:not(.hidden) .sectionname') || {}).textContent
    );

    // Pestañas (formato onetopic) para saber unidad/hijas
    const pestanas = [...doc.querySelectorAll('.tabs-onetopic a, ul.nav-tabs a, .onetopic-tab a')].map((a) => ({
      texto: limpiar(a.textContent), href: a.href, activa: a.classList.contains('active') || !!a.closest('.active'),
    }));

    // Restricción de la sección
    const secEl = raiz.querySelector('li.section, .course-section, section.section') || raiz;
    const restriccionSeccion = limpiar((secEl.querySelector('.section_availability .availabilityinfo, .availabilityinfo') || {}).textContent);
    const secOculta = !!secEl.querySelector('.badge-warning, .dimmed_text') && /Ocultado a los estudiantes|Hidden from students/i.test(secEl.textContent.slice(0, 600));

    // Módulos
    const modulos = [...raiz.querySelectorAll('li.activity, .activity-item, li[id^="module-"]')].map((li) => {
      const id = (li.id || '').replace(/^module-/, '');
      const clase = [...li.classList].find((c) => c.startsWith('modtype_')) || '';
      const tipo = clase.replace('modtype_', '') || (li.getAttribute('data-activityname') || '');
      const enlace = li.querySelector('a.aalink, .activityname a, a[href*="/mod/"]');
      const nombre = limpiar(((li.querySelector('.instancename') || enlace || {}).textContent || '').replace(/\s*(Archivo|Carpeta|URL|Tarea|Foro|Cuestionario|Encuesta|Etiqueta|Página|File|Folder|Assignment|Forum|Quiz|Feedback)\s*$/i, ''));
      const texto = limpiar(li.textContent);
      const cuerpo = li.querySelector('.contentafterlink, .activity-description, .description, .no-overflow, .mod_label') || li;
      return {
        cmid: id, tipo, nombre, url: enlace ? enlace.href : null,
        oculto: /Ocultado a los estudiantes|Hidden from students/i.test(texto),
        restriccion: limpiar((li.querySelector('.availabilityinfo') || {}).textContent),
        finalizacion: limpiar((li.querySelector('[data-region="completion-info"], .completion-info, .automatic-completion-conditions') || {}).textContent),
        enlaces: [...cuerpo.querySelectorAll('a[href]')].map((a) => ({ texto: limpiar(a.textContent).slice(0, 80), href: a.href })).filter((x) => x.href && !x.href.startsWith('javascript:')),
        iframes: [...cuerpo.querySelectorAll('iframe[src]')].map((f) => f.src),
        imagenes: [...cuerpo.querySelectorAll('img[src]')].map((i) => ({ src: i.src, alt: i.alt || '' })).slice(0, 30),
        tieneScript: !!cuerpo.querySelector('script'),
        largoTexto: texto.length,
      };
    });

    salida.secciones.push({
      seccion: n, url: r.url, status: r.status, titulo, oculta: secOculta,
      restriccion: restriccionSeccion, pestanas, modulos, largoHtml: r.html.length,
    });
    await dormir(pausaMs);
  }

  // Resumen útil
  salida.resumen = salida.secciones.filter((s) => !s.error).map((s) => ({
    seccion: s.seccion, titulo: s.titulo, oculta: s.oculta, modulos: s.modulos.length,
    tipos: [...new Set(s.modulos.map((m) => m.tipo))].join(','),
    restriccion: s.restriccion || (s.modulos.find((m) => m.restriccion) || {}).restriccion || '',
    ocultos: s.modulos.filter((m) => m.oculto).length,
  }));
  return salida;
}

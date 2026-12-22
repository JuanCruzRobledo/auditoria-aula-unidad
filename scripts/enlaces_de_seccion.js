/*
 * enlaces_de_seccion.js — Extrae TODOS los enlaces, videos e iframes de una o varias secciones (solo lectura).
 *
 * Uso (en `javascript_tool`, con sesión iniciada):
 *   await enlacesDeSeccion({ curso: 98, secciones: [15, 17] })
 * Devuelve: { youtube: [{id,url,donde}], externos: [{url,texto,donde}], internos: [...], iframes: [...] }.
 * Para chequear el estado de los externos, guardá las URL en un archivo y usá scripts/chequear_enlaces.mjs;
 * para YouTube consultá el oEmbed (https://www.youtube.com/oembed?url=...&format=json) de a uno y con pausa:
 * da título y canal; la duración sale de la página del video (ytInitialPlayerResponse.videoDetails.lengthSeconds).
 */
async function enlacesDeSeccion({ curso, secciones, pausaMs = 1200, timeoutMs = 30000 } = {}) {
  if (!curso || !secciones?.length) throw new Error('Pasá { curso, secciones: [..] }');
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = { youtube: [], externos: [], internos: [], iframes: [] };
  const vistos = new Set();
  const ytId = (u) => (u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/) || [])[1];

  for (const n of secciones) {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), timeoutMs);
    let html;
    try { html = await (await fetch(`${location.origin}/course/view.php?id=${curso}&section=${n}`, { credentials: 'same-origin', signal: ac.signal })).text(); }
    catch (e) { out.externos.push({ url: '(error)', texto: String(e), donde: `sección ${n}` }); continue; }
    finally { clearTimeout(t); }
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const raiz = doc.querySelector('#region-main') || doc.body;
    const donde = `sección ${n}`;

    for (const a of raiz.querySelectorAll('a[href]')) {
      const href = a.href;
      if (!href || href.startsWith('javascript:') || href.startsWith('#') || vistos.has(href + '|' + n)) continue;
      vistos.add(href + '|' + n);
      const texto = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      const id = ytId(href);
      if (id) out.youtube.push({ id, url: href, texto, donde });
      else if (new URL(href).origin === location.origin) out.internos.push({ url: href, texto, donde });
      else out.externos.push({ url: href, texto, donde });
    }
    for (const f of raiz.querySelectorAll('iframe[src]')) {
      const id = ytId(f.src);
      out.iframes.push({ url: f.src, donde });
      if (id && !out.youtube.some((y) => y.id === id && y.donde === donde)) out.youtube.push({ id, url: f.src, texto: '(iframe)', donde });
    }
    await dormir(pausaMs);
  }
  out.resumen = { youtube: out.youtube.length, externos: out.externos.length, internos: out.internos.length, iframes: out.iframes.length };
  return out;
}

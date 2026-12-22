#!/usr/bin/env node
// Chequea el estado HTTP de una lista de URL externas (HEAD, con GET de respaldo).
// Uso: node scripts/chequear_enlaces.mjs <archivo_con_urls.txt|urls.json> [--pausa 800] [--timeout 20000]
// El archivo puede ser un .txt (una URL por línea) o un .json (array de strings u objetos con "url").
// No sigue sesiones ni envía credenciales. Recursos de Google, YouTube y similares NO se juzgan por esto:
// se marcan "requiere navegador".
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const archivo = args.find((a) => !a.startsWith('--'));
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? Number(args[i + 1]) : d; };
const pausa = opt('pausa', 800);
const limite = opt('timeout', 20000);
if (!archivo) { console.error('Uso: node scripts/chequear_enlaces.mjs <urls.txt|urls.json> [--pausa ms] [--timeout ms]'); process.exit(2); }

const crudo = readFileSync(archivo, 'utf8');
let urls;
if (archivo.toLowerCase().endsWith('.json')) {
  urls = JSON.parse(crudo).map((x) => (typeof x === 'string' ? x : x.url)).filter(Boolean);
} else {
  urls = crudo.split(/\r?\n/).map((l) => l.trim()).filter((l) => /^https?:\/\//i.test(l));
}
urls = [...new Set(urls)];

const REQUIERE_NAVEGADOR = /(^|\.)((notebooklm|docs|drive|colab|accounts)\.google\.com|youtube\.com|youtu\.be|genially\.com|view\.genially\.com|canva\.com|figma\.com|kahoot\.it|linkedin\.com)$/i;
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

async function pedir(url, metodo) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), limite);
  try {
    return await fetch(url, { method: metodo, redirect: 'follow', signal: ac.signal, headers: { 'user-agent': 'auditoria-aula-unidad/1.0 (chequeo de enlaces)' } });
  } finally { clearTimeout(t); }
}

const filas = [];
for (const url of urls) {
  let host = '';
  try { host = new URL(url).hostname; } catch { filas.push({ url, estado: 'URL inválida' }); continue; }
  if (/\s/.test(url)) { filas.push({ url, estado: 'URL con espacio (enlace roto probable)' }); continue; }
  if (REQUIERE_NAVEGADOR.test(host)) { filas.push({ url, estado: 'requiere navegador (no se juzga por HTTP)' }); continue; }
  const t0 = Date.now();
  try {
    let r = await pedir(url, 'HEAD');
    if (r.status === 405 || r.status === 403 || r.status === 400) r = await pedir(url, 'GET');
    filas.push({ url, estado: r.status >= 400 ? `ROTO ${r.status}` : `OK ${r.status}`, final: r.url !== url ? r.url : undefined, ms: Date.now() - t0 });
  } catch (e) {
    filas.push({ url, estado: `SIN RESPUESTA (${e.name === 'AbortError' ? 'tiempo agotado' : e.cause?.code || e.message})`, ms: Date.now() - t0 });
  }
  await dormir(pausa);
}

for (const f of filas) console.log(`${f.estado.padEnd(44)} ${f.url}${f.final ? `\n${' '.repeat(45)}→ ${f.final}` : ''}`);
const rotos = filas.filter((f) => /^(ROTO|SIN RESPUESTA|URL)/.test(f.estado)).length;
console.log(`\n${filas.length} enlace(s): ${rotos} con problema, ${filas.filter((f) => f.estado.startsWith('requiere')).length} requieren navegador.`);
process.exit(rotos ? 1 : 0);

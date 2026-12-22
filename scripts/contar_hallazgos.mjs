#!/usr/bin/env node
// Cuenta hallazgos por informe y severidad.
// Formato pedido a los subagentes:   ### ID | Severidad | Título
// Es tolerante: en la práctica los subagentes varían (negrita en vez de ###, guiones largos, severidad entre paréntesis).
// Una línea cuenta como definición de hallazgo si EMPIEZA (tras '#', '-', '*' y espacios) con un ID tipo P15-01 o BASE-03 y,
// en el resto de la línea, aparece una severidad (Alta, Media, Baja, Mejora; "Crítica" se cuenta como Alta).
// Uso: node scripts/contar_hallazgos.mjs <carpeta_con_informes_md> [--json]
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const carpeta = process.argv[2];
const comoJson = process.argv.includes('--json');
if (!carpeta) { console.error('Uso: node scripts/contar_hallazgos.mjs <carpeta> [--json]'); process.exit(2); }

const SEV = ['Alta', 'Media', 'Baja', 'Mejora'];
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const reInicio = /^[\s#>*_-]*\**\s*([A-Za-z]{1,6}\d*-\d{1,3})\b(.*)$/;
const reSev = /\b(critica|alta|media|baja|mejora)\b/;

const resultado = [];
const avisos = [];
const idsVistos = new Map();

for (const archivo of readdirSync(carpeta).filter((f) => f.toLowerCase().endsWith('.md')).sort()) {
  const lineas = readFileSync(join(carpeta, archivo), 'utf8').split(/\r?\n/);
  const cont = { Alta: 0, Media: 0, Baja: 0, Mejora: 0, SinSeveridad: 0 };
  let total = 0;
  for (const [i, l] of lineas.entries()) {
    const m = reInicio.exec(l);
    if (!m) continue;
    const id = m[1];
    const resto = norm(m[2].slice(0, 180));
    const s = reSev.exec(resto);
    if (!s) continue; // línea que menciona un ID pero no define un hallazgo (referencia, derivación…)
    if (idsVistos.has(id)) { avisos.push(`ID repetido ${id}: ${idsVistos.get(id)} y ${archivo}:${i + 1}`); continue; }
    idsVistos.set(id, `${archivo}:${i + 1}`);
    const sev = s[1] === 'critica' ? 'Alta' : s[1][0].toUpperCase() + s[1].slice(1);
    total++;
    cont[sev]++;
  }
  if (total === 0) avisos.push(`${archivo}: no se detectó ningún hallazgo (¿formato distinto?)`);
  resultado.push({ archivo, total, ...cont });
}

const suma = resultado.reduce((a, r) => {
  for (const k of ['total', ...SEV]) a[k] = (a[k] || 0) + r[k];
  return a;
}, {});

if (comoJson) { console.log(JSON.stringify({ informes: resultado, total: suma, avisos }, null, 2)); process.exit(0); }

const pad = (s, n) => String(s).padEnd(n);
console.log(`${pad('Informe', 42)}${pad('Alta', 6)}${pad('Media', 7)}${pad('Baja', 6)}${pad('Mejora', 8)}Total`);
for (const r of resultado) console.log(`${pad(r.archivo, 42)}${pad(r.Alta, 6)}${pad(r.Media, 7)}${pad(r.Baja, 6)}${pad(r.Mejora, 8)}${r.total}`);
console.log(`${pad('TOTAL', 42)}${pad(suma.Alta || 0, 6)}${pad(suma.Media || 0, 7)}${pad(suma.Baja || 0, 6)}${pad(suma.Mejora || 0, 8)}${suma.total || 0}`);
if (avisos.length) { console.log('\nAvisos:'); avisos.forEach((a) => console.log('  - ' + a)); }

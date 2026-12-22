#!/usr/bin/env node
// Convierte un HTML en PDF con Chrome o Edge sin interfaz.
// Uso: node scripts/generar_pdf.mjs <entrada.html> <salida.pdf>
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { platform } from 'node:os';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida) {
  console.error('Uso: node scripts/generar_pdf.mjs <entrada.html> <salida.pdf>');
  process.exit(2);
}
if (!existsSync(entrada)) { console.error(`No existe: ${entrada}`); process.exit(2); }

const candidatos = {
  win32: [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ],
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ],
  linux: ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'],
}[platform()] || [];
const navegador = process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)
  ? process.env.CHROME_PATH : candidatos.find((p) => existsSync(p));
if (!navegador) { console.error('No se encontró Chrome ni Edge. Definí CHROME_PATH.'); process.exit(1); }

const url = pathToFileURL(resolve(entrada)).href;
const pdf = resolve(salida);
const r = spawnSync(navegador, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
  `--print-to-pdf=${pdf}`, url,
], { encoding: 'utf8', timeout: 120000 });

if (!existsSync(pdf)) {
  console.error('No se generó el PDF.\n', r.stderr || r.stdout || '');
  process.exit(1);
}
console.log(`PDF generado: ${pdf} (${(statSync(pdf).size / 1024).toFixed(0)} KB)`);

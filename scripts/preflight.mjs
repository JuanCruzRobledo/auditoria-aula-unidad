#!/usr/bin/env node
// Verifica lo necesario para correr la skill auditoria-aula-unidad.
// Uso: node scripts/preflight.mjs
import { existsSync } from 'node:fs';
import { homedir, platform } from 'node:os';
import { join } from 'node:path';

const home = homedir();
const ok = (m) => console.log(`  [OK]    ${m}`);
const warn = (m) => console.log(`  [AVISO] ${m}`);
const fail = (m) => console.log(`  [FALTA] ${m}`);
let obligatorios = 0;

console.log('Preflight de auditoria-aula-unidad\n');

// Node
const major = Number(process.versions.node.split('.')[0]);
if (major >= 18) ok(`Node ${process.versions.node}`);
else { fail(`Node ${process.versions.node}: se necesita 18 o superior`); obligatorios++; }

// Navegador para el PDF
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
if (navegador) ok(`Chrome o Edge para generar el PDF: ${navegador}`);
else { fail('No se encontró Chrome ni Edge (definí CHROME_PATH con la ruta del ejecutable)'); obligatorios++; }

// Skills dependientes
const skills = [
  {
    nombre: 'tup-campus-navigator',
    rutas: [join(home, '.claude', 'skills', 'tup-campus-navigator'), join(process.cwd(), '.claude', 'skills', 'tup-campus-navigator')],
    comando: 'git clone https://github.com/Group-Active-IA/Skill-Moodle.git ~/.claude/skills/tup-campus-navigator && bash ~/.claude/skills/tup-campus-navigator/install.sh',
  },
  {
    nombre: 'revision-apuntes-unidad',
    rutas: [join(home, '.claude', 'skills', 'revision-apuntes-unidad'), join(process.cwd(), '.claude', 'skills', 'revision-apuntes-unidad')],
    comando: 'git clone https://github.com/JuanCruzRobledo/revision-apuntes-unidad.git ~/.claude/skills/revision-apuntes-unidad',
  },
];
for (const s of skills) {
  const donde = s.rutas.find((r) => existsSync(r));
  if (donde) ok(`Skill ${s.nombre}: ${donde}`);
  else { warn(`Skill ${s.nombre} no encontrada. Instalación:\n            ${s.comando}`); }
}

// JDK opcional
console.log('\nOpcional:');
const jdkVar = process.env.JAVA_HOME;
if (jdkVar && existsSync(join(jdkVar, 'bin'))) ok(`JAVA_HOME: ${jdkVar} (permite compilar el código de ejemplo si la materia es de Java)`);
else warn('Sin JDK detectado: el código de ejemplo se revisará a mano y se declarará "no compilado" (solo aplica si la materia usa Java)');

console.log('\nNavegador con la sesión del tutor: verificalo en la conversación (en Claude Desktop, el navegador integrado de Claude; Claude in Chrome solo si el tutor lo pide).');
if (obligatorios) { console.log(`\nResultado: faltan ${obligatorios} requisito(s) obligatorio(s).`); process.exit(1); }
console.log('\nResultado: listo (revisá los avisos de las skills dependientes).');

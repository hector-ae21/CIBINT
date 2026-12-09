// Estadísticas de apartados en una muestra codificada de informes de inteligencia.
// Sin dependencias. Uso desde esta carpeta:
//   node estadisticas.mjs                    tabla general, de más a menos frecuente
//   node estadisticas.mjs --por-tipo         compara organismos públicos y proveedores
//   node estadisticas.mjs --atribucion       detalle de atribución y perfil del actor
//   node estadisticas.mjs --verificar        solo comprueba la coherencia del CSV
//   node estadisticas.mjs --csv otro.csv     usa otro archivo con el mismo formato

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SECTIONS = {
  S01: 'Resumen ejecutivo o hallazgos clave',
  S02: 'Contexto o antecedentes',
  S03: 'Cronología',
  S04: 'Victimología (sectores, países, víctimas)',
  S05: 'Descripción técnica de la cadena o del malware',
  S06: 'Técnicas de ATT&CK con identificador',
  S07: 'Indicadores de compromiso',
  S08: 'Reglas o consultas de detección',
  S09: 'Recomendaciones o mitigaciones',
  S10: 'Atribución a un actor o clúster',
  S11: 'Atribución a un Estado o país',
  S12: 'Evidencias que sostienen la atribución',
  S13: 'Perfil del actor',
  S14: 'Confianza o lenguaje estimativo explícito',
  S15: 'Fuentes o método del análisis',
  S16: 'Limitaciones o lagunas declaradas',
  S17: 'Etiqueta de difusión (TLP u otra)',
};
const CODES = Object.keys(SECTIONS);

const args = process.argv.slice(2);
const known = new Set(['--por-tipo', '--atribucion', '--verificar', '--csv']);
for (let i = 0; i < args.length; i++) {
  if (!known.has(args[i])) fail(`Opción desconocida: ${args[i]}`);
  if (args[i] === '--csv') i++;
}
const csvIndex = args.indexOf('--csv');
const here = dirname(fileURLToPath(import.meta.url));
const file = csvIndex >= 0 ? args[csvIndex + 1] : join(here, 'informes.csv');
if (!file) fail('Falta la ruta después de --csv');

function fail(message) {
  console.error(message);
  console.error('Uso: node estadisticas.mjs [--por-tipo] [--atribucion] [--verificar] [--csv archivo.csv]');
  process.exit(1);
}

// Lector de CSV con comillas dobles (RFC 4180).
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((v) => v !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows;
}

let rows;
try {
  rows = parseCsv(readFileSync(file, 'utf8').replace(/^﻿/, ''));
} catch (error) {
  fail(`No se puede leer ${file}: ${error.message}`);
}
const header = rows.shift();
const required = ['id', 'productor', 'tipo_productor', 'titulo', 'url', 'fecha_publicacion', ...CODES, 'nota_atribucion'];
const missing = required.filter((h) => !header.includes(h));
if (missing.length) fail(`Faltan columnas: ${missing.join(', ')}`);

const records = rows.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])));

// Comprobaciones de coherencia: se detienen ante cualquier error.
const errors = [];
const ids = new Set();
for (const r of records) {
  if (ids.has(r.id)) errors.push(`${r.id}: identificador repetido`);
  ids.add(r.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.fecha_publicacion)) errors.push(`${r.id}: fecha no válida (${r.fecha_publicacion})`);
  if (!/^https?:\/\//.test(r.url)) errors.push(`${r.id}: URL no válida`);
  for (const code of CODES) if (r[code] !== '0' && r[code] !== '1') errors.push(`${r.id}: ${code} debe ser 0 o 1`);
  if (r.S12 === '1' && r.S10 !== '1') errors.push(`${r.id}: S12 = 1 exige S10 = 1`);
}
if (errors.length) {
  console.error(`El archivo tiene ${errors.length} errores:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const n = records.length;
const producers = new Set(records.map((r) => r.productor));
const dates = records.map((r) => r.fecha_publicacion).sort();
console.log(`Muestra: ${n} informes de ${producers.size} productores, publicados entre ${dates[0]} y ${dates.at(-1)}.`);
if (args.includes('--verificar')) {
  console.log('Comprobación correcta: identificadores únicos, fechas, URL y códigos válidos.');
  process.exit(0);
}

// Intervalo de Wilson al 95 %: indica cuánto podría variar el porcentaje con otra muestra del mismo tamaño.
function wilson(k, total) {
  if (total === 0) return [0, 0];
  const z = 1.96;
  const p = k / total;
  const d = 1 + (z * z) / total;
  const centre = (p + (z * z) / (2 * total)) / d;
  const half = (z * Math.sqrt((p * (1 - p)) / total + (z * z) / (4 * total * total))) / d;
  return [Math.max(0, centre - half), Math.min(1, centre + half)];
}
const pct = (x) => `${Math.round(x * 100)} %`;
const bar = (x) => '█'.repeat(Math.round(x * 20)).padEnd(20, '·');

function count(subset, code) {
  return subset.filter((r) => r[code] === '1').length;
}

if (!args.includes('--por-tipo') && !args.includes('--atribucion')) {
  console.log('\n| Apartado | Informes | % | Intervalo 95 % | |');
  console.log('|---|---:|---:|---|---|');
  const ranking = CODES.map((code) => ({ code, k: count(records, code) })).sort((a, b) => b.k - a.k || a.code.localeCompare(b.code));
  for (const { code, k } of ranking) {
    const [lo, hi] = wilson(k, n);
    console.log(`| ${code} · ${SECTIONS[code]} | ${k} de ${n} | ${pct(k / n)} | ${pct(lo)} – ${pct(hi)} | \`${bar(k / n)}\` |`);
  }
}

if (args.includes('--por-tipo')) {
  const publicos = records.filter((r) => r.tipo_productor !== 'proveedor');
  const proveedores = records.filter((r) => r.tipo_productor === 'proveedor');
  console.log(`\n| Apartado | Organismos públicos (${publicos.length}) | Proveedores (${proveedores.length}) | Diferencia |`);
  console.log('|---|---:|---:|---:|');
  for (const code of CODES) {
    const a = publicos.length ? count(publicos, code) / publicos.length : 0;
    const b = proveedores.length ? count(proveedores, code) / proveedores.length : 0;
    const diff = Math.round((a - b) * 100);
    console.log(`| ${code} · ${SECTIONS[code]} | ${pct(a)} | ${pct(b)} | ${diff > 0 ? '+' : ''}${diff} |`);
  }
  console.log('\nCon grupos tan pequeños, una diferencia de un informe mueve mucho el porcentaje: léela como pista, no como conclusión.');
}

if (args.includes('--atribucion')) {
  const attributed = records.filter((r) => r.S10 === '1');
  const a = attributed.length;
  const line = (label, k, total) => {
    const [lo, hi] = wilson(k, total);
    console.log(`| ${label} | ${k} de ${total} | ${pct(total ? k / total : 0)} | ${pct(lo)} – ${pct(hi)} |`);
  };
  console.log('\n| Relación | Informes | % | Intervalo 95 % |');
  console.log('|---|---:|---:|---|');
  line('Atribuyen a un actor o clúster (S10), sobre el total', a, n);
  line('Explican las evidencias de la atribución (S12), sobre los que atribuyen', count(attributed, 'S12'), a);
  line('Incluyen perfil del actor (S13), sobre los que atribuyen', count(attributed, 'S13'), a);
  line('Relacionan con un Estado (S11), sobre los que atribuyen', count(attributed, 'S11'), a);
  line('Expresan confianza (S14), sobre los que atribuyen', count(attributed, 'S14'), a);
  line('Expresan confianza (S14), sobre los que no atribuyen', count(records.filter((r) => r.S10 === '0'), 'S14'), n - a);
  const noEvidence = attributed.filter((r) => r.S12 === '0');
  console.log(`\nAtribuyen sin explicar en qué se basan (${noEvidence.length}): ${noEvidence.map((r) => r.id).join(', ') || 'ninguno'}`);
  const stateNoEvidence = attributed.filter((r) => r.S11 === '1' && r.S12 === '0');
  console.log(`Relacionan con un Estado sin explicar la base (${stateNoEvidence.length}): ${stateNoEvidence.map((r) => r.id).join(', ') || 'ninguno'}`);
}

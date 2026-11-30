// Material de prácticas ficticio. Solo lee y escribe archivos locales; no consulta servicios externos.
// node correlacionar.mjs                          Normaliza, deduplica y correlaciona con los valores por defecto.
// node correlacionar.mjs --ventana-horas 48       Cambia la ventana temporal de correlación.
// node correlacionar.mjs --caducidad-dias 30      Cambia la antigüedad a partir de la cual un indicador se marca como antiguo.
// node correlacionar.mjs --regla-sufijo simple    Reproduce una regla de contexto defectuosa para estudiarla.
// node correlacionar.mjs --verificar              Comprueba formatos, intervalos de documentación y huellas del paquete.
// node correlacionar.mjs --generar-huellas        Mantenimiento: regenera SHA256SUMS.txt y MD5SUMS.txt tras revisar cambios.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative, sep } from 'node:path';
import assert from 'node:assert/strict';

const VERSION = '1.0.0';
const root = fileURLToPath(new URL('.', import.meta.url));

// ---------- Parámetros ----------
const params = { ventanaHoras: 24, caducidadDias: 90, corte: '2026-11-27T12:00:00Z', reglaSufijo: 'etiquetas' };
let mode = 'correlacionar';
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  const next = () => { assert.ok(i + 1 < args.length, `Falta el valor de ${a}`); return args[++i]; };
  if (a === '--verificar' || a === '--generar-huellas') mode = a.slice(2);
  else if (a === '--ventana-horas') params.ventanaHoras = Number(next());
  else if (a === '--caducidad-dias') params.caducidadDias = Number(next());
  else if (a === '--corte') params.corte = next();
  else if (a === '--regla-sufijo') params.reglaSufijo = next();
  else throw new Error(`Opción desconocida: ${a}`);
}
assert.ok(Number.isInteger(params.ventanaHoras) && params.ventanaHoras >= 0 && params.ventanaHoras <= 720, 'La ventana debe ser un entero entre 0 y 720 horas');
assert.ok(Number.isInteger(params.caducidadDias) && params.caducidadDias > 0, 'La caducidad debe ser un entero positivo');
assert.ok(Number.isFinite(Date.parse(params.corte)), 'Fecha de corte incorrecta');
assert.ok(['etiquetas', 'simple'].includes(params.reglaSufijo), 'La regla de sufijo debe ser etiquetas o simple');

// ---------- Lectura ----------
function readText(name) { return readFileSync(join(root, 'datos', name), 'utf8'); }
function csv(name) {
  const lines = readText(name).replace(/\r\n/g, '\n').trimEnd().split('\n');
  const keys = lines.shift().split(',');
  assert.equal(new Set(keys).size, keys.length, `Encabezados repetidos: ${name}`);
  return lines.map((line, n) => {
    const cells = line.split(','); // Los datos del caso no contienen comas dentro de las celdas.
    assert.equal(cells.length, keys.length, `Columnas incorrectas en ${name}, línea ${n + 2}`);
    return Object.fromEntries(keys.map((k, j) => [k, cells[j]]));
  });
}

// ---------- Normalización y neutralización ----------
const TYPES = ['dominio', 'ip', 'url', 'sha256'];
function refang(v) {
  return v.trim()
    .replace(/\[\.\]|\(\.\)|\{\.\}|\[dot\]/gi, '.')
    .replace(/\[:\]/g, ':')
    .replace(/^hxxp(s?):\/\//i, 'http$1://');
}
function validIp(v) {
  const parts = v.split('.');
  return parts.length === 4 && parts.every(p => /^\d{1,3}$/.test(p) && Number(p) <= 255);
}
function normalize(tipo, raw) {
  const v = refang(raw);
  if (tipo === 'dominio') {
    const d = v.toLowerCase().replace(/\.$/, '');
    if (!/^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(d)) return { error: 'dominio con formato incorrecto' };
    return { valor: d };
  }
  if (tipo === 'ip') return validIp(v) ? { valor: v } : { error: 'dirección IPv4 con formato incorrecto' };
  if (tipo === 'sha256') return /^[a-f0-9]{64}$/i.test(v) ? { valor: v.toLowerCase() } : { error: 'huella SHA-256 con formato incorrecto' };
  if (tipo === 'url') {
    const m = /^(https?):\/\/([^/:?#]+)(:\d+)?([^#]*)$/i.exec(v);
    if (!m) return { error: 'URL con formato incorrecto' };
    const host = m[2].toLowerCase();
    if (!validIp(host) && !normalize('dominio', host).valor) return { error: 'URL con host incorrecto' };
    return { valor: `${m[1].toLowerCase()}://${host}${m[3] ?? ''}${m[4] || '/'}`, host };
  }
  return { error: `tipo no admitido: ${tipo}` };
}
function hostOf(tipo, valor) { return tipo === 'url' ? normalize('url', valor).host : null; }
function defang(tipo, valor) {
  if (tipo === 'sha256') return valor;
  if (tipo === 'url') {
    const m = /^(https?):\/\/([^/]+)(.*)$/.exec(valor);
    return `${m[1].replace('http', 'hxxp')}://${m[2].replaceAll('.', '[.]')}${m[3]}`;
  }
  return valor.replaceAll('.', '[.]');
}
const DOC_RANGES = ['192.0.2.', '198.51.100.', '203.0.113.']; // RFC 5737
function inDocRange(ip) { return DOC_RANGES.some(p => ip.startsWith(p)); }
function documentationOnly(tipo, valor) {
  if (tipo === 'ip') return inDocRange(valor);
  if (tipo === 'dominio') return valor === 'example' || valor.endsWith('.example');
  if (tipo === 'url') { const h = hostOf('url', valor); return validIp(h) ? inDocRange(h) : h.endsWith('.example'); }
  return true;
}

// ---------- Carga de las fuentes ----------
function load() {
  const fuentes = csv('fuentes.csv');
  const feed = csv('feed-comunitario.csv');
  const informe = JSON.parse(readText('informe-sectorial.json'));
  const alertas = csv('alertas-internas.csv');
  const contexto = csv('contexto-infraestructura.csv');
  return { fuentes, feed, informe, alertas, contexto };
}

function correlate(data) {
  const corte = Date.parse(params.corte);
  const descartados = [];
  const registros = [];
  for (const r of data.feed) registros.push({ id: r.registro_id, fuente: 'TEL-F01', tipo: r.tipo.trim(), bruto: r.valor, desde: r.primera_vez_utc, hasta: r.ultima_vez_utc, origen: r.origen });
  for (const r of data.informe.indicadores) registros.push({ id: r.id, fuente: data.informe.fuente_id, tipo: r.tipo, bruto: r.valor, desde: r.observado_desde_utc, hasta: r.observado_hasta_utc, origen: 'propio' });

  // 1. Normalización: los registros que no superan la validación se apartan con su motivo.
  const validos = [];
  for (const r of registros) {
    const n = normalize(r.tipo, r.bruto);
    if (n.error) { descartados.push({ registro: r.id, fuente: r.fuente, motivo: n.error }); continue; }
    validos.push({ ...r, valor: n.valor });
  }

  // 2. Deduplicación dentro de cada fuente. Clave: tipo + valor normalizado + fuente.
  const vistos = new Map();
  const duplicados = [];
  const unicos = [];
  for (const r of validos) {
    const clave = `${r.tipo}|${r.valor}|${r.fuente}`;
    if (vistos.has(clave)) { duplicados.push({ registro: r.id, repite: vistos.get(clave) }); vistos.get(`${clave}#obj`).ids.push(r.id); continue; }
    const obj = { ...r, ids: [r.id] };
    vistos.set(clave, r.id); vistos.set(`${clave}#obj`, obj); unicos.push(obj);
  }

  // 3. Agrupación entre fuentes. Clave: tipo + valor normalizado.
  const grupos = new Map();
  for (const r of unicos) {
    const clave = `${r.tipo}|${r.valor}`;
    if (!grupos.has(clave)) grupos.set(clave, { tipo: r.tipo, valor: r.valor, miembros: [] });
    grupos.get(clave).miembros.push(r);
  }

  // 4. Alertas internas normalizadas.
  const alertas = data.alertas.map(a => {
    const n = normalize(a.tipo_indicador, a.valor);
    assert.ok(!n.error, `Alerta ${a.alerta_id}: ${n.error}`);
    return { ...a, valor: n.valor, host: n.host ?? null, instante: Date.parse(a.fecha_hora_utc) };
  });

  // 5. Contexto: coincidencia exacta o, para dominios, regla de sufijo.
  function contextMarks(tipo, valor) {
    const marks = [];
    const host = tipo === 'url' ? hostOf('url', valor) : valor;
    for (const c of data.contexto) {
      let match = c.valor === host;
      if (!match && c.tipo === 'dominio' && (tipo === 'dominio' || tipo === 'url')) {
        match = params.reglaSufijo === 'simple' ? host.endsWith(c.valor) : host.endsWith(`.${c.valor}`);
      }
      if (match) marks.push(c.categoria);
    }
    return marks;
  }

  const ms = h => h * 3600 * 1000;
  const filas = [...grupos.values()]
    .sort((a, b) => a.tipo.localeCompare(b.tipo) || a.valor.localeCompare(b.valor))
    .map((g, i) => {
      const fuentes = [...new Set(g.miembros.map(m => m.fuente))].sort();
      // Una fuente que declara copiar a otra fuente del mismo grupo no cuenta como independiente.
      const independientes = fuentes.filter(f => !g.miembros.some(m => m.fuente === f && fuentes.includes(m.origen)));
      const desde = Math.min(...g.miembros.map(m => Date.parse(m.desde)));
      const hasta = Math.max(...g.miembros.map(m => Date.parse(m.hasta)));
      const enVentana = [], fueraVentana = [];
      for (const a of alertas) {
        const porValor = a.tipo_indicador === g.tipo && a.valor === g.valor;
        const porHost = a.tipo_indicador === 'url' && (g.tipo === 'ip' || g.tipo === 'dominio') && a.host === g.valor;
        if (!porValor && !porHost) continue;
        const etiqueta = `${a.alerta_id}${porHost ? '(host)' : ''}`;
        (a.instante >= desde - ms(params.ventanaHoras) && a.instante <= hasta + ms(params.ventanaHoras) ? enVentana : fueraVentana).push(etiqueta);
      }
      const marcas = contextMarks(g.tipo, g.valor);
      if (corte - hasta > params.caducidadDias * 24 * 3600 * 1000) marcas.push('antiguo');
      let estado = 'sin_coincidencia_interna';
      if (marcas.some(m => m !== 'antiguo')) estado = 'revisar_contexto_antes_de_bloquear';
      else if (marcas.includes('antiguo')) estado = 'antiguo_revisar_vigencia';
      else if (enVentana.length) estado = 'prioridad_revision';
      else if (fueraVentana.length) estado = 'coincidencia_fuera_de_ventana';
      return {
        indicador_id: `TEL-I${String(i + 1).padStart(2, '0')}`,
        tipo: g.tipo,
        valor_neutralizado: defang(g.tipo, g.valor),
        fuentes: fuentes.join(';'),
        fuentes_independientes: independientes.length,
        registros: g.miembros.flatMap(m => m.ids).join(';'),
        primera_observacion_utc: new Date(desde).toISOString().replace('.000', ''),
        ultima_observacion_utc: new Date(hasta).toISOString().replace('.000', ''),
        alertas_en_ventana: enVentana.join(';') || '-',
        alertas_fuera_de_ventana: fueraVentana.join(';') || '-',
        marcas: marcas.join(';') || '-',
        estado_automatico: estado,
      };
    });
  const alertasRelacionadas = new Set(filas.flatMap(f => [f.alertas_en_ventana, f.alertas_fuera_de_ventana]).join(';').split(';').map(x => x.replace('(host)', '')).filter(x => x !== '-'));
  const alertasSinIndicador = alertas.map(a => a.alerta_id).filter(id => !alertasRelacionadas.has(id));
  return { filas, descartados, duplicados, alertasSinIndicador, recuentos: {
    registros_de_indicadores_leidos: registros.length,
    registros_descartados: descartados.length,
    duplicados_en_la_misma_fuente: duplicados.length,
    indicadores_unicos: filas.length,
    alertas_leidas: alertas.length,
    alertas_sin_indicador: alertasSinIndicador.length,
  } };
}

// ---------- Huellas del paquete ----------
const manifests = new Map([['sha256', 'SHA256SUMS.txt'], ['md5', 'MD5SUMS.txt']]);
function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolute = join(directory, entry.name);
    const name = relative(root, absolute).split(sep).join('/');
    assert.ok(!entry.isSymbolicLink(), `No se admiten enlaces simbólicos: ${name}`);
    if (entry.isDirectory()) return name === 'salida' ? [] : listFiles(absolute);
    assert.ok(entry.isFile() && !/[\r\n]/.test(name), 'Archivo no admitido');
    return [...manifests.values()].includes(name) ? [] : [name];
  });
}
function manifestText(algorithm, files) {
  return files.map(n => `${createHash(algorithm).update(readFileSync(join(root, n))).digest('hex')}  ${n}`).join('\n') + '\n';
}

// ---------- Modos ----------
if (mode === 'generar-huellas' || mode === 'verificar') {
  const data = load();
  if (mode === 'verificar') {
    const ids = [...data.fuentes.map(f => f.fuente_id), ...data.feed.map(r => r.registro_id), ...data.informe.indicadores.map(r => r.id), ...data.alertas.map(a => a.alerta_id), ...data.contexto.map(c => c.contexto_id)];
    assert.equal(new Set(ids).size, ids.length, 'Identificador repetido');
    const fuenteIds = new Set(data.fuentes.map(f => f.fuente_id));
    assert.ok(fuenteIds.has(data.informe.fuente_id), 'Fuente del informe desconocida');
    for (const r of data.feed) assert.ok(r.origen === 'propio' || fuenteIds.has(r.origen), `Origen desconocido en ${r.registro_id}`);
    for (const r of [...data.feed, ...data.informe.indicadores, ...data.alertas, ...data.contexto]) {
      const tipo = (r.tipo ?? r.tipo_indicador).trim();
      assert.ok(TYPES.includes(tipo), `Tipo no admitido: ${tipo}`);
      const n = normalize(tipo, r.valor);
      if (!n.error) assert.ok(documentationOnly(tipo, n.valor), `Valor fuera de los dominios e intervalos de documentación: ${r.valor}`);
    }
    for (const r of [...data.feed, ...data.alertas]) for (const k of ['primera_vez_utc', 'ultima_vez_utc', 'fecha_hora_utc']) if (r[k]) {
      assert.ok(Number.isFinite(Date.parse(r[k])) && Date.parse(r[k]) <= Date.parse(params.corte), `Fecha incorrecta o posterior al corte: ${r[k]}`);
    }
    console.log('Formatos, identificadores, orígenes y valores de documentación: correctos.');
  }
  const files = listFiles(root).sort();
  for (const [algorithm, manifest] of manifests) {
    const expected = manifestText(algorithm, files);
    if (mode === 'generar-huellas') writeFileSync(join(root, manifest), expected, 'utf8');
    else assert.equal(readFileSync(join(root, manifest), 'utf8').replace(/\r\n/g, '\n'), expected, `${manifest}: revisar cambios antes de regenerar`);
    console.log(`${manifest}: ${files.length} archivos ${mode === 'generar-huellas' ? 'registrados' : 'verificados'}`);
  }
  console.log('Las huellas detectan cambios; no autentican el relato ni sustituyen el análisis del caso.');
  process.exit(0);
}

const data = load();
const result = correlate(data);
const columnas = Object.keys(result.filas[0]);
const salidaCsv = [columnas.join(','), ...result.filas.map(f => columnas.map(c => String(f[c])).join(','))].join('\n') + '\n';
mkdirSync(join(root, 'salida'), { recursive: true });
writeFileSync(join(root, 'salida', 'correlacion.csv'), salidaCsv, 'utf8');
const sha = buf => createHash('sha256').update(buf).digest('hex');
const entradas = ['fuentes.csv', 'feed-comunitario.csv', 'informe-sectorial.json', 'alertas-internas.csv', 'contexto-infraestructura.csv']
  .map(n => ({ archivo: `datos/${n}`, sha256: sha(readFileSync(join(root, 'datos', n))) }));
const registro = {
  herramienta: 'correlacionar.mjs', version: VERSION, node: process.version,
  ejecucion_utc: new Date().toISOString(),
  parametros: { ventana_horas: params.ventanaHoras, caducidad_dias: params.caducidadDias, corte_utc: params.corte, regla_sufijo: params.reglaSufijo },
  claves: { duplicados: 'tipo + valor_normalizado + fuente', agrupacion: 'tipo + valor_normalizado' },
  entradas, recuentos: result.recuentos, descartados: result.descartados, duplicados: result.duplicados,
  alertas_sin_indicador: result.alertasSinIndicador,
  salida: { archivo: 'salida/correlacion.csv', sha256: sha(salidaCsv) },
  aviso: 'El estado automático ordena la revisión; no confirma compromisos ni autoriza bloqueos sin revisión humana.',
};
writeFileSync(join(root, 'salida', 'registro-ejecucion.json'), JSON.stringify(registro, null, 2) + '\n', 'utf8');

console.log(`Parámetros: ventana ${params.ventanaHoras} h; caducidad ${params.caducidadDias} días; corte ${params.corte}; regla de sufijo ${params.reglaSufijo}`);
console.log(Object.entries(result.recuentos).map(([k, v]) => `${k}: ${v}`).join('\n'));
for (const d of result.descartados) console.log(`Descartado ${d.registro} (${d.fuente}): ${d.motivo}`);
console.table(result.filas.map(f => ({ id: f.indicador_id, valor: f.valor_neutralizado, fuentes: f.fuentes, indep: f.fuentes_independientes, en_ventana: f.alertas_en_ventana, fuera: f.alertas_fuera_de_ventana, marcas: f.marcas, estado: f.estado_automatico })));
console.log(`Alertas sin indicador: ${result.alertasSinIndicador.join(';') || '-'}`);
console.log(`Salida: salida/correlacion.csv (SHA-256 ${registro.salida.sha256})`);
console.log('Registro: salida/registro-ejecucion.json. Los estados automáticos requieren revisión humana.');

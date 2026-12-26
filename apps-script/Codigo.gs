/**
 * Lima Makers Studio 3D · Receptor del formulario de requerimientos
 *
 * Qué hace: recibe cada envío del formulario de la web, lo guarda como
 * una fila nueva en la hoja "Lima Makers Studio 3D - Requerimientos web"
 * y manda un aviso por correo.
 *
 * Cómo instalarlo (una sola vez):
 * 1. Abre la hoja de Google › Extensiones › Apps Script.
 * 2. Borra lo que haya y pega todo este archivo. Guarda.
 * 3. Implementar › Nueva implementación › Tipo: Aplicación web.
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier usuario
 * 4. Autoriza con tu cuenta de Google y copia la URL que termina en /exec.
 */

// ID de la hoja (está en su enlace, entre /d/ y /edit)
const SHEET_ID = '1AAhfbPryJMz0_zhgbGXXxaSiwmQSgc6rHW4yulOVOOU';

// Correo que recibe el aviso de cada requerimiento
const AVISO_A = 'limakerstudio3d@gmail.com';

// Orden de las columnas después de "Fecha de envío" (debe coincidir con la hoja)
const CAMPOS = [
  'nombre', 'apellidos', 'whatsapp', 'correo', 'empresa',
  'necesidad', 'perfil', 'fecha_requerida', 'presupuesto', 'distrito',
  'enlace', 'medio', 'como_nos_conociste', 'comprobante', 'requerimiento',
  'privacidad', 'novedades', 'origen'
];

const ETIQUETAS = {
  nombre: 'Nombre', apellidos: 'Apellidos', whatsapp: 'WhatsApp',
  correo: 'Correo', empresa: 'Empresa', necesidad: '¿Qué necesita?',
  perfil: 'Perfil', fecha_requerida: 'Fecha requerida',
  presupuesto: 'Presupuesto', distrito: 'Distrito o ciudad',
  enlace: 'Enlace a archivos', medio: 'Medio preferido',
  como_nos_conociste: '¿Cómo nos conoció?', comprobante: 'Comprobante',
  requerimiento: 'Requerimiento', privacidad: 'Acepta privacidad',
  novedades: 'Acepta novedades', origen: 'Página de origen'
};

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Campo trampa contra bots: si viene lleno, se ignora el envío
  if (p.web_trampa) return respuesta_({ ok: true });

  // Validación mínima de obligatorios
  const obligatorios = ['nombre', 'apellidos', 'whatsapp', 'necesidad', 'perfil', 'requerimiento', 'privacidad'];
  const faltan = obligatorios.filter(function (k) { return !String(p[k] || '').trim(); });
  if (faltan.length) return respuesta_({ ok: false, error: 'Faltan campos: ' + faltan.join(', ') });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const hoja = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    const fila = [new Date()].concat(CAMPOS.map(function (k) { return limpiar_(p[k]); }), ['Nuevo']);
    hoja.appendRow(fila);
  } finally {
    lock.releaseLock();
  }

  try {
    enviarAviso_(p);
  } catch (err) {
    // Si el correo falla, la fila igual quedó guardada en la hoja
    console.error(err);
  }
  return respuesta_({ ok: true });
}

// Permite probar en el navegador que la aplicación está activa
function doGet() {
  return ContentService.createTextOutput('Formulario Lima Makers Studio 3D activo');
}

function enviarAviso_(p) {
  const nombre = (p.nombre || '') + ' ' + (p.apellidos || '');
  const filas = CAMPOS.map(function (k) {
    return '<tr><td style="padding:4px 10px;color:#555"><b>' + ETIQUETAS[k] + '</b></td>' +
      '<td style="padding:4px 10px">' + escapar_(p[k] || '—') + '</td></tr>';
  }).join('');
  const wa = String(p.whatsapp || '').replace(/\D/g, '');
  const html =
    '<div style="font-family:Arial,sans-serif">' +
    '<h2 style="color:#1A5B9C;margin:0 0 6px">Nuevo requerimiento web</h2>' +
    '<p style="margin:0 0 12px;color:#E67A20"><b>' + escapar_(p.necesidad || '') + '</b></p>' +
    '<table style="border-collapse:collapse;font-size:14px">' + filas + '</table>' +
    (wa ? '<p><a href="https://wa.me/' + wa + '">Responder por WhatsApp</a></p>' : '') +
    '</div>';
  const opciones = { to: AVISO_A, subject: 'Nuevo requerimiento: ' + nombre.trim() + ' · ' + (p.necesidad || ''), htmlBody: html };
  if (p.correo && /@/.test(p.correo)) opciones.replyTo = p.correo;
  MailApp.sendEmail(opciones);
}

// Evita que un texto que empiece con = + - @ se ejecute como fórmula en la hoja
function limpiar_(v) {
  let s = String(v == null ? '' : v).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function escapar_(v) {
  return String(v).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function respuesta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

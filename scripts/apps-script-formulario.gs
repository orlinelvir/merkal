/**
 * Google Apps Script para el formulario "Quiero un local en Merkal".
 *
 * CÓMO DESPLEGAR (una sola vez, desde la cuenta de Google de Merkal):
 * 1. Crear una hoja de cálculo nueva en Google Sheets, nombrarla "Merkal — Solicitudes de locales".
 * 2. En esa hoja: Extensiones → Apps Script. Pegar este archivo completo (reemplazando el contenido por defecto).
 * 3. Cambiar DESTINATARIO más abajo por el correo real donde deben llegar las solicitudes
 *    (mientras no exista el correo corporativo, usar el del equipo de desarrollo).
 * 4. Implementar → Nueva implementación → tipo "Aplicación web".
 *    - Ejecutar como: Yo (la cuenta de Merkal).
 *    - Quién tiene acceso: Cualquier usuario.
 * 5. Autorizar los permisos que pida Google la primera vez.
 * 6. Copiar la URL que entrega el despliegue (termina en /exec) y pegarla en
 *    src/_data/site.json como "formulario_apps_script_url", o directamente en
 *    la constante FORM_ENDPOINT del script del formulario en aplicar.njk.
 * 7. Cada solicitud nueva crea una fila en la hoja "Solicitudes de locales"
 *    (se crea sola la primera vez que llega un envío) y manda un correo a DESTINATARIO.
 */

const DESTINATARIO = "CAMBIAR-POR-EL-CORREO-REAL@merkal.hn";
const NOMBRE_HOJA = "Solicitudes de locales";

function doPost(e) {
  try {
    const datos = e.parameter;
    const hoja = obtenerOCrearHoja_();

    hoja.appendRow([
      new Date(),
      datos.nombre || "",
      datos.negocio || "",
      datos.categoria || "",
      datos.telefono || "",
      datos.correo || "",
      datos.redes || "",
      datos.mensaje || "",
      datos.consentimiento === "on" || datos.consentimiento === "true" ? "Sí" : "No",
    ]);

    enviarCorreo_(datos);

    return respuestaJson_({ ok: true });
  } catch (error) {
    return respuestaJson_({ ok: false, error: String(error) });
  }
}

function obtenerOCrearHoja_() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA);
    hoja.appendRow([
      "Fecha y hora", "Nombre completo", "Negocio o concepto", "Categoría",
      "Teléfono", "Correo", "Redes", "Mensaje", "Consentimiento",
    ]);
  }
  return hoja;
}

function enviarCorreo_(datos) {
  const asunto = "[Merkal] Solicitud de local — " + (datos.negocio || datos.nombre || "sin nombre");
  const cuerpo = [
    "Nueva solicitud de local recibida desde el sitio web de Merkal.",
    "",
    "Nombre: " + (datos.nombre || "—"),
    "Negocio/concepto: " + (datos.negocio || "—"),
    "Categoría: " + (datos.categoria || "—"),
    "Teléfono: " + (datos.telefono || "—"),
    "Correo: " + (datos.correo || "—"),
    "Redes: " + (datos.redes || "—"),
    "",
    "Mensaje:",
    datos.mensaje || "—",
  ].join("\n");

  MailApp.sendEmail(DESTINATARIO, asunto, cuerpo);
}

function respuestaJson_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

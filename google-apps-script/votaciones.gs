/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — VOTACIONES EN DIRECTO PARA "NOCHEBUENA 2026"
 * ============================================================================
 * Cómo activarlo (2 minutos, 100% gratis, sin tarjeta ni servidores):
 *
 * 1. Crea una Hoja de Cálculo nueva en Google Sheets (ej. "Votaciones Nochebuena 2026").
 * 2. En el menú superior, pulsa: Extensiones -> Apps Script.
 * 3. Borra el código que aparece y pega TODO este archivo. Pulsa Guardar (💾).
 * 4. Pulsa el botón azul "Implementar" -> "Nueva implementación".
 *    - Tipo: "Aplicación web"
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 5. Pulsa "Implementar", autoriza los permisos y COPIA la "URL de la aplicación web".
 * 6. Pega esa URL en `config.js` dentro de `menu.votaciones.urlApi` y haz git push.
 */

const SHEET_NAME = "Votos";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["timestamp", "voterId", "dishId", "dishName", "score"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function computeStats(sheet) {
  const values = sheet.getDataRange().getValues();
  const sums = {};
  const counts = {};

  for (let i = 1; i < values.length; i++) {
    const dishId = String(values[i][2] || "").trim();
    const score = Number(values[i][4]);
    if (!dishId || !(score >= 1 && score <= 5)) continue;

    sums[dishId] = (sums[dishId] || 0) + score;
    counts[dishId] = (counts[dishId] || 0) + 1;
  }

  const stats = {};
  Object.keys(counts).forEach((dishId) => {
    stats[dishId] = {
      avg: Math.round((sums[dishId] / counts[dishId]) * 10) / 10,
      count: counts[dishId]
    };
  });
  return stats;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

// GET: devuelve las medias actuales de todos los platos
function doGet() {
  try {
    const sheet = getOrCreateSheet();
    return jsonResponse({ ok: true, stats: computeStats(sheet) });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

// POST: guarda o actualiza el voto (1-5) de un móvil concreto para un plato
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const voterId = String(payload.voterId || "").trim().slice(0, 64);
    const dishId = String(payload.dishId || "").trim().slice(0, 64);
    const dishName = String(payload.dishName || "").trim().slice(0, 120);
    const score = Number(payload.score);

    if (!voterId || !dishId || !(score >= 1 && score <= 5)) {
      return jsonResponse({ ok: false, error: "Datos inválidos" });
    }

    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    let updatedRow = -1;

    // Si este móvil ya votó este plato, actualizamos su nota en lugar de duplicar
    for (let i = 1; i < values.length; i++) {
      if (String(values[i][1]) === voterId && String(values[i][2]) === dishId) {
        updatedRow = i + 1;
        break;
      }
    }

    const now = new Date().toISOString();
    if (updatedRow > 0) {
      sheet.getRange(updatedRow, 1, 1, 5).setValues([[now, voterId, dishId, dishName, score]]);
    } else {
      sheet.appendRow([now, voterId, dishId, dishName, score]);
    }

    return jsonResponse({ ok: true, stats: computeStats(sheet) });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

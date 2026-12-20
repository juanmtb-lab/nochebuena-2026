/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — VOTACIONES + JUEGO DEL GRINCH ("NOCHEBUENA 2026")
 * ============================================================================
 * Compatible 100% con la hoja de votaciones ya creada. Además añade:
 * - Pestaña "Juego": progreso compartido de los 4 candados de "El robo del Grinch"
 * - Pestaña "Minijuego": récord familiar de "Memoria Navideña"
 *
 * Cómo actualizar tu script existente (1 minuto):
 * 1. Abre tu Google Sheet -> Extensiones -> Apps Script.
 * 2. Borra el código anterior y pega TODO este archivo. Pulsa Guardar (💾).
 * 3. Pulsa "Implementar" -> "Gestionar implementaciones" -> icono de lápiz (Editar).
 * 4. En "Versión" elige "Nueva versión" y pulsa "Implementar".
 *    (¡Así se MANTIENE la misma URL y no hay que tocar config.js ni los disquetes!)
 */

const SHEET_VOTOS = "Votos";
const SHEET_JUEGO = "Juego";
const SHEET_MINIJUEGO = "Minijuego";

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getVotesSheet() {
  return getOrCreateSheet(SHEET_VOTOS, ["timestamp", "voterId", "dishId", "dishName", "score"]);
}

function getGameSheet() {
  return getOrCreateSheet(SHEET_JUEGO, ["timestamp", "riddleId", "solvedBy", "voterId"]);
}

function getMiniGameSheet() {
  return getOrCreateSheet(SHEET_MINIJUEGO, ["timestamp", "playerName", "voterId", "moves", "seconds"]);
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

function computeGameState() {
  const sheet = getGameSheet();
  const values = sheet.getDataRange().getValues();
  const solved = {}; // { riddleId: { solvedBy, timestamp } }

  for (let i = 1; i < values.length; i++) {
    const riddleId = String(values[i][1] || "").trim();
    const solvedBy = String(values[i][2] || "").trim();
    const ts = String(values[i][0] || "");
    if (!riddleId) continue;
    if (!solved[riddleId]) {
      solved[riddleId] = { solvedBy: solvedBy || "La familia", timestamp: ts };
    }
  }

  return solved;
}

function computeBestMemory() {
  const sheet = getMiniGameSheet();
  const values = sheet.getDataRange().getValues();
  let best = null;

  for (let i = 1; i < values.length; i++) {
    const playerName = String(values[i][1] || "Familia").trim();
    const moves = Number(values[i][3]);
    const seconds = Number(values[i][4]);
    if (!(moves > 0) || !(seconds >= 0)) continue;

    if (!best || moves < best.moves || (moves === best.moves && seconds < best.seconds)) {
      best = { playerName, moves, seconds };
    }
  }

  return best;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

// GET: devuelve medias de votaciones + progreso del Grinch + récord del minijuego
function doGet() {
  try {
    const votesSheet = getVotesSheet();
    return jsonResponse({
      ok: true,
      stats: computeStats(votesSheet),
      game: {
        solved: computeGameState()
      },
      minigame: {
        best: computeBestMemory()
      }
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

// POST: guarda voto de plato, acierto de acertijo o puntuación de minijuego
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = String(payload.action || "vote").trim();
    const now = new Date().toISOString();

    // 1. Resolver un candado de "El robo del Grinch"
    if (action === "solveRiddle") {
      const riddleId = String(payload.riddleId || "").trim().slice(0, 64);
      const solvedBy = String(payload.playerName || "Un familiar").trim().slice(0, 60);
      const voterId = String(payload.voterId || "").trim().slice(0, 64);

      if (!riddleId) {
        return jsonResponse({ ok: false, error: "riddleId inválido" });
      }

      const sheet = getGameSheet();
      const values = sheet.getDataRange().getValues();
      let alreadySolved = false;
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][1] || "").trim() === riddleId) {
          alreadySolved = true;
          break;
        }
      }

      if (!alreadySolved) {
        sheet.appendRow([now, riddleId, solvedBy || "Un familiar", voterId]);
      }

      return jsonResponse({
        ok: true,
        game: {
          solved: computeGameState()
        }
      });
    }

    // 2. Guardar partida completada del minijuego "Memoria Navideña"
    if (action === "saveMemory") {
      const playerName = String(payload.playerName || "Familia").trim().slice(0, 60);
      const voterId = String(payload.voterId || "").trim().slice(0, 64);
      const moves = Math.round(Number(payload.moves));
      const seconds = Math.round(Number(payload.seconds));

      if (!(moves >= 6 && moves <= 500) || !(seconds >= 1 && seconds <= 3600)) {
        return jsonResponse({ ok: false, error: "Puntuación inválida" });
      }

      const sheet = getMiniGameSheet();
      sheet.appendRow([now, playerName || "Familia", voterId, moves, seconds]);

      return jsonResponse({
        ok: true,
        minigame: {
          best: computeBestMemory()
        }
      });
    }

    // 3. Por defecto: voto de plato (1-5 estrellas)
    const voterId = String(payload.voterId || "").trim().slice(0, 64);
    const dishId = String(payload.dishId || "").trim().slice(0, 64);
    const dishName = String(payload.dishName || "").trim().slice(0, 120);
    const score = Number(payload.score);

    if (!voterId || !dishId || !(score >= 1 && score <= 5)) {
      return jsonResponse({ ok: false, error: "Datos inválidos" });
    }

    const sheet = getVotesSheet();
    const values = sheet.getDataRange().getValues();
    let updatedRow = -1;

    for (let i = 1; i < values.length; i++) {
      if (String(values[i][1]) === voterId && String(values[i][2]) === dishId) {
        updatedRow = i + 1;
        break;
      }
    }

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

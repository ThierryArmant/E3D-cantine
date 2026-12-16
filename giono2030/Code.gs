// GIONO 2030 — vote anonyme, visuels validés hébergés sur GitHub.
// Conserver cette feuille et l'URL de déploiement Apps Script existante.
const ID = "10yCwdj86ot9P0MhMQFFoivFvNbWMSFjXk9jV5rAcoYE";
const VISUELS = "https://raw.githubusercontent.com/ThierryArmant/E3D-cantine/main/giono2030/";

function feuille_() {
  const ss = SpreadsheetApp.openById(ID);
  let s = ss.getSheetByName("Votes");
  if (!s) {
    s = ss.insertSheet("Votes");
    s.appendRow(["Date", "Vote", "Identifiant anonyme"]);
  }
  return s;
}

function voter(choix, id) {
  if (!["OUI", "NON"].includes(choix) ||
      !/^[a-zA-Z0-9-]{10,100}$/.test(id)) {
    throw new Error("Vote invalide");
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = feuille_();
    if (s.getDataRange().getValues().some(r => r[2] === id)) return "deja";
    s.appendRow([new Date(), choix, id]);
    return "ok";
  } finally {
    lock.releaseLock();
  }
}

function resultats() {
  const data = feuille_().getDataRange().getValues();
  return {
    oui: data.filter(r => r[1] === "OUI").length,
    non: data.filter(r => r[1] === "NON").length
  };
}

function doGet(e) {
  const projection = !!(e && e.parameter && e.parameter.mode === "resultats");
  const fichier = projection ? "resultats.html" : "vote.html";
  try {
    const reponse = UrlFetchApp.fetch(VISUELS + fichier, {
      muteHttpExceptions: true,
      followRedirects: true
    });
    if (reponse.getResponseCode() !== 200) {
      throw new Error("Visuel GitHub indisponible : HTTP " + reponse.getResponseCode());
    }
    const html = reponse.getContentText("UTF-8");
    return HtmlService.createHtmlOutput(html)
      .setTitle("GIONO 2030 - Qui en est ?")
      .addMetaTag("viewport", "width=device-width, initial-scale=1");
  } catch (erreur) {
    console.error(erreur);
    return HtmlService.createHtmlOutput(
      "<h2>GIONO 2030</h2><p>Le visuel est momentanément indisponible. Actualisez la page.</p>"
    ).setTitle("GIONO 2030");
  }
}

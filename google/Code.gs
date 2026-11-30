/**
 * Hellfest 2027 · le baromètre — version Google (Apps Script + Google Sheets)
 *
 * Onglets du tableur :
 *   Concerts : un concert par ligne (modifiable à la main : horaires, présentations, liens…)
 *   Votes    : rempli par l'appli (ne pas modifier à la main)
 *   Teams    : noms donnés aux teams de goûts
 *   Config   : B1 = code d'accès, B2 = afficher le Plan (OUI/NON)
 */

// Lancer à la main depuis l'éditeur : photos + popularité Spotify
function lancerSpotify() { fetchSpotify(); }

const SS_ID = '1pOE6aULTs7UAoWNoS5s4opJnbpjyg-LIAQCHrnmD-Ag'; // tableur « Hellfest 2027 – Baromètre (coulisses) »
const ss_ = () => SpreadsheetApp.openById(SS_ID);
function say_(m) { try { SpreadsheetApp.getUi().alert(m); } catch (e) { Logger.log(m); } }
const TAB_CONCERTS = 'Concerts', TAB_VOTES = 'Votes', TAB_TEAMS = 'Teams', TAB_CONFIG = 'Config';
const DAY_CODES = { jeudi: 'J', vendredi: 'V', samedi: 'S', dimanche: 'D', jeu: 'J', ven: 'V', sam: 'S', dim: 'D', j: 'J', v: 'V', s: 'S', d: 'D' };
const STAGE_CODES = { 'mainstage 1': 'M1', 'mainstage 2': 'M2', 'm1': 'M1', 'm2': 'M2', 'warzone': 'WZ', 'riot': 'RI', 'valley': 'VA', 'abyss': 'AB', 'altar': 'AL', 'forge': 'FO', 'temple': 'TE', 'crypt': 'CR' };

// ---------- Menu ----------
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Hellfest')
    .addItem('Installer / vérifier les onglets', 'setup')
    .addItem('Récupérer photos et popularité Spotify', 'fetchSpotify')
    .addToUi();
}

function setup() {
  const ss = ss_();
  const first = ss.getSheets()[0];
  if (!ss.getSheetByName(TAB_CONCERTS)) first.setName(TAB_CONCERTS);
  const conc = ss.getSheetByName(TAB_CONCERTS);
  conc.setFrozenRows(1);
  // les horaires restent du texte (15:05) pour éviter les conversions automatiques
  conc.getRange('D:E').setNumberFormat('@');
  if (!ss.getSheetByName(TAB_VOTES)) {
    const s = ss.insertSheet(TAB_VOTES);
    s.getRange(1, 1, 1, 4).setValues([['jeton', 'id public', 'donnees (JSON)', 'mis a jour']]);
    s.setFrozenRows(1);
  }
  if (!ss.getSheetByName(TAB_TEAMS)) {
    const s = ss.insertSheet(TAB_TEAMS);
    s.getRange(1, 1, 1, 2).setValues([['team (ids)', 'nom']]);
    s.setFrozenRows(1);
  }
  if (!ss.getSheetByName(TAB_CONFIG)) {
    const s = ss.insertSheet(TAB_CONFIG);
    s.getRange(1, 1, 3, 2).setValues([
      ["Code d'accès", 'HELLFEST27'],
      ['Afficher le Plan (OUI/NON)', 'NON'],
      ['Note', "Change le code ici puis partage-le dans le groupe WhatsApp."]
    ]);
    s.setColumnWidth(1, 220);
  }
  say_('Onglets prêts. Code d\'accès actuel : ' + accessCode_());
}

// ---------- Page web ----------
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.api) return api_(p.api, p);
  // l'ancienne page Google renvoie vers la nouvelle appli
  return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width, initial-scale=1"><div style="font:18px system-ui,sans-serif;background:#0A0909;color:#EDE6D6;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center"><b style="font-size:26px">L\'appli a déménagé</b><span>Le baromètre Hellfest 2027 est maintenant ici :</span><a href="https://trew2ball.github.io/hellfest27/" target="_top" style="background:#C8102E;color:#fff;padding:14px 22px;border-radius:12px;text-decoration:none;font-weight:700">Ouvrir la nouvelle appli</a><span style="font-size:14px;color:#A8998A">trew2ball.github.io/hellfest27</span></div>')
    .setTitle('Hellfest 2027 · le baromètre')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function slug_(s) {
  return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function hhmm_(v) {
  const m = String(v || '').match(/(\d{1,2})\s*[:h]\s*(\d{2})/);
  return m ? ('0' + m[1]).slice(-2) + m[2] : '';
}

function buildData_() {
  const sh = ss_().getSheetByName(TAB_CONCERTS) || ss_().getSheets()[0];
  const vals = sh.getDataRange().getDisplayValues();
  const head = vals.shift().map(h => String(h).trim().toLowerCase());
  const col = n => head.indexOf(n);
  const rows = [];
  for (const r of vals) {
    const name = String(r[col('groupe')] || '').trim();
    const d = DAY_CODES[String(r[col('jour')] || '').trim().toLowerCase()];
    const s = STAGE_CODES[String(r[col('scene')] || '').trim().toLowerCase()];
    const a = hhmm_(r[col('debut')]), b = hhmm_(r[col('fin')]);
    if (!name || !d || !s || !a || !b) continue;
    const g = k => col(k) >= 0 ? String(r[col(k)] || '').trim() : '';
    rows.push({
      id: g('id') || slug_(name), n: name, d: d, s: s, a: a, b: b, g: g('genre'),
      country: g('pays'), bio: g('presentation'), pl: g('playlist'), wiki: g('wikipedia'),
      ig: g('instagram'), ma: g('metal_archives'), yt: g('youtube'), photo: g('photo'),
      pop: Number(g('popularite')) || 0
    });
  }
  return { rows: rows, plan: /^(oui|yes|true|1)$/i.test(configValue_(2)) };
}

// ---------- API JSON (appli GitHub Pages) ----------
// GET  ?api=boot&code=…&token=…   → concerts + votes + teams
// POST {api:'save'|'teams', code, token, json} (Content-Type text/plain)
function doPost(e) {
  let p = {};
  try { p = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) {}
  return api_(p.api, p);
}
function api_(action, p) {
  let out;
  try {
    switch (action) {
      case 'check': out = checkCode(p.code); break;
      case 'boot': check_(p.code); out = { concerts: buildData_(), all: getAll(p.code, p.token) }; break;
      case 'all': out = getAll(p.code, p.token); break;
      case 'save': out = saveMine(p.code, p.token, p.json); break;
      case 'teams': out = saveTeams(p.code, p.json); break;
      default: throw new Error('ACTION');
    }
    out = { ok: true, data: out };
  } catch (err) {
    out = { ok: false, error: String((err && err.message) || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- Accès ----------
function configValue_(row) {
  const s = ss_().getSheetByName(TAB_CONFIG);
  return s ? String(s.getRange(row, 2).getDisplayValue()).trim() : '';
}
function accessCode_() { return configValue_(1) || 'HELLFEST27'; }
function check_(code) {
  if (String(code || '').trim().toLowerCase() !== accessCode_().toLowerCase()) throw new Error('CODE');
}
function checkToken_(token) {
  if (!/^[A-Za-z0-9]{20,64}$/.test(String(token || ''))) throw new Error('TOKEN');
}
// identifiant public dérivé du jeton secret (les autres ne voient jamais le jeton)
function publicId_(token) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'hf27:' + token);
  return 'u' + bytes.slice(0, 8).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}

// ---------- API appelée par la page (google.script.run) ----------
function checkCode(code) { check_(code); return true; }

function getAll(code, token) {
  check_(code); checkToken_(token);
  const ss = ss_();
  const vs = ss.getSheetByName(TAB_VOTES);
  const votes = [];
  if (vs && vs.getLastRow() > 1) {
    for (const r of vs.getRange(2, 1, vs.getLastRow() - 1, 3).getValues()) {
      try { if (r[1]) votes.push({ id: String(r[1]), data: JSON.parse(r[2] || '{}') }); } catch (e) {}
    }
  }
  const teams = {};
  const ts = ss.getSheetByName(TAB_TEAMS);
  if (ts && ts.getLastRow() > 1) {
    for (const r of ts.getRange(2, 1, ts.getLastRow() - 1, 2).getDisplayValues()) if (r[0]) teams[r[0]] = r[1];
  }
  return { me: publicId_(token), votes: votes, teams: teams };
}

function saveMine(code, token, json) {
  check_(code); checkToken_(token);
  if (typeof json !== 'string' || json.length > 45000) throw new Error('TROP_LONG');
  JSON.parse(json);
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const vs = ss_().getSheetByName(TAB_VOTES);
    const n = vs.getLastRow();
    const tokens = n > 1 ? vs.getRange(2, 1, n - 1, 1).getValues().map(r => String(r[0])) : [];
    const i = tokens.indexOf(token);
    const row = [token, publicId_(token), json, new Date()];
    if (i >= 0) vs.getRange(i + 2, 1, 1, 4).setValues([row]);
    else vs.appendRow(row);
  } finally { lock.releaseLock(); }
  return true;
}

function saveTeams(code, json) {
  check_(code);
  const obj = JSON.parse(json || '{}');
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const ts = ss_().getSheetByName(TAB_TEAMS);
    if (ts.getLastRow() > 1) ts.getRange(2, 1, ts.getLastRow() - 1, 2).clearContent();
    const rows = Object.keys(obj).filter(k => obj[k]).map(k => [k, String(obj[k]).slice(0, 40)]);
    if (rows.length) ts.getRange(2, 1, rows.length, 2).setValues(rows);
  } finally { lock.releaseLock(); }
  return true;
}

// ---------- Spotify (photos + popularité) ----------
// Prérequis : créer une appli sur developer.spotify.com, puis dans Apps Script
// Paramètres du projet > Propriétés du script : SPOTIFY_ID et SPOTIFY_SECRET.
// Ne remplit que les cases vides : une photo corrigée à la main n'est pas écrasée.
function fetchSpotify() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SPOTIFY_ID'), secret = props.getProperty('SPOTIFY_SECRET');
  if (!id || !secret) { say_('Ajoute SPOTIFY_ID et SPOTIFY_SECRET dans les propriétés du script.'); return; }
  const tok = JSON.parse(UrlFetchApp.fetch('https://accounts.spotify.com/api/token', {
    method: 'post', payload: { grant_type: 'client_credentials' },
    headers: { Authorization: 'Basic ' + Utilities.base64Encode(id + ':' + secret) }
  }).getContentText()).access_token;
  const sh = ss_().getSheetByName(TAB_CONCERTS);
  const vals = sh.getDataRange().getValues();
  const head = vals[0].map(h => String(h).trim().toLowerCase());
  const cN = head.indexOf('groupe'), cP = head.indexOf('photo'), cPop = head.indexOf('popularite');
  let done = 0;
  for (let i = 1; i < vals.length; i++) {
    if (vals[i][cP] && vals[i][cPop]) continue;
    const name = String(vals[i][cN]).replace(/ feat\..*$/i, '').trim();
    if (!name || /very special guest/i.test(name)) continue;
    try {
      const res = JSON.parse(UrlFetchApp.fetch('https://api.spotify.com/v1/search?type=artist&limit=5&q=' + encodeURIComponent(name),
        { headers: { Authorization: 'Bearer ' + tok }, muteHttpExceptions: true }).getContentText());
      const items = (res.artists && res.artists.items) || [];
      const a = items.find(x => slug_(x.name) === slug_(name)) || null;
      if (!a) continue;
      if (!vals[i][cP] && a.images && a.images.length) sh.getRange(i + 1, cP + 1).setValue(a.images[a.images.length > 1 ? 1 : 0].url);
      if (!vals[i][cPop]) sh.getRange(i + 1, cPop + 1).setValue(a.popularity);
      done++;
      Utilities.sleep(120);
    } catch (e) {}
  }
  say_(done + ' groupes complétés depuis Spotify. Vérifie les photos douteuses (homonymes).');
}

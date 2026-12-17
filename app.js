/* Hellfest 2027 · le baromètre — appli web (GitHub Pages) + stockage Google Apps Script */
'use strict';
const API = 'https://script.google.com/macros/s/AKfycbxqdGvN2gPCRHYS1Owfep79iQ9YvYnAcvJ_UmIYE_IuroiwD3ITBj_jdD0GE8R-KflE/exec';
const APP_URL = 'https://trew2ball.github.io/hellfest27/';

// ---------- Référentiels ----------
const DAYS = { J: ['Jeudi', '17 juin', 'Jeu'], V: ['Vendredi', '18 juin', 'Ven'], S: ['Samedi', '19 juin', 'Sam'], D: ['Dimanche', '20 juin', 'Dim'] };
const DK = ['J', 'V', 'S', 'D'];
const ST = { M1: 'Mainstage 1', M2: 'Mainstage 2', WZ: 'Warzone', RI: 'Riot', VA: 'Valley', AB: 'Abyss', AL: 'Altar', FO: 'Forge', TE: 'Temple', CR: 'Crypt' };
const STO = Object.keys(ST);
const SC = { M1: ['#E24B4A', '#501313'], M2: ['#F09595', '#501313'], WZ: ['#EF9F27', '#412402'], RI: ['#FAC775', '#412402'], VA: ['#1D9E75', '#04342C'], AB: ['#5DCAA5', '#04342C'], AL: ['#7F77DD', '#EEEDFE'], FO: ['#AFA9EC', '#26215C'], TE: ['#378ADD', '#E6F1FB'], CR: ['#85B7EB', '#042C53'] };
const AVC = ['#7F77DD', '#1D9E75', '#EF9F27', '#378ADD', '#E24B4A', '#5DCAA5', '#F09595', '#AFA9EC', '#FAC775', '#85B7EB'];
const DEFAULT_CODE = 'HELLFEST27'; // le lien suffit pour entrer
const ADMIN = 'u30f71cd8008a2839'; // Rémy
const isAdmin = () => S.me === ADMIN;
const OVER = 10; // minutes de chevauchement tolérées
const VAL = { s: 3, y: 2, m: 1, n: 0 };
const LBL = { s: 'Immanquable', y: 'Envie', m: 'Bof', n: 'Non' };
const PICK = [['Heavy & hard rock', ['heavy', 'hard rock']], ['Thrash', ['thrash']], ['Death & grind', ['death', 'grind']], ['Black', ['black']], ['Doom & sludge', ['doom', 'sludge']], ['Stoner & psyché', ['stoner', 'psych']], ['Punk & ska', ['punk', 'ska']], ['Hardcore', ['hardcore']], ['Metalcore & deathcore', ['metalcore', 'deathcore']], ['Post-rock & post-metal', ['post']], ['Folk & pagan', ['folk']], ['Gothique, indus & wave', ['goth', 'indus', 'wave', 'synth']], ['Prog', ['prog']], ['Nu metal & alternatif', ['nu', 'alternatif']], ['Symphonique', ['symphonique']], ['Rock', ['rock']]];
const GENRES = [['thrash', 'le thrash'], ['death', 'le death metal'], ['black', 'le black metal'], ['doom', 'le doom'], ['stoner', 'le stoner'], ['sludge', 'le sludge'], ['psych', 'le psyché'], ['punk', 'le punk'], ['hardcore', 'le hardcore'], ['metalcore', 'le metalcore'], ['deathcore', 'le deathcore'], ['grind', 'le grind'], ['post', 'le post-rock/metal'], ['folk', 'le folk'], ['heavy', 'le heavy metal'], ['hard rock', 'le hard rock'], ['goth', 'le gothique'], ['indus', "l'indus"], ['synth', 'la synthwave'], ['prog', 'le prog'], ['nu', 'le nu metal'], ['alternatif', "l'alternatif"], ['symphonique', 'le symphonique'], ['ska', 'le ska'], ['wave', 'la dark/cold wave'], ['rock', 'le rock']];
const TEAM_FIX = { thrash: 'Les thrasheux', doom: 'Les doomeux', black: 'Les corbeaux', death: 'Les morts-vivants', punk: 'Les punks à chien', hardcore: 'Le crew hardcore', metalcore: 'Les breakdowners', deathcore: 'Les breakdowners', stoner: 'Les enfumés', sludge: 'Les gadouilleux', psych: 'Les voyageurs', post: 'Les contemplatifs', folk: 'Les trolls de la taverne', heavy: 'Les gardiens du heavy', 'hard rock': 'Les rockeurs', rock: 'Les rockeurs', goth: 'Les vampires', wave: 'Les vampires', indus: 'Les machines', synth: 'Les néons', prog: 'Les matheux', grind: 'Les grindeux', nu: 'Les baggy', alternatif: 'Les alternos', symphonique: "L'orchestre", ska: 'Les skankeurs' };
const TEAM_CONC = { thrash: 'La brigade thrash', doom: 'Le cortège doom', black: 'Le cercle noir', death: 'La horde death', punk: 'Les pogoteurs', hardcore: 'Le crew du pit', metalcore: 'Les breakdowners', deathcore: 'Les breakdowners', stoner: 'La caravane stoner', sludge: 'La caravane sludge', psych: 'Les voyageurs', post: 'Les contemplatifs', folk: 'La taverne', heavy: 'Les cornes levées', 'hard rock': 'Les cornes levées', goth: 'Le club des ténèbres', wave: 'Le club des ténèbres', indus: "L'usine", synth: 'La rave', prog: 'Les matheux', grind: 'Le blast squad', nu: 'Les baggy', alternatif: 'Les alternos', symphonique: "L'orchestre", ska: 'Les skankeurs', rock: 'Les rockeurs' };
const PRIO = ['grind', 'deathcore', 'metalcore', 'thrash', 'black', 'doom', 'sludge', 'stoner', 'death', 'hardcore', 'punk', 'ska', 'post', 'folk', 'symphonique', 'goth', 'wave', 'indus', 'synth', 'prog', 'psych', 'nu', 'heavy', 'hard rock', 'alternatif', 'rock'];

// ---------- Icônes ----------
const I = {
  star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#F5B83D" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  starBig: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#C8102E" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.4 5 6.6 5c2 0 3.6 1.1 5.4 3 1.8-1.9 3.4-3 5.4-3 3.2 0 5.6 3.2 4.1 6.8C19.5 16.4 12 21 12 21z"/></svg>',
  heartBig: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.4 5 6.6 5c2 0 3.6 1.1 5.4 3 1.8-1.9 3.4-3 5.4-3 3.2 0 5.6 3.2 4.1 6.8C19.5 16.4 12 21 12 21z"/></svg>',
  heartLine: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.3-8.8-8.6C2 8.2 4.2 5.2 7.1 5.2c1.9 0 3.3 1 4.9 2.8 1.6-1.8 3-2.8 4.9-2.8 2.9 0 5.1 3 3.9 6.2C19 15.7 12 20 12 20z"/></svg>',
  x: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  xs: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  minus: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
  search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
  clash: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/></svg>',
  starS: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  heartS: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.4 5 6.6 5c2 0 3.6 1.1 5.4 3 1.8-1.9 3.4-3 5.4-3 3.2 0 5.6 3.2 4.1 6.8C19.5 16.4 12 21 12 21z"/></svg>',
  minusS: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
  pen: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  tabs: {
    decouvrir: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="16" rx="2.5"/><path d="M3.5 7v11a3 3 0 003 3h9"/></svg>',
    programme: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    barometre: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.8"/><path d="M17.5 14.5c2.3.3 3.7 2 4 4.5"/></svg>',
    pourtoi: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>'
  }
};
const VMARK = { s: '<span class="vmark" title="Immanquable">' + I.star + '</span>', y: '<span class="vmark" title="Envie">' + I.heart + '</span>', m: '<span class="vmark m" title="Bof">bof</span>', n: '<span class="vmark n" title="Non">' + I.xs + '</span>' };

// ---------- Utilitaires ----------
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const mins = t => { let m = +t.slice(0, 2) * 60 + +t.slice(2); if (m < 360) m += 1440; return m; };
const fmt = t => t.slice(0, 2) + ':' + t.slice(2);
const fmtM = m => { m %= 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const okUrl = u => typeof u === 'string' && /^https:\/\//.test(u) ? u : '';
const initials = n => n.replace(/^(The|Les|Le|La) /i, '').split(/[\s-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const avColor = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return AVC[h % AVC.length]; };
const plural = (n, s, p) => n + ' ' + (n > 1 ? (p || s + 's') : s);

// ---------- État ----------
const S = {
  code: ls.get('hf27-code', '') || DEFAULT_CODE, token: ls.get('hf27-token', ''), me: ls.get('hf27-me', null),
  bands: [], by: {}, gk: {}, plan: false,
  all: {}, teamNames: {},
  mine: Object.assign({ pseudo: '', v: {}, g: null, days: null, c: {} }, ls.get('hf27-mine', {})),
  dirty: ls.get('hf27-dirty', false),
  tab: ls.get('hf27-tab', 'decouvrir'), day: ls.get('hf27-day', 'J'), view: 'liste',
  stage: '', filter: '', bfilter: '', q: '', searching: false,
  open: null, profile: false, editG: false, editTeam: null,
  skipped: new Set(), fold: new Set(), pollNew: null, pollAll: false, seenPrev: ls.get('hf27-seen', 0), replyTo: null, invite: null, feedAll: false, hist: [], loaded: false, offline: false, gateErr: '', step: null
};
if (!['decouvrir', 'programme', 'barometre', 'pourtoi'].includes(S.tab)) S.tab = 'decouvrir';
if (!DAYS[S.day]) S.day = 'J';

// jeton d'identité : secret, propre à cet appareil (transférable par lien)
(function initLink() {
  const m = location.hash.match(/[#&]g=([a-z0-9-]{1,80})/);
  if (m) { S.pendingOpen = m[1]; if (!/[#&]t=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); }
})();
(function initToken() {
  const m = location.hash.match(/[#&]t=([A-Za-z0-9]{20,64})/);
  if (m) {
    if (m[1] !== S.token) { S.token = m[1]; S.me = null; S.mine = { pseudo: '', v: {}, g: null, days: null, c: {} }; S.dirty = false; ls.set('hf27-mine', S.mine); ls.set('hf27-dirty', false); ls.del('hf27-me'); }
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (!/^[A-Za-z0-9]{20,64}$/.test(S.token || '')) {
    const c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', r = new Uint32Array(32);
    crypto.getRandomValues(r); S.token = ''; for (const x of r) S.token += c[x % c.length];
  }
  ls.set('hf27-token', S.token);
})();

function setBands(concerts) {
  S.plan = !!concerts.plan;
  S.bands = concerts.rows.map(r => ({
    id: r.id || slug(r.n), n: r.n, d: r.d, s: r.s, a: r.a, b: r.b, g: r.g || '', pop: +r.pop || 0,
    country: r.country || '', bio: r.bio || '', pl: okUrl(r.pl), wiki: okUrl(r.wiki), ig: okUrl(r.ig), ma: okUrl(r.ma), yt: okUrl(r.yt), photo: okUrl(r.photo),
    t0: mins(r.a), t1: mins(r.b)
  })).filter(b => ST[b.s] && DAYS[b.d]);
  // liens complémentaires trouvés par Claude (extra.js), utilisés quand la case du tableur est vide
  const X = window.EXTRA || {};
  for (const b of S.bands) { const x = X[b.id]; if (!x) continue; for (const k of ['wiki', 'ig', 'ma', 'photo']) if (!b[k] && okUrl(x[k])) b[k] = x[k]; if (okUrl(x.photoFix)) b.photo = x.photoFix; }
  S.bands.sort((x, y) => DK.indexOf(x.d) - DK.indexOf(y.d) || x.t0 - y.t0 || STO.indexOf(x.s) - STO.indexOf(y.s));
  S.by = {}; S.gk = {};
  for (const b of S.bands) { S.by[b.id] = b; S.gk[b.id] = genreKeys(b); }
}
function setAll(all) {
  S.me = all.me; ls.set('hf27-me', S.me);
  const next = {};
  for (const v of all.votes || []) {
    const x = v.data || {};
    if (v.id === S.me) {
      if (!S.dirty) {
        S.mine = { pseudo: typeof x.pseudo === 'string' ? x.pseudo : S.mine.pseudo, v: x.v && typeof x.v === 'object' ? x.v : {}, g: Array.isArray(x.g) ? x.g.filter(i => Number.isInteger(i) && PICK[i]) : S.mine.g, days: Array.isArray(x.days) ? x.days.filter(k => DAYS[k]) : null, c: x.c && typeof x.c === 'object' ? x.c : {}, vt: x.vt && typeof x.vt === 'object' ? x.vt : {}, r: x.r && typeof x.r === 'object' ? x.r : {}, polls: Array.isArray(x.polls) ? x.polls : [], pa: x.pa && typeof x.pa === 'object' ? x.pa : {} };
        ls.set('hf27-mine', S.mine);
      }
    } else if (!x.merged && (isAdmin() || (x.v && Object.keys(x.v).length) || (x.c && Object.keys(x.c).length))) next[v.id] = x;
  }
  S.teamNames = all.teams || {};
  S.excluded = new Set(Object.keys(S.teamNames).filter(k => k.startsWith('__x:') && S.teamNames[k]).map(k => k.slice(4)));
  if (!isAdmin()) for (const id of S.excluded) delete next[id];
  S.all = next;
}

// ---------- Réseau ----------
async function apiGet(action) {
  const u = API + '?api=' + action + '&code=' + encodeURIComponent(S.code) + '&token=' + encodeURIComponent(S.token);
  const r = await fetch(u, { credentials: 'omit', cache: 'no-store' });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'ERREUR');
  return j.data;
}
async function apiPost(body) {
  const r = await fetch(API, { method: 'POST', credentials: 'omit', body: JSON.stringify(Object.assign({ code: S.code, token: S.token }, body)) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'ERREUR');
  return j.data;
}
const isCodeErr = e => String(e && e.message).includes('CODE');

async function boot() {
  try {
    const d = await apiGet('boot');
    setBands(d.concerts); setAll(d.all);
    ls.set('hf27-cache', { concerts: d.concerts, all: d.all, at: Date.now() });
    S.loaded = true; S.offline = false;
    if (S.dirty) flush();
    nSync();
  } catch (e) {
    if (isCodeErr(e)) { S.code = ''; ls.set('hf27-code', ''); S.gateErr = 'Le code a changé : demande le nouveau dans le groupe.'; }
    else S.offline = true;
  }
  route(); render();
}
async function refresh() {
  if (!S.code || document.visibilityState !== 'visible' || S.saving) return;
  try {
    const all = await apiGet('all');
    const sig = JSON.stringify(all);
    if (sig === S.lastSig && !S.offline) { if (S.dirty) flush(); return; } // rien n'a changé : pas de redessin
    S.lastSig = sig;
    setAll(all); S.offline = false;
    const c = ls.get('hf27-cache', null); if (c) { c.all = all; ls.set('hf27-cache', c); }
    if (S.dirty) flush();
    softRender();
  } catch (e) {
    if (isCodeErr(e)) { S.code = ''; ls.set('hf27-code', ''); S.gateErr = 'Le code a changé : demande le nouveau dans le groupe.'; render(); }
    else if (!S.offline) { S.offline = true; softRender(); }
  }
}
let saveT = null;
function queueSave() {
  S.dirty = true; ls.set('hf27-dirty', true); ls.set('hf27-mine', S.mine);
  clearTimeout(saveT); saveT = setTimeout(flush, 700);
}
async function flush() {
  if (S.saving) { clearTimeout(saveT); saveT = setTimeout(flush, 600); return; }
  if (!S.mine.pseudo.trim()) return;
  S.saving = true; S.dirty = false; ls.set('hf27-dirty', false);
  const m = S.mine;
  const json = JSON.stringify({ pseudo: m.pseudo.slice(0, 24), v: m.v, g: Array.isArray(m.g) ? m.g : null, days: Array.isArray(m.days) ? m.days : null, c: m.c || {}, vt: m.vt || {}, r: m.r || {}, polls: m.polls || [], pa: m.pa || {}, at: Date.now() });
  try { await apiPost({ api: 'save', json }); if (S.offline) { S.offline = false; softRender(); } }
  catch (e) {
    S.dirty = true; ls.set('hf27-dirty', true);
    if (isCodeErr(e)) { S.code = ''; ls.set('hf27-code', ''); S.gateErr = 'Le code a changé : demande le nouveau dans le groupe.'; render(); }
    else if (!S.offline) { S.offline = true; softRender(); }
  }
  S.saving = false;
}
async function saveTeams() {
  try { await apiPost({ api: 'teams', json: JSON.stringify(S.teamNames) }); } catch (e) { toast("Nom de team non enregistré (pas de réseau)"); }
}
setInterval(refresh, 25000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(); });
addEventListener('online', () => { S.offline = false; if (S.dirty) flush(); refresh(); });

// ---------- Calculs ----------
function genreKeys(b) {
  const g = ' ' + b.g.toLowerCase().replace(/[-\/]/g, ' ') + ' ';
  return GENRES.filter(([k]) => k === 'nu' ? / nu /.test(g) : k === 'rock' ? / rock /.test(g) && !/hard rock/.test(g) : g.includes(k)).map(x => x[0]);
}
const people = () => { const o = Object.assign({}, S.all); if (S.excluded) for (const id of S.excluded) delete o[id]; if (S.me) o[S.me] = S.mine; return o; };
const nameOf = p => (p && typeof p.pseudo === 'string' && p.pseudo.trim()) || 'Anonyme';
const voteOf = (p, id) => p && p.v && typeof p.v === 'object' ? p.v[id] : undefined;
const present = (p, d) => !(p && Array.isArray(p.days)) || p.days.includes(d);
const overlaps = (a, b) => a.d === b.d && Math.min(a.t1, b.t1) - Math.max(a.t0, b.t0) > OVER;
const clashes = b => S.bands.filter(o => o !== b && overlaps(o, b));
function whoFor(b, ps) {
  const w = { s: [], y: [], m: [], n: [], a: [] };
  for (const id in ps) { const x = voteOf(ps[id], b.id); if (!w[x]) continue; if (present(ps[id], b.d)) w[x].push(id); else w.a.push([id, x]); }
  return w;
}
const goers = w => w.s.length + w.y.length;
function affinity(a, b) {
  let n = 0, sum = 0;
  for (const id in a) { const x = a[id], y = b[id]; if (x in VAL && y in VAL) { n++; sum += 1 - Math.abs(VAL[x] - VAL[y]) / 3; } }
  return n >= 5 ? { pct: Math.round(sum / n * 100), n } : null;
}
const prefKeys = () => new Set((Array.isArray(S.mine.g) ? S.mine.g : []).flatMap(i => PICK[i] ? PICK[i][1] : []));
function triOrder() {
  const pk = prefKeys(), hasPop = S.bands.some(b => b.pop);
  const w = b => (/very special guest/i.test(b.n) ? -999 : 0) + (hasPop ? b.pop : (b.t1 - b.t0)) + ((S.gk[b.id] || []).some(k => pk.has(k)) ? (hasPop ? 25 : 40) : 0);
  return [...S.bands].sort((a, b) => w(b) - w(a) || b.t0 - a.t0);
}
// enchaînement le plus long de concerts qui ne se chevauchent pas
function chainOf(ids) { const bs = [...ids].map(i => S.by[i]).filter(Boolean).sort((a, b) => a.t1 - b.t1); const out = []; let end = -1e9; for (const b of bs) if (b.t0 >= end - OVER) { out.push(b); end = b.t1; } return out; }
function dayTeams(ps, d) {
  const ids = Object.keys(ps).filter(id => present(ps[id], d));
  const L = {}; for (const id of ids) L[id] = new Set(S.bands.filter(b => b.d === d && ['s', 'y'].includes(voteOf(ps[id], b.id))).map(b => b.id));
  const inter = (a, b) => new Set([...a].filter(x => b.has(x)));
  const pairs = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const st = inter(L[ids[i]], L[ids[j]]), c = chainOf(st).length; if (c >= 3) pairs.push([c, ids[i], ids[j], st]); }
  pairs.sort((a, b) => b[0] - a[0]);
  const used = new Set(), out = [];
  for (const [, a, b, st0] of pairs) {
    if (used.has(a) || used.has(b)) continue;
    const g = [a, b]; let st = st0;
    while (g.length < 6) {
      let best = null, bl = 2, bs = null;
      for (const x of ids) { if (used.has(x) || g.includes(x)) continue; const s2 = inter(st, L[x]), l = chainOf(s2).length; if (l > bl) { bl = l; best = x; bs = s2; } }
      if (!best) break; g.push(best); st = bs;
    }
    g.forEach(x => used.add(x));
    const ch = chainOf(st), cnt = {};
    for (const b of ch) for (const k of (S.gk[b.id] || [])) cnt[k] = (cnt[k] || 0) + 1;
    const k = Object.entries(cnt).sort((x, y) => y[1] - x[1] || PRIO.indexOf(x[0]) - PRIO.indexOf(y[0]))[0];
    const key = d + ':' + [...g].sort().join('+'), custom = typeof S.teamNames[key] === 'string' && S.teamNames[key].trim();
    out.push({ key, members: g, chain: ch, name: custom || (k && TEAM_FIX[k[0]]) || 'La team sans nom' });
  }
  return out;
}
function concTeam(b) { const ks = S.gk[b.id] || []; const k = PRIO.find(p => ks.includes(p)); return k ? TEAM_CONC[k] : 'La team ' + b.n; }
function fixedTeams(ps) {
  const ids = Object.keys(ps).filter(id => Object.keys((ps[id] && ps[id].v) || {}).length >= 5);
  const pairs = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const a = affinity(ps[ids[i]].v, ps[ids[j]].v); if (a && a.pct >= 70) pairs.push([a.pct, ids[i], ids[j]]); }
  pairs.sort((a, b) => b[0] - a[0]);
  const grp = {}, groups = [];
  const fits = (g, x) => g.length < 6 && g.every(m => { const a = affinity(ps[m].v, ps[x].v); return a && a.pct >= 65; });
  for (const [, x, y] of pairs) {
    const gx = grp[x], gy = grp[y];
    if (!gx && !gy) { const g = [x, y]; groups.push(g); grp[x] = grp[y] = g; }
    else if (gx && !gy && fits(gx, y)) { gx.push(y); grp[y] = gx; }
    else if (gy && !gx && fits(gy, x)) { gy.push(x); grp[x] = gy; }
  }
  return groups.map(g => {
    const cnt = {};
    for (const id of g) for (const [bid, x] of Object.entries(ps[id].v || {})) if (x === 's' || x === 'y') for (const k of (S.gk[bid] || [])) cnt[k] = (cnt[k] || 0) + 1;
    const k = Object.entries(cnt).sort((a, b) => b[1] - a[1] || PRIO.indexOf(a[0]) - PRIO.indexOf(b[0]))[0];
    let pct = 0, n = 0; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) { const a = affinity(ps[g[i]].v, ps[g[j]].v); if (a) { pct += a.pct; n++; } }
    const key = [...g].sort().join('+'); const custom = typeof S.teamNames[key] === 'string' && S.teamNames[key].trim();
    return { key, members: g, name: custom || (k && TEAM_FIX[k[0]]) || 'La team sans nom', pct: n ? Math.round(pct / n) : 0 };
  });
}

// paliers de votes
const LV = [[0, 'Nouveau'], [10, 'Curieux'], [30, 'Habitué'], [50, 'Pilier de fosse'], [100, 'Encyclopédie'], [200, 'Vétéran'], [307, 'Tout noté']];
const nVotes = p => p && p.v && typeof p.v === 'object' ? Object.keys(p.v).filter(id => S.by[id]).length : 0;
function lvl(n) { let i = 0; while (i + 1 < LV.length && n >= Math.min(LV[i + 1][0], S.bands.length || 307)) i++; return i; }
// titres fun du podium (calculés sur ceux qui ont noté au moins 10 groupes)
const EXTREME = ['black', 'death', 'grind', 'doom', 'sludge', 'deathcore'];
function podium(ps) {
  const ids = Object.keys(ps).filter(id => nVotes(ps[id]) >= 10);
  if (ids.length < 2) return [];
  const likes = id => Object.entries(ps[id].v || {}).filter(([b, x]) => S.by[b] && (x === 's' || x === 'y')).map(([b]) => S.by[b]);
  const likedBy = {}; for (const id of ids) for (const b of likes(id)) (likedBy[b.id] = likedBy[b.id] || new Set()).add(id);
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const T = [
    ['stakha', 'Stakhanoviste', id => nVotes(ps[id]), v => plural(v, 'groupe noté', 'groupes notés')],
    ['public', 'Bon public', id => pc(likes(id).length, nVotes(ps[id])), v => v + " % d'envies"],
    ['difficile', 'Difficile', id => pc(Object.values(ps[id].v || {}).filter(x => x === 'n').length, nVotes(ps[id])), v => v + ' % de non'],
    ['true', 'Plus true que true', id => { const l = likes(id); return l.length >= 5 ? pc(l.filter(b => (S.gk[b.id] || []).some(k => EXTREME.includes(k))).length, l.length) : 0; }, v => v + ' % de ses envies dans l\'extrême'],
    ['leve', 'Lève-tôt', id => likes(id).filter(b => b.t0 < 15 * 60).length, v => plural(v, 'concert avant 15 h', 'concerts avant 15 h')],
    ['accomp', 'Accompagnateur', id => Object.values(ps[id].v || {}).filter(x => x === 'm').length, v => plural(v, 'bof solidaire', 'bofs solidaires')],
    ['nuit', 'Couche-tard', id => likes(id).filter(b => b.t0 >= 1440).length, v => plural(v, 'concert après minuit', 'concerts après minuit')],
    ['main', 'Pilier de Mainstage', id => likes(id).filter(b => b.s === 'M1' || b.s === 'M2').length, v => plural(v, 'envie sur les Mainstages', 'envies sur les Mainstages')],
    ['pepite', 'Chasseur de pépites', id => likes(id).filter(b => likedBy[b.id].size === 1).length, v => plural(v, 'groupe que personne d\'autre ne veut voir', 'groupes que personne d\'autre ne veut voir')],
    ['eclec', 'Éclectique', id => new Set(likes(id).flatMap(b => S.gk[b.id] || [])).size, v => plural(v, 'genre différent', 'genres différents')],
    ['bavard', 'Grande gueule', id => Object.values(ps[id].c || {}).reduce((n, a) => n + (Array.isArray(a) ? a.length : 0), 0), v => plural(v, 'commentaire')]
  ];
  const STT = { WZ: 'Soldat de la Warzone', RI: 'Émeutier du Riot', VA: 'Enfumé de la Valley', AB: "Plongeur de l'Abyss", AL: "Fidèle de l'Altar", FO: 'Forgeron de la Forge', TE: 'Moine du Temple', CR: 'Gardien de la Crypt' };
  for (const st in STT) T.push(['sc-' + st, STT[st], id => likes(id).filter(b => b.s === st).length, v => plural(v, 'envie sur la ' + ST[st], 'envies sur la ' + ST[st]), st]);
  const out = [];
  for (const [key, title, f, desc, st] of T) {
    let best = null, bv = 0;
    for (const id of ids) { const v = f(id); if (v > bv) { bv = v; best = id; } }
    if (best && (!st || bv >= 2)) out.push({ key, title, id: best, desc: desc(bv), st });
  }
  return out;
}

// ---------- Morceaux d'interface ----------
const stVars = s => `--c:${SC[s][0]};--ci:${SC[s][1]};--tb:${SC[s][0]}26`;
const tile = b => `<span class="tile" style="${stVars(b.s)}">${b.photo ? `<img src="${esc(b.photo)}" alt="" loading="lazy">` : esc(initials(b.n))}</span>`;
const av = (id, ps, cls) => `<span class="${cls || 'av'}" style="--c:${avColor(id)}">${esc(nameOf(ps[id]).slice(0, 1).toUpperCase())}</span>`;
const avStack = (ids, ps, max) => `<span class="avs">${ids.slice(0, max || 4).map(id => av(id, ps)).join('')}</span>`;
function nameList(ids, ps, max) {
  const n = ids.map(id => id === S.me ? 'toi' : nameOf(ps[id]));
  return n.slice(0, max).join(', ') + (n.length > max ? ' +' + (n.length - max) : '');
}
function header(title, meta, extra) {
  return `<header class="hd"><div class="hd-top"><div class="hd-title"><span class="gothic">Hellfest 2027</span><h1 class="disp">${title}</h1></div>${meta || ''}</div>${extra || ''}</header>`;
}
const meBtn = () => `<button class="round me" data-act="profile" aria-label="Mon profil">${esc((S.mine.pseudo || '?').slice(0, 1).toUpperCase())}</button>`;
function daySeg() {
  return `<div class="seg" role="tablist" aria-label="Jour">${DK.map(k => `<button role="tab" data-day="${k}" aria-selected="${k === S.day && !S.q}">${DAYS[k][2]} ${DAYS[k][1].split(' ')[0]}</button>`).join('')}</div>`;
}
function bandRow(b, ps, right, extra) {
  return `<div class="row"><button class="row-main" data-open="${b.id}"><span class="t disp">${fmt(b.a)}${S.q || S.tab === 'pourtoi' ? `<small>${DAYS[b.d][2]}</small>` : ''}</span>${tile(b)}<span class="mid"><span class="nm">${esc(b.n)}</span><span class="sub" style="${stVars(b.s)}"><span class="dot"></span>${ST[b.s]}${b.g ? ' · ' + esc(b.g) : ''}</span>${extra || ''}</span></button><span class="right">${right || ''}</span></div>`;
}
function linksHtml(b) {
  const q = encodeURIComponent(b.n), A = (u, l, c) => `<a href="${esc(u)}" target="_blank" rel="noopener"${c ? ` class="${c}"` : ''}>${l}</a>`;
  // sur téléphone, on ouvre directement l'appli Spotify (lecture complète avec le compte de chacun)
  const mobile = /iP(hone|ad|od)|Android/.test(navigator.userAgent);
  const pm = b.pl.match(/open\.spotify\.com\/(playlist|album|artist)\/([A-Za-z0-9]+)/);
  const plUrl = mobile && pm ? `spotify:${pm[1]}:${pm[2]}` : b.pl;
  let h = b.pl ? `<a href="${esc(plUrl)}"${mobile ? '' : ' target="_blank" rel="noopener"'} class="play">${I.play}Ouvrir dans Spotify</a>` : b.yt ? A(b.yt, I.play + 'Teaser', 'play') : A('https://open.spotify.com/search/' + q, I.play + 'Spotify', 'play');
  if (b.pl && b.yt) h += A(b.yt, 'YouTube');
  if (b.ma) h += A(b.ma, 'Metal Archives');
  if (b.wiki) h += A(b.wiki, 'Wikipédia');
  if (b.ig) h += A(b.ig, 'Instagram');
  return `<div class="links">${h}</div>`;
}
const bioHtml = b => b.bio ? `<p class="bio">${esc(b.bio)}</p>` : `<p class="bio none">Présentation à venir.</p>`;
function hero(b, back) {
  const meta = [esc(b.g), esc(b.country), `set de ${b.t1 - b.t0} min`].filter(Boolean).join(' · ');
  return `<div class="hero" style="${stVars(b.s)}">${b.photo ? `<img src="${esc(b.photo)}" alt="">` : `<span class="big-ini disp">${esc(initials(b.n).slice(0, 1))}</span>`}${back ? `<button class="back" data-act="close" aria-label="Retour">${I.back}</button>` : ''}<div class="hero-in"><span class="stage-tag">${DAYS[b.d][0]} ${fmt(b.a)} – ${fmt(b.b)} · ${ST[b.s]}</span><h2 class="disp">${esc(b.n)}</h2><span class="g">${meta}</span></div></div>`;
}
function tabbar() {
  const t = [['decouvrir', 'Découvrir'], ['programme', 'Programme'], ['barometre', 'Tendances'], ['pourtoi', 'Pour toi']];
  return `<nav class="tabbar" aria-label="Navigation">${t.map(([k, l]) => `<button data-tab="${k}"${S.tab === k ? ' aria-current="page"' : ''}>${I.tabs[k]}${l}</button>`).join('')}</nav>`;
}
function pickerHtml(first) {
  const sel = new Set(Array.isArray(S.mine.g) ? S.mine.g : []);
  return `<div class="card" style="margin-top:8px"><div class="card-body"><h2 class="disp" style="font-size:30px">Tes genres</h2><p class="bio">Ce que tu aimes écouter : ces groupes passeront en premier dans Découvrir, et Pour toi t'en suggérera.</p>
  <div class="gpick" id="gpick">${PICK.map(([l], i) => `<button class="chip" data-g="${i}" aria-pressed="${sel.has(i)}">${esc(l)}</button>`).join('')}</div>
  <div style="display:flex;justify-content:flex-end;gap:10px;align-items:center"><button class="link" data-act="gskip">${first ? 'Plus tard' : 'Annuler'}</button><button class="btn" data-act="gok">Valider</button></div></div></div>`;
}

// ---------- Partage, réactions, invites ----------
const REACT = ['🤘', '🔥', '😂', '👎'];
function share(text, bid) {
  const url = APP_URL + '#g=' + bid;
  if (navigator.share) navigator.share({ text, url }).catch(() => {});
  else window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank');
}
const INV = { s: ['Vends-le aux autres en une phrase.', 'Le morceau qu\'il ne faut pas rater ?'], n: ['Exécution publique : pourquoi non ?'], m: ["Qu'est-ce qui te ferait changer d'avis ?"] };
const invite = (bid, k) => { const l = INV[k]; if (!l) return ''; let h = 0; for (const c of bid) h = (h * 31 + c.charCodeAt(0)) >>> 0; return l[h % l.length]; };

// ---------- Sondages ----------
function polls(ps) {
  const out = [];
  for (const id in ps) { const p = ps[id]; if (p && Array.isArray(p.polls)) for (const q of p.polls) if (q && typeof q.q === 'string' && Array.isArray(q.o) && q.o.length >= 2) out.push({ key: id + ':' + q.id, by: id, id: q.id, q: q.q, o: q.o.slice(0, 4).map(String), at: +q.at || 0, b: typeof q.b === 'string' ? q.b : '' }); }
  for (const pl of out) { pl.votes = pl.o.map(() => []); for (const id in ps) { const a = ps[id] && ps[id].pa && ps[id].pa[pl.key]; if (Number.isInteger(a) && pl.votes[a]) pl.votes[a].push(id); } }
  return out.sort((a, b) => b.at - a.at);
}
function pollHtml(pl, ps) {
  const tot = pl.votes.reduce((n, v) => n + v.length, 0), mine = S.mine.pa && S.mine.pa[pl.key];
  return `<div class="poll"><div class="ch"><b>${esc(pl.by === S.me ? 'Toi' : nameOf(ps[pl.by]))}</b> demande${pl.by === S.me ? `<button class="link" data-pdel="${esc(pl.id)}" style="padding:0;margin-left:auto">Supprimer</button>` : ''}</div><p class="pq">${esc(pl.q)}</p>${pl.o.map((o, i) => { const n = pl.votes[i].length, pct = tot ? Math.round(n / tot * 100) : 0; return `<button class="popt" data-pvote="${esc(pl.key)}|${i}" aria-pressed="${mine === i}"><span class="pbar" style="width:${pct}%"></span><span class="pl">${esc(o)}</span><span class="pn">${n ? avStack(pl.votes[i], ps, 3) : ''}${n ? pct + ' %' : ''}</span></button>`; }).join('')}<span style="font-size:11.5px;color:var(--mute)">${plural(tot, 'vote')}</span></div>`;
}
function pollForm(pre) {
  const o = (pre && pre.o) || ['', ''];
  return `<div class="poll pform"><input class="field" id="pq" maxlength="100" placeholder="Ta question (ex. Gojira ou Mastodon ?)" value="${esc((pre && pre.q) || '')}">${[0, 1, 2, 3].map(i => `<input class="field" id="po${i}" maxlength="60" placeholder="Choix ${i + 1}${i > 1 ? ' (facultatif)' : ''}" value="${esc(o[i] || '')}">`).join('')}<div style="display:flex;justify-content:flex-end;gap:10px"><button class="link" data-act="poll-cancel">Annuler</button><button class="btn" data-act="poll-send">Publier</button></div></div>`;
}
function pollsSection(ps) {
  const pl = polls(ps);
  return `<section style="display:flex;flex-direction:column;gap:8px;margin-top:18px"><div style="display:flex;justify-content:space-between;align-items:center;margin:0 20px"><h2 class="disp" style="font-size:19px;letter-spacing:.03em">Les sondages</h2>${S.pollNew ? '' : `<button class="chip" data-act="poll-new">+ Lancer un sondage</button>`}</div>
  <div style="display:flex;flex-direction:column;gap:10px;margin:0 20px">${S.pollNew ? pollForm(S.pollNew) : ''}${pl.length ? (S.pollAll ? pl : pl.slice(0, 3)).map(x => pollHtml(x, ps)).join('') : (S.pollNew ? '' : `<p class="bio" style="font-size:13.5px;color:var(--dim)">Un clash à trancher, une question à la bande ? Lance un sondage.</p>`)}</div>${pl.length > 3 ? `<button class="link" data-act="poll-all" style="align-self:center">${S.pollAll ? 'Moins' : 'Voir tous les sondages (' + pl.length + ')'}</button>` : ''}</section>`;
}

// ---------- Quoi de neuf ----------
function feed(ps) {
  const it = [];
  for (const id in ps) {
    if (id === S.me) continue;
    const p = ps[id]; if (!p) continue;
    for (const [bid, arr] of Object.entries(p.c || {})) if (S.by[bid] && Array.isArray(arr)) for (const m of arr) if (m && typeof m.t === 'string' && m.at) it.push({ at: +m.at, id, kind: m.re ? 'r' : 'c', b: S.by[bid], t: m.t });
    const vt = p.vt && typeof p.vt === 'object' ? p.vt : {};
    for (const [bid, ts] of Object.entries(vt)) { const x = (p.v || {})[bid]; if (S.by[bid] && (x === 's' || x === 'y') && +ts) it.push({ at: +ts, id, kind: 'v', b: S.by[bid], x }); }
  }
  for (const pl of polls(ps)) if (pl.by !== S.me && pl.at) it.push({ at: pl.at, id: pl.by, kind: 'p', q: pl.q });
  it.sort((a, b) => b.at - a.at);
  const out = [];
  for (const e of it) {
    const last = out[out.length - 1];
    if (e.kind === 'v' && last && last.kind === 'v' && last.id === e.id && last.at - e.at < 3 * 3600e3) { last[e.x].push(e.b); continue; }
    if (e.kind === 'v') out.push({ kind: 'v', id: e.id, at: e.at, s: e.x === 's' ? [e.b] : [], y: e.x === 'y' ? [e.b] : [] });
    else out.push(e);
  }
  return out;
}
function feedHtml(ps) {
  const f = feed(ps); if (!f.length) return '';
  const ago = ms => { const m = Math.round((Date.now() - ms) / 60000); return m < 60 ? (m < 1 ? "à l'instant" : 'il y a ' + m + ' min') : m < 1440 ? 'il y a ' + Math.round(m / 60) + ' h' : 'il y a ' + plural(Math.round(m / 1440), 'jour'); };
  const nm = id => `<b>${esc(nameOf(ps[id]))}</b>`;
  const names = arr => esc(arr.slice(0, 3).map(b => b.n).join(', ')) + (arr.length > 3 ? '…' : '');
  const rows = (S.feedAll ? f.slice(0, 40) : f.slice(0, 5)).map(e => {
    const isNew = e.at > S.seenPrev, dot = isNew ? '<span class="newdot"></span>' : '';
    let txt, act;
    if (e.kind === 'v') { const parts = []; if (e.s.length) parts.push(plural(e.s.length, 'immanquable') + ' (' + names(e.s) + ')'); if (e.y.length) parts.push(plural(e.y.length, 'envie') + ' (' + names(e.y) + ')'); txt = `${nm(e.id)} a ajouté ${parts.join(' et ')}`; act = `data-friend="${e.id}"`; }
    else if (e.kind === 'p') { txt = `${nm(e.id)} a lancé un sondage : « ${esc(e.q)} »`; act = `data-act="goto-polls"`; }
    else { txt = `${nm(e.id)} ${e.kind === 'r' ? 'a répondu sur' : 'a commenté'} <b>${esc(e.b.n)}</b> : « ${esc(e.t.length > 90 ? e.t.slice(0, 90) + '…' : e.t)} »`; act = `data-open="${e.b.id}"`; }
    return `<button class="li feed" ${act}>${av(e.id, ps, 'avatar')}<span class="who" style="font-weight:500;font-size:13.5px">${txt}<small>${ago(e.at)}</small></span>${dot}</button>`;
  }).join('');
  return `<section style="display:flex;flex-direction:column;gap:8px;margin-top:8px"><h2 class="h2 disp">Quoi de neuf</h2><div class="box" style="margin:0 20px">${rows}</div>${f.length > 5 ? `<button class="link" data-act="feed-all" style="align-self:center">${S.feedAll ? 'Moins' : 'Voir plus'}</button>` : ''}</section>`;
}

// ---------- Écrans ----------
function viewDecouvrir(ps) {
  const left = triOrder().filter(b => !S.mine.v[b.id]);
  const done = S.bands.length - left.length;
  const li = lvl(done), cap = n => Math.min(n, S.bands.length), lo = cap(LV[li][0]), hi = LV[li + 1] ? cap(LV[li + 1][0]) : S.bands.length;
  const meta = `<span class="hd-meta"><b style="color:var(--gold)">${LV[li][1]}</b> · ${hi > lo && done < S.bands.length ? done + ' / ' + hi : done + ' notés'}</span>`;
  const bar = `<div class="prog"><span style="width:${(hi > lo ? (done - lo) / (hi - lo) * 100 : 100).toFixed(1)}%"></span></div>`;
  let h = header('Découvrir', meta, bar);
  if (S.editG) return h + pickerHtml(false);
  if (S.mine.g == null && done >= 10 && !ls.get('hf27-gask', false)) h += `<div class="card" style="margin:6px 16px 10px"><div class="card-body" style="gap:10px"><p class="bio" style="font-size:14px">Déjà ${done} groupes notés. Dis-moi tes genres préférés : les suivants te ressembleront plus.</p><div style="display:flex;gap:10px;justify-content:flex-end"><button class="link" data-act="gask-off">Plus tard</button><button class="btn" data-act="gedit">Choisir mes genres</button></div></div></div>`;
  if (S.invite && S.by[S.invite.id]) { const ib = S.by[S.invite.id]; h += `<div class="card invite" style="margin:6px 16px 10px"><div class="card-body" style="gap:8px"><p class="bio" style="font-size:14px"><b>${esc(ib.n)}</b> · ${LBL[S.invite.k]}</p><p class="disp" style="font-size:20px;color:var(--gold)">${esc(invite(ib.id, S.invite.k))}</p><div class="cform"><textarea class="field" id="icmt" maxlength="500" rows="1" placeholder="Ton commentaire"></textarea><button class="btn" data-csend="${ib.id}" data-src="inv">Envoyer</button></div><div style="display:flex;justify-content:space-between"><button class="link" data-act="inv-never" style="padding:2px 0">Ne plus proposer</button><button class="link" data-act="inv-off" style="padding:2px 0">Passer</button></div></div></div>`; }
  if (S.celebrate) { const L = LV[S.celebrate], nx = LV[S.celebrate + 1]; h += `<div class="card lvlup" style="margin:6px 16px 10px"><div class="card-body" style="gap:8px;align-items:center;text-align:center"><span class="gothic" style="font-size:20px">Palier atteint</span><span class="disp" style="font-size:34px;color:var(--gold)">${L[1]}</span><p class="bio" style="font-size:14px">${L[0]} groupes notés.${nx ? ` Prochain palier à ${Math.min(nx[0], S.bands.length)} : ${nx[1]}.` : ' Respect.'} Ton palier apparaît dans Tendances.</p><button class="link" data-act="lvl-off" style="color:var(--red-hi)">Continuer</button></div></div>`; }
  if (!ls.get('hf27-vtip', false)) h += `<div class="card tip" style="margin:6px 16px 10px"><div class="card-body" style="gap:8px"><p class="bio" style="font-size:14px"><b>Comment voter ?</b> Chacun fait à sa façon. Une idée si tu hésites :</p><p class="bio" style="font-size:13.5px;color:var(--dim)"><b style="color:var(--ink)">Non</b> : tu n'iras pas · <b style="color:var(--ink)">Bof</b> : tu peux y aller pour accompagner · <b style="color:var(--ink)">Envie</b> : tu aimes bien · <b style="color:var(--ink)">Immanquable</b> : tu ne le rates pas</p><div style="display:flex;justify-content:flex-end"><button class="link" data-act="vtip-off" style="padding:4px 0;color:var(--red-hi)">Compris</button></div></div></div>`;
  let cur = left.find(b => !S.skipped.has(b.id));
  if (!cur && left.length) { S.skipped.clear(); cur = left[0]; }
  if (!cur) return h + `<p class="empty">Tu as tout noté. Va voir Tendances et Pour toi.</p>`;
  const w = whoFor(cur, ps), go = [...w.s, ...w.y].filter(id => id !== S.me);
  const canListen = /open\.spotify\.com\/(playlist|album|artist)\//.test(cur.pl);
  h += `<article class="card swcard" data-sw="${cur.id}" data-swk="card"><span class="stamp y">Envie</span><span class="stamp n">Non</span>${canListen ? `<button class="listen" data-listen="${cur.id}" aria-label="Écouter ${esc(cur.n)}">${I.play}${S.listen === cur.id ? 'En écoute' : 'Écouter'}</button>` : ''}${hero(cur)}<div class="card-body">${bioHtml(cur)}<div style="display:flex;gap:10px;align-items:center;justify-content:space-between">${linksHtml(cur).replace('class="links"', 'class="links" style="flex:1"')}</div>${go.length ? `<div style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--dim);font-weight:600">${avStack(go, ps)}${esc(nameList(go, ps, 3))} ${go.length > 1 ? 'y vont' : 'y va'}</div>` : ''}</div></article>`;
  h += `<div class="votebar" data-id="${cur.id}"><button class="vb" data-tri="n"><span>${I.x}</span>Non</button><button class="vb" data-tri="m"><span>${I.minus}</span>Bof</button><button class="vb y" data-tri="y"><span>${I.heartBig}</span>Envie</button><button class="vb s" data-tri="s"><span>${I.starBig}</span>Immanquable</button></div>`;
  h += `<div style="display:flex;justify-content:center;gap:16px;margin-top:4px">${S.hist.length ? `<button class="link" data-act="undo">Annuler le dernier</button>` : ''}<button class="link" data-skip="${cur.id}">Passer pour l'instant</button><button class="link" data-act="gedit">Mes genres</button></div>`;
  if (done < 3) h += `<p class="hint">Astuce : glisse la carte à droite pour Envie, à gauche pour Non.</p>`;
  return h;
}

function viewProgramme(ps) {
  const acts = `<div class="hd-actions">${meBtn()}</div>`;
  let extra = `<div class="search">${I.search}<input id="q" type="search" placeholder="Chercher un groupe ou un genre" value="${esc(S.q)}" autocomplete="off" aria-label="Chercher un groupe">${S.q ? `<button class="link" data-act="search-off" style="padding:6px" aria-label="Effacer">${I.xs}</button>` : ''}</div>`;
  if (S.plan) extra += `<div class="seg"><button data-view="liste" aria-selected="${S.view === 'liste'}">Liste</button><button data-view="plan" aria-selected="${S.view === 'plan'}">Plan de la bande</button></div>`;
  extra += daySeg();
  if (S.view !== 'plan') {
    extra += `<div class="chips">${[['', 'Tous'], ['todo', 'À noter'], ['mine', 'Mes choix']].map(([k, l]) => `<button class="chip" data-filter="${k}" aria-pressed="${S.filter === k}">${l}</button>`).join('')}<span style="width:1px;background:var(--line);flex:none"></span><button class="chip${S.stage ? ' st' : ''}" ${S.stage ? `style="${stVars(S.stage)}" ` : ''}data-act="stages" aria-pressed="${!!S.stage}" aria-expanded="${!!S.showStages}">${S.stage ? ST[S.stage] : 'Scènes'} ${S.showStages ? '▴' : '▾'}</button></div>`;
    if (S.showStages) extra += `<div class="chips wrap"><button class="chip" data-stage="" aria-pressed="${!S.stage}">Toutes</button>${STO.map(s => `<button class="chip st" style="${stVars(s)}" data-stage="${s}" aria-pressed="${S.stage === s}">${ST[s]}</button>`).join('')}</div>`;
  }
  let h = `<div class="sticky">` + header('Programme', acts, extra) + `</div><div id="content">`;
  h += S.view === 'plan' && S.plan ? planHtml(ps) : progList(ps);
  return h + '</div>';
}
function progList(ps) {
  const qq = slug(S.q);
  let list = S.bands.filter(b => (qq ? (b.id.includes(qq) || slug(b.g).includes(qq)) : b.d === S.day) && (!S.stage || b.s === S.stage));
  if (S.filter === 'todo') list = list.filter(b => !S.mine.v[b.id]);
  if (S.filter === 'mine') list = list.filter(b => S.mine.v[b.id] === 's' || S.mine.v[b.id] === 'y');
  if (!list.length) return `<p class="empty">${qq ? 'Aucun groupe trouvé.' : 'Aucun concert avec ces filtres.'}</p>`;
  let h = ls.get('hf27-swtip', 0) < 3 ? `<p class="hint" style="margin-top:10px">Glisse une ligne à droite pour Envie, à gauche pour Non.</p>` : '', sec = '';
  for (const b of list) {
    const s = qq ? DAYS[b.d][0] : fmtM(Math.floor(b.t0 / 60) * 60);
    if (s !== sec) { h += `<div class="sec disp">${s}</div>`; sec = s; }
    const w = whoFor(b, ps), n = [...w.s, ...w.y].filter(id => id !== S.me).length;
    const v = S.mine.v[b.id];
    const cl = v === 's' || v === 'y' ? clashes(b).filter(o => ['s', 'y'].includes(S.mine.v[o.id])) : [];
    const ex = cl.length ? `<span class="clash">${I.clash}Conflit avec ${esc(cl.map(o => o.n).join(', '))}</span>` : '';
    h += bandRow(b, ps, (n ? `<span class="pill">${plural(n, 'pote')}</span>` : '') + (v ? VMARK[v] : '<span class="vmark none" title="Pas encore noté"></span>'), ex).replace('<div class="row">', `<div class="row" data-sw="${b.id}" data-swk="row"><span class="swbg y">${I.heartS}Envie</span><span class="swbg n">Non${I.xs}</span>`);
  }
  return h;
}
function planHtml(ps) {
  const ids = Object.keys(ps);
  const list = S.bands.filter(b => b.d === S.day).map(b => ({ b, w: whoFor(b, ps) })).filter(r => goers(r.w) > 0).map(r => Object.assign(r, { sc: r.w.s.length * 3 + r.w.y.length * 2 }));
  if (!list.length) return `<p class="empty">Personne n'a encore mis Immanquable ou Envie sur un concert ce jour-là.</p>`;
  const slots = [];
  for (const r of list) { const s = slots.find(sl => sl.items.some(x => overlaps(x.b, r.b))); if (s) { s.items.push(r); s.t0 = Math.min(s.t0, r.b.t0); s.t1 = Math.max(s.t1, r.b.t1); } else slots.push({ items: [r], t0: r.b.t0, t1: r.b.t1 }); }
  slots.sort((a, b) => a.t0 - b.t0);
  return '<div style="height:12px"></div>' + slots.map(sl => {
    sl.items.sort((a, b) => b.sc - a.sc);
    const torn = [];
    for (const id of ids) { const picks = sl.items.filter(x => ['s', 'y'].includes(voteOf(ps[id], x.b.id))); if (picks.length > 1) torn.push(`<b>${esc(id === S.me ? 'Toi' : nameOf(ps[id]))}</b> : ` + picks.map(x => esc(x.b.n)).join(' / ')); }
    return `<div class="slot"><div class="shd">${fmtM(sl.t0)} – ${fmtM(sl.t1)}<span>${sl.items.length > 1 ? sl.items.length + ' concerts en même temps' : 'Pas de conflit'}</span></div>` +
      sl.items.map(x => `<button class="li" data-open="${x.b.id}"><span class="dot" style="${stVars(x.b.s)}"></span><span class="who">${esc(x.b.n)} <span style="color:var(--dim);font-weight:500;font-size:12.5px">${ST[x.b.s]} · ${fmt(x.b.a)}</span></span><span class="st y">${goers(x.w)}</span></button>`).join('') +
      (torn.length ? `<div class="torn">À trancher — ${torn.join('<br>')}</div>` : '') + '</div>';
  }).join('');
}

function viewBarometre(ps) {
  const ids = Object.keys(ps);
  clearTimeout(S.seenT); S.seenT = setTimeout(() => ls.set('hf27-seen', Date.now()), 3000);
  let h = `<div class="sticky">` + header('Tendances', `<span class="hd-meta">${plural(ids.length, 'pote')}</span>`, daySeg()) + `</div>` + notifCard() + feedHtml(ps);
  // teams du jour : des potes qui peuvent enchaîner au moins 3 concerts ensemble
  const ts = dayTeams(ps, S.day);
  h += `<section style="display:flex;flex-direction:column;gap:8px;margin-top:8px"><h2 class="h2 disp">Les teams du ${DAYS[S.day][0].toLowerCase()}</h2>`;
  if (ts.length) {
    h += `<div class="hscroll">` + ts.map(t => `<div class="tcard team-day"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px">${S.editTeam === t.key ? `<input id="tname" maxlength="40" value="${esc(t.name)}" aria-label="Nom de la team"><button class="link" data-tsave="${esc(t.key)}" style="padding:4px;color:var(--red-hi)">OK</button>` : `<span class="disp">${esc(t.name)}</span><button class="link" data-tedit="${esc(t.key)}" aria-label="Renommer la team" style="padding:4px">${I.pen}</button>`}</div><div style="display:flex;align-items:center;gap:8px">${avStack(t.members, ps, 6)}<span style="font-size:12.5px;color:var(--ink2);font-weight:600">${esc(nameList(t.members, ps, 4))}</span></div><span style="font-size:12.5px;color:var(--gold);font-weight:700">${t.chain.length} concerts d'affilée · ${fmt(t.chain[0].a)} – ${fmt(t.chain[t.chain.length - 1].b)}</span><div class="chain">${t.chain.map(b => `<button class="ch-it" data-open="${b.id}"><span>${fmt(b.a)}</span>${esc(b.n)}<i style="${stVars(b.s)}"></i></button>`).join('')}</div></div>`).join('') + `</div><p class="bio" style="margin:0 20px;font-size:12px;color:var(--mute)">Une team = au moins 2 potes qui peuvent enchaîner 3 concerts ou plus ensemble ce jour-là (horaires estimés).</p>`;
  } else h += `<p class="bio" style="margin:0 20px;font-size:13.5px;color:var(--dim)">Pas encore de team ce jour-là. Une team se forme quand au moins 2 potes peuvent enchaîner 3 concerts ou plus ensemble.</p>`;
  h += `</section>`;
  h += pollsSection(ps);
  // podium
  const pod = podium(ps);
  h += `<section style="display:flex;flex-direction:column;gap:8px;margin-top:18px"><h2 class="h2 disp">Le podium</h2>`;
  const podCard = t => `<button class="tcard pod" data-friend="${t.id}"${t.st ? ` style="${stVars(t.st)};border-color:var(--c)"` : ''}>`;
  h += pod.length ? `<div class="hscroll">${pod.filter(t => !t.st).map(t => `${podCard(t)}<span class="disp">${esc(t.title)}</span><span style="display:flex;align-items:center;gap:8px">${av(t.id, ps, 'avatar')}<b style="font-size:14.5px">${esc(t.id === S.me ? 'Toi' : nameOf(ps[t.id]))}</b></span><span style="font-size:12.5px;color:var(--dim)">${esc(t.desc)}</span></button>`).join('')}</div>${pod.some(t => t.st) ? `<h2 class="h2 disp" style="margin-top:10px">Les scènes</h2><div class="hscroll">${pod.filter(t => t.st).map(t => `${podCard(t)}<span class="disp" style="color:var(--c)">${esc(t.title)}</span><span style="display:flex;align-items:center;gap:8px">${av(t.id, ps, 'avatar')}<b style="font-size:14.5px">${esc(t.id === S.me ? 'Toi' : nameOf(ps[t.id]))}</b></span><span style="font-size:12.5px;color:var(--dim)">${esc(t.desc)}</span></button>`).join('')}</div>` : ''}` : `<p class="bio" style="margin:0 20px;font-size:13.5px;color:var(--dim)">Les titres arrivent quand au moins deux personnes ont noté 10 groupes.</p>`;
  h += `</section>`;
  // qui va où
  let rows = S.bands.filter(b => b.d === S.day).map(b => ({ b, w: whoFor(b, ps) })).filter(r => r.w.s.length + r.w.y.length + r.w.m.length > 0);
  if (S.bfilter === 'teams') rows = rows.filter(r => goers(r.w) >= 2);
  rows.sort((a, b) => a.b.t0 - b.b.t0);
  const shown = new Set(rows.filter(r => goers(r.w) > 0).map(r => r.b.id));
  h += `<section style="margin-top:18px"><div style="display:flex;justify-content:space-between;align-items:center;margin:0 20px 4px;gap:8px"><h2 class="disp" style="font-size:19px;letter-spacing:.03em">Qui va où</h2><div class="chips"><button class="chip" data-bfilter="" aria-pressed="${!S.bfilter}">Tous</button><button class="chip" data-bfilter="teams" aria-pressed="${S.bfilter === 'teams'}">Teams possibles</button></div></div>`;
  if (!rows.length) h += `<p class="empty">Personne n'a encore voté pour les concerts de ce jour.</p>`;
  for (const r of rows) {
    const g = [...r.w.s, ...r.w.y];
    const k = g.length ? clashes(r.b).filter(o => shown.has(o.id)).length : 0;
    let extra = '';
    if (g.length >= 2) extra += `<span class="team">${esc(concTeam(r.b))} · ${esc(nameList(g, ps, 3))}</span>`;
    if (k) extra += `<span class="why">En même temps que ${plural(k, 'autre concert choisi', 'autres concerts choisis')}</span>`;
    const right = `<span style="display:flex;flex-direction:column;align-items:flex-end;gap:3px"><b style="font-size:14px">${g.length} ${g.length > 1 ? 'y vont' : 'y va'}</b><span style="font-size:11.5px;color:var(--dim);font-weight:600">${r.w.m.length} bof</span></span>`;
    h += bandRow(r.b, ps, right, extra);
  }
  h += `</section>`;
  // la bande
  h += `<section style="margin-top:18px"><h2 class="h2 disp" style="margin-bottom:6px">La bande</h2><div class="box" style="margin:0 20px">${(isAdmin() ? Object.keys(Object.assign({}, S.all, { [S.me]: 1 })) : ids).map(id => { const p = id === S.me ? S.mine : S.all[id]; const n = S.bands.filter(b => voteOf(p, b.id)).length; const d = p && Array.isArray(p.days) && p.days.length < 4 ? (p.days.length ? DK.filter(k => p.days.includes(k)).map(k => DAYS[k][2]).join(', ') : 'aucun jour') : 'tous les jours'; const adm = isAdmin() && id !== S.me ? (S.excluded && S.excluded.has(id) ? `<button class="link" data-act="include" data-id="${id}" style="padding:4px;color:var(--gold)">Réintégrer</button>` : `<button class="link" data-act="exclude" data-id="${id}" style="padding:4px">Exclure</button>`) : ''; const tag = S.excluded && S.excluded.has(id) ? ' <small style="color:var(--mute)">(exclu)</small>' : !n && !(p && p.c && Object.keys(p.c).length) ? ' <small style="color:var(--mute)">(vide)</small>' : ''; return `<div class="li"><button class="li-main" data-friend="${id}">${av(id, { [id]: p }, 'avatar')}<span class="who">${esc(nameOf(p))}${id === S.me ? ' (toi)' : ''}${tag}<small class="lvl">${LV[lvl(nVotes(p))][1]}</small></span><span style="font-size:12px;color:var(--dim);text-align:right">${plural(n, 'noté')}<br>${d}</span></button>${adm}</div>`; }).join('')}</div></section>`;
  return h;
}

// « Max et Julie l'ont en Immanquable · Emeline en Envie »
function whyTxt(why) {
  const ls_ = arr => arr.length <= 2 ? arr.join(' et ') : arr.slice(0, 2).join(', ') + ' et ' + plural(arr.length - 2, 'autre');
  const sN = why.filter(w => w[0] === 's').map(w => w[1]), yN = why.filter(w => w[0] === 'y').map(w => w[1]);
  const out = [];
  if (sN.length) out.push(`${ls_(sN)} l'${sN.length > 1 ? 'ont' : 'a'} en Immanquable`);
  if (yN.length) out.push(sN.length ? `${ls_(yN)} en Envie` : `${ls_(yN)} ${yN.length > 1 ? 'en ont' : 'en a'} envie`);
  return out.join(' · ');
}
function viewPourtoi(ps) {
  let h = header('Pour toi', meBtn());
  const my = S.mine.v || {}, nMine = Object.keys(my).length, pk = prefKeys();
  if (S.editG) return h + pickerHtml(false);
  // tout le monde, toi en premier : un tap ouvre la carte
  const all = Object.keys(S.all).filter(id => !(S.excluded && S.excluded.has(id)) && nVotes(S.all[id])).map(id => ({ id, p: S.all[id], a: affinity(my, (S.all[id] && S.all[id].v) || {}) })).sort((x, y) => (y.a ? y.a.pct : -1) - (x.a ? x.a.pct : -1) || nameOf(x.p).localeCompare(nameOf(y.p)));
  const bubble = (id, p, ring, label, sub) => `<button class="friend" data-friend="${id}"><span class="ring" style="--rc:${ring}"><span class="avatar" style="width:42px;height:42px;font-size:15px;--c:${avColor(id)}">${esc(nameOf(p).slice(0, 1).toUpperCase())}</span></span>${esc(label)}<b>${sub}</b></button>`;
  h += `<section style="display:flex;flex-direction:column;gap:10px;margin-top:8px"><h2 class="h2 disp">Les cartes</h2><div class="hscroll">${S.me ? bubble(S.me, S.mine, 'var(--gold)', 'Toi', esc(LV[lvl(nVotes(S.mine))][1])) : ''}${all.map(f => bubble(f.id, f.p, f.a ? (f.a.pct >= 80 ? '#C8102E' : '#4A3A3A') : '#2E2525', nameOf(f.p), f.a ? f.a.pct + ' %' : '—')).join('')}</div><p class="bio" style="margin:0 20px;font-size:12px;color:var(--mute)">Le pourcentage, c'est ton affinité avec chacun (5 concerts notés en commun minimum).</p></section>`;
  if (nMine < 5 && !pk.size) return h + `<p class="empty">Note au moins 5 concerts dans Découvrir, ou choisis tes genres, pour avoir des suggestions.</p><p style="text-align:center"><button class="btn" data-act="gedit">Choisir mes genres</button></p>`;
  const friends = Object.keys(S.all).map(id => ({ id, p: S.all[id], a: affinity(my, (S.all[id] && S.all[id].v) || {}) })).filter(f => f.a).sort((x, y) => y.a.pct - x.a.pct);
  const unr = S.bands.filter(b => !my[b.id]);
  const heart = b => `<button class="heart" data-quick="${b.id}" aria-label="Envie de voir ${esc(b.n)}" aria-pressed="false">${I.heartLine}</button>`;
  const bySim = unr.map(b => { let sc = 0; const why = []; for (const f of friends) { const x = voteOf(f.p, b.id); if (x === 's' || x === 'y') { sc += (f.a.pct / 100) * VAL[x]; why.push([x, nameOf(f.p)]); } } return { b, sc, why }; }).filter(r => r.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 10);
  h += `<section style="margin-top:18px"><h2 class="h2 disp" style="margin-bottom:4px">Conseillés par tes potes</h2>`;
  h += bySim.length ? bySim.map(r => bandRow(r.b, S.all, heart(r.b), `<span class="why">${esc(whyTxt(r.why))}</span>`)).join('') : `<p class="bio" style="margin:0 20px;font-size:13.5px;color:var(--dim)">Ça viendra quand tes potes auront noté.</p>`;
  h += `</section>`;
  const liked = {}; for (const k of pk) liked[k] = 2;
  for (const id in my) if (my[id] === 's' || my[id] === 'y') for (const k of (S.gk[id] || [])) liked[k] = (liked[k] || 0) + (my[id] === 's' ? 2 : 1);
  const disliked = {}; for (const id in my) if (my[id] === 'n') for (const k of (S.gk[id] || [])) disliked[k] = (disliked[k] || 0) + 1;
  const simIds = new Set(bySim.map(r => r.b.id));
  const byG = unr.filter(b => !simIds.has(b.id)).map(b => { const ks = (S.gk[b.id] || []).filter(k => liked[k]); const sc = ks.reduce((s, k) => s + liked[k] - 0.5 * (disliked[k] || 0), 0); return { b, sc, ks }; }).filter(r => r.sc > 0).sort((a, b) => b.sc - a.sc || (b.b.pop - a.b.pop) || (b.b.t1 - b.b.t0) - (a.b.t1 - a.b.t0)).slice(0, 10);
  h += `<section style="margin-top:18px"><h2 class="h2 disp" style="margin-bottom:4px">Dans tes genres, pas encore notés</h2>`;
  h += byG.length ? byG.map(r => bandRow(r.b, S.all, heart(r.b), `<span class="why">Tu aimes ${esc(r.ks.slice(0, 2).map(k => GENRES.find(g => g[0] === k)[1]).join(' et '))}</span>`)).join('') : `<p class="bio" style="margin:0 20px;font-size:13.5px;color:var(--dim)">Mets des Envie et des Immanquable pour que je repère tes genres.</p>`;
  h += `<p style="text-align:center"><button class="link" data-act="gedit">Modifier mes genres</button></p></section>`;
  return h;
}

function embedHtml(b) {
  const m = b.pl.match(/open\.spotify\.com\/(playlist|album|artist)\/([A-Za-z0-9]+)/);
  if (m) return `<iframe class="embed" title="Setlist de ${esc(b.n)} sur Spotify" src="https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
  const y = b.yt.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (y) return `<iframe class="embed yt" title="Vidéo de ${esc(b.n)}" src="https://www.youtube-nocookie.com/embed/${y[1]}" loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  return '';
}
const myVoteHtml = b => { const v = S.mine.v[b.id]; return `<div class="myvote" role="radiogroup" aria-label="Mon avis" data-id="${b.id}">${['s', 'y', 'm', 'n'].map(k => `<button role="radio" data-v="${k}" aria-checked="${v === k}">${{ s: I.starS, y: I.heartS, m: I.minusS, n: I.xs }[k]}${LBL[k]}</button>`).join('')}</div>`; };
// partie fixe de la fiche (le lecteur Spotify ne doit pas être rechargé)
function sheetBand(ps) {
  const b = S.by[S.open]; if (!b) { S.open = null; return ''; }
  return `<div class="sheet" role="dialog" aria-label="${esc(b.n)}">${hero(b, true)}<div class="sheet-body">${linksHtml(b)}<div id="sd-vote">${myVoteHtml(b)}</div><button class="link" data-bshare="${b.id}" style="align-self:flex-start;padding:0;margin-top:-6px">Partager ce groupe dans WhatsApp</button>${bioHtml(b)}${embedHtml(b)}<div id="sd-rest" style="display:flex;flex-direction:column;gap:16px">${sheetRest(b, ps)}</div></div></div>`;
}
function sheetRest(b, ps) {
  const w = whoFor(b, ps), c = clashes(b);
  let h = '';
  const list = [...w.s.map(id => [id, 's']), ...w.y.map(id => [id, 'y']), ...w.m.map(id => [id, 'm']), ...w.n.map(id => [id, 'n'])];
  h += `<section style="display:flex;flex-direction:column;gap:8px"><h3 class="h3 disp">Qui y va <small>· ${goers(w)}</small></h3>`;
  h += list.length || w.a.length ? `<div class="box">${list.map(([id, x]) => `<button class="li" data-friend="${id}">${av(id, ps, 'avatar')}<span class="who">${esc(nameOf(ps[id]))}${id === S.me ? ' (toi)' : ''}</span><span class="st ${x}">${LBL[x]}</span></button>`).join('')}${w.a.map(([id, x]) => `<div class="li">${av(id, ps, 'avatar')}<span class="who">${esc(nameOf(ps[id]))}</span><span class="st a">${LBL[x]} · absent ce jour</span></div>`).join('')}</div>` : `<p class="bio none">Personne n'a encore donné son avis.</p>`;
  h += `</section>`;
  h += `<section style="display:flex;flex-direction:column;gap:8px"><h3 class="h3 disp">En même temps <small>· ${c.length} · horaires estimés</small></h3>`;
  if (c.length) h += `<button class="link" data-pclash="${b.id}" style="align-self:flex-start;padding:0">Hésitation ? Lancer un sondage sur ce créneau</button>`;
  h += c.length ? `<div class="box">${c.map(o => { const mv = S.mine.v[o.id]; return `<button class="li" data-open="${o.id}"><span class="dot" style="${stVars(o.s)}"></span><span class="who">${esc(o.n)}</span>${mv ? VMARK[mv] : ''}<span style="font-size:12.5px;color:var(--dim)">${ST[o.s]} · ${fmt(o.a)}</span></button>`; }).join('')}</div>` : `<p class="bio none">Aucun autre concert.</p>`;
  h += `</section>`;
  const cs = [];
  for (const id in ps) { const p = ps[id]; const arr = p && p.c && Array.isArray(p.c[b.id]) ? p.c[b.id] : []; arr.forEach((m, i) => { if (m && typeof m.t === 'string') cs.push({ id, i, t: m.t, at: +m.at || 0, re: typeof m.re === 'string' ? m.re : '', k: id + ':' + (+m.at || 0) }); }); }
  cs.sort((a, b) => a.at - b.at);
  const reacts = {};
  for (const pid in ps) { const r = ps[pid] && ps[pid].r; if (r && typeof r === 'object') for (const [k, e] of Object.entries(r)) if (REACT.includes(e)) { reacts[k] = reacts[k] || {}; (reacts[k][e] = reacts[k][e] || []).push(pid); } }
  const keys = new Set(cs.map(m => m.k));
  const kids = {}; for (const m of cs) if (m.re && keys.has(m.re)) (kids[m.re] = kids[m.re] || []).push(m);
  const roots = cs.filter(m => !(m.re && keys.has(m.re)));
  const when = ms => ms ? new Date(ms).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ' ' + new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
  h += `<section style="display:flex;flex-direction:column;gap:8px"><h3 class="h3 disp">Commentaires <small>· ${cs.length}</small></h3>`;
  const one = (m, reply) => { const rx = reacts[m.k] || {}; return `<div class="cmt${reply ? ' reply' : ''}"><div class="ch"><b>${esc(nameOf(ps[m.id]))}</b><span>${esc(when(m.at))}</span>${m.id === S.me ? `<button class="link" data-cdel="${b.id}|${m.i}" style="padding:0;margin-left:auto">Supprimer</button>` : ''}</div><p>${esc(m.t)}</p><div class="cact">${REACT.map(e => { const w = rx[e] || []; return `<button class="react" data-react="${esc(m.k)}|${e}" aria-pressed="${w.includes(S.me)}"${w.length ? ` title="${esc(w.map(x => nameOf(ps[x])).join(', '))}"` : ''}>${e}${w.length ? `<span>${w.length}</span>` : ''}</button>`; }).join('')}${reply ? '' : `<button class="link" data-reply="${esc(m.k)}">Répondre</button>`}<button class="link" data-cshare="${b.id}|${esc(m.k)}">Partager</button></div></div>` + (reply ? '' : (kids[m.k] || []).map(x => one(x, true)).join('')); };
  if (cs.length) h += `<div class="box">${roots.map(m => one(m, false)).join('')}</div>`;
  const rt = S.replyTo && cs.find(m => m.k === S.replyTo);
  const ph = rt ? 'Répondre à ' + nameOf(ps[rt.id]) + '…' : invite(b.id, S.mine.v[b.id]) || 'Un avis, un souvenir de concert…';
  h += `${rt ? `<div class="replying">Réponse à <b>${esc(nameOf(ps[rt.id]))}</b><button class="link" data-act="reply-off" style="padding:0 0 0 10px">Annuler</button></div>` : ''}<div class="cform"><textarea class="field" id="cmt" maxlength="500" rows="2" placeholder="${esc(ph)}"></textarea><button class="btn" data-csend="${b.id}">Envoyer</button></div></section>`;
  return h;
}

function sheetFriend() {
  const id = S.friend, me = id === S.me, p = me ? S.mine : S.all[id];
  if (!p) { S.friend = null; return ''; }
  const ps = people(), v = p.v || {}, n = nVotes(p), li = lvl(n), L = LV[li];
  const bands = k => S.bands.filter(b => v[b.id] === k);
  const lst = arr => `<div class="box">${arr.map(b => `<button class="li" data-open="${b.id}"><span class="dot" style="${stVars(b.s)}"></span><span class="who">${esc(b.n)}</span><span style="font-size:12.5px;color:var(--dim)">${DAYS[b.d][2]} ${fmt(b.a)} · ${ST[b.s]}</span></button>`).join('')}</div>`;
  const a = me ? null : affinity(S.mine.v || {}, v);
  const common = me ? [] : S.bands.filter(b => ['s', 'y'].includes(v[b.id]) && ['s', 'y'].includes(S.mine.v[b.id]));
  const titles = podium(ps).filter(t => t.id === id);
  const ds = Array.isArray(p.days) && p.days.length < 4 ? (p.days.length ? DK.filter(k => p.days.includes(k)).map(k => DAYS[k][0]).join(', ') : 'aucun jour') : 'tous les jours';
  const cs = []; for (const [bid, arr] of Object.entries(p.c || {})) if (S.by[bid] && Array.isArray(arr)) for (const m of arr) if (m && typeof m.t === 'string') cs.push({ b: S.by[bid], t: m.t, at: +m.at || 0 });
  cs.sort((x, y) => y.at - x.at);
  const SS = bands('s'), Y = bands('y'), M = bands('m'), NN = bands('n');
  // statistiques de la carte
  const liked = [...SS.map(b => [b, 2]), ...Y.map(b => [b, 1])];
  const top = f => { const c = {}; for (const [b, w] of liked) for (const k of [].concat(f(b))) c[k] = (c[k] || 0) + w; const e = Object.entries(c).sort((x, y) => y[1] - x[1])[0]; return e ? e[0] : null; };
  const g = top(b => S.gk[b.id] || []), st = top(b => b.s), dy = top(b => b.d);
  const gName = g ? GENRES.find(x => x[0] === g)[1].replace(/^(le |la |l')/, '') : null;
  const dyN = dy ? liked.filter(([b]) => b.d === dy).length : 0;
  const cap = x => Math.min(x, S.bands.length), lo = cap(L[0]), hi = LV[li + 1] ? cap(LV[li + 1][0]) : S.bands.length;
  const tot = Math.max(1, n), seg = (k, c) => c ? `<span class="vs ${k}" style="flex:${c}"></span>` : '';
  const stat = (lbl, val, sub, style) => `<div class="stat"><span class="sl">${lbl}</span><b class="disp"${style ? ` style="${style}"` : ''}>${val || '—'}</b>${sub ? `<span class="ss">${sub}</span>` : ''}</div>`;
  // stats détaillées
  const lb = liked.map(x => x[0]), others = Object.keys(ps).filter(o => o !== id);
  const affs = others.map(o => [o, affinity(v, (ps[o] && ps[o].v) || {})]).filter(x => x[1]).sort((x, y) => y[1].pct - x[1].pct);
  const fH = m => Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : '');
  const hrs = DK.map(d => { const iv = lb.filter(b => b.d === d).map(b => [b.t0, b.t1]).sort((x, y) => x[0] - y[0]); let t = 0, a0 = -1, a1 = -1; for (const [x, y] of iv) { if (x > a1) { t += a1 - a0; a0 = x; a1 = y; } else a1 = Math.max(a1, y); } return [d, t + a1 - a0]; }).sort((x, y) => y[1] - x[1]);
  let clash = 0; for (let i = 0; i < lb.length; i++) for (let j = i + 1; j < lb.length; j++) if (overlaps(lb[i], lb[j])) clash++;
  const t0s = lb.map(b => b.t0).sort((x, y) => x - y), med = t0s.length ? t0s[Math.floor(t0s.length / 2)] : 0;
  const rythme = med < 17 * 60 ? 'Lève-tôt' : med >= 22 * 60 ? 'Couche-tard' : 'Plutôt soirée';
  const alone = b => !others.some(o => ['s', 'y'].includes(voteOf(ps[o], b.id)));
  const pep = SS.find(alone) || Y.find(alone);
  const cc = {}; for (const b of lb) { const c = String(b.country || '').split(/[\/,]/)[0].trim(); if (c) cc[c] = (cc[c] || 0) + 1; }
  const ctry = Object.entries(cc).sort((x, y) => y[1] - x[1])[0];
  const head = lb.filter(b => b.s === 'M1' || b.s === 'M2' || b.t1 - b.t0 >= 70).length, hp = lb.length ? Math.round(head / lb.length * 100) : 0;
  const pref = new Set((Array.isArray(p.g) ? p.g : []).flatMap(i => PICK[i] ? PICK[i][1] : []));
  const open_ = pref.size && lb.length ? Math.round(lb.filter(b => !(S.gk[b.id] || []).some(k => pref.has(k))).length / lb.length * 100) : null;
  const who = o => o === S.me ? 'toi' : esc(nameOf(ps[o]));
  const kv = [];
  if (affs.length) kv.push(['Âme sœur', `<button class="kvlink" data-friend="${affs[0][0]}">${who(affs[0][0])} · ${affs[0][1].pct} %</button>`]);
  if (affs.length > 1) { const z = affs[affs.length - 1]; kv.push(["À l'opposé", `<button class="kvlink" data-friend="${z[0]}">${who(z[0])} · ${z[1].pct} %</button>`]); }
  if (lb.length >= 3) {
    if (hrs[0][1] > 0) kv.push(['Grosse journée', `${fH(hrs[0][1])} de concerts le ${DAYS[hrs[0][0]][0].toLowerCase()}`]);
    kv.push(['Clashs à trancher', clash ? `${clash} <small>(horaires estimés)</small>` : 'aucun']);
    kv.push(['Rythme', `${rythme} · envies vers ${fmtM(med)}`]);
    if (pep) kv.push(['Sa pépite'.replace('Sa', me ? 'Ta' : 'Sa'), `<button class="kvlink" data-open="${pep.id}">${esc(pep.n)}</button>`]);
    if (ctry) kv.push(['Pays dominant', `${esc(ctry[0])} · ${plural(ctry[1], 'groupe')}`]);
    kv.push([hp >= 50 ? "Tête d'affiche" : 'Fond de tiroir', `${hp} % de grosses têtes`]);
    if (open_ != null) kv.push(["Ouverture d'esprit", `${open_} % hors de ses genres`.replace('ses', me ? 'tes' : 'ses')]);
  }
  if (M.length) kv.push(['Bof solidaire', plural(M.length, 'concert pour accompagner', 'concerts pour accompagner')]);
  const card = `<div class="pcard">
    <div class="pc-top">${av(id, { [id]: p }, 'avatar big')}<div style="flex:1;min-width:0"><span class="gothic" style="font-size:17px">Hellfest 2027</span><h1 class="disp" style="font-size:34px;line-height:1">${esc(nameOf(p))}</h1></div><button class="round" data-act="close" aria-label="Fermer">${I.xs}</button></div>
    <div class="pc-lvl"><div style="display:flex;justify-content:space-between;align-items:baseline"><b class="disp" style="font-size:22px;color:var(--gold)">${L[1]}</b><span style="font-size:12.5px;color:var(--dim);font-weight:600">${LV[li + 1] && n < S.bands.length ? n + ' / ' + hi + ' · prochain : ' + LV[li + 1][1] : plural(n, 'groupe noté', 'groupes notés')}</span></div><div class="prog"><span style="width:${(hi > lo ? (n - lo) / (hi - lo) * 100 : 100).toFixed(1)}%"></span></div></div>
    <div class="stats">${stat('Genre de prédilection', gName && esc(gName))}${stat('Scène préférée', st && ST[st], '', st ? `color:${SC[st][0]}` : '')}${stat('Jour le plus chargé', dy && DAYS[dy][0], dy ? plural(dyN, 'envie') : '')}${stat('Présent', Array.isArray(p.days) && p.days.length < 4 ? (p.days.length ? DK.filter(k => p.days.includes(k)).map(k => DAYS[k][2]).join(' · ') : 'Aucun jour') : 'Les 4 jours')}</div>
    ${kv.length ? `<div class="kv">${kv.map(([k, x]) => `<div><span>${k}</span><b>${x}</b></div>`).join('')}</div>` : ''}
    <div><div class="vbar">${seg('s', SS.length)}${seg('y', Y.length)}${seg('m', M.length)}${seg('n', NN.length)}</div><div class="vleg"><span><i class="s"></i>${SS.length} immanquables</span><span><i class="y"></i>${Y.length} envies</span><span><i class="m"></i>${M.length} bof</span><span><i class="n"></i>${NN.length} non</span></div></div>
    ${titles.length ? `<div class="chips wrap">${titles.map(t => `<span class="chip badge"${t.st ? ` style="${stVars(t.st)};color:var(--c);border-color:var(--c);background:transparent"` : ''}>${esc(t.title)}</span>`).join('')}</div>` : ''}
    ${a ? `<p class="bio" style="font-size:14px"><b>${a.pct} % d'affinité</b> avec toi, sur ${a.n} concerts notés en commun.</p>` : !me ? `<p class="bio" style="font-size:13.5px;color:var(--dim)">Pas encore assez de concerts notés en commun avec toi pour une affinité.</p>` : ''}
  </div>`;
  const fold = (key, title, arr, body) => `<details class="fold" data-fold="${key}"${S.fold.has(key) ? ' open' : ''}><summary><span class="h3 disp">${title} <small>· ${arr.length}</small></span><span class="fbtn">${arr.length ? (S.fold.has(key) ? 'Masquer' : 'Voir la liste') : ''}</span></summary>${arr.length ? (body || lst(arr)) : ''}</details>`;
  const P = me ? 'Tes' : 'Ses';
  return `<div class="sheet" role="dialog" aria-label="${esc(nameOf(p))}"><div class="sheet-body" style="padding-top:calc(16px + var(--safe-t))">
    ${card}
    ${common.length ? fold('common', 'Vos envies en commun', common) : ''}
    ${fold('s', P + ' immanquables', SS)}
    ${fold('y', P + ' envies', Y)}
    ${fold('m', P + ' bof', M)}
    ${fold('n', P + ' non', NN)}
    ${cs.length ? fold('c', P + ' commentaires', cs, `<div class="box">${cs.map(m => `<button class="cmt" data-open="${m.b.id}" style="display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line);color:inherit;font:inherit"><div class="ch"><b>${esc(m.b.n)}</b></div><p>${esc(m.t)}</p></button>`).join('')}</div>`) : ''}
  </div></div>`;
}
function sheetProfile() {
  const ds = Array.isArray(S.mine.days) ? S.mine.days : DK;
  const link = APP_URL + '#t=' + S.token;
  return `<div class="sheet" role="dialog" aria-label="Mon profil"><header class="hd"><div class="hd-top"><div class="hd-title"><span class="gothic">Hellfest 2027</span><h1 class="disp">Mon profil</h1></div><button class="round" data-act="close" aria-label="Fermer">${I.xs}</button></div></header>
  <div class="sheet-body">
    <button class="btn ghost" data-friend="${S.me || ''}" style="align-self:stretch;display:flex;justify-content:space-between;align-items:center"><span>Ma carte de festivalier</span><span style="color:var(--gold)">${LV[lvl(nVotes(S.mine))][1]} ›</span></button>
    <label style="display:flex;flex-direction:column;gap:6px"><span class="h3 disp">Mon prénom</span><input class="field" id="pseudo" maxlength="24" value="${esc(S.mine.pseudo)}" autocomplete="nickname"></label>
    <div style="display:flex;flex-direction:column;gap:8px"><span class="h3 disp">Mes jours au Hellfest</span><div class="chips">${DK.map(k => `<button class="chip" data-myday="${k}" aria-pressed="${ds.includes(k)}">${DAYS[k][0]}</button>`).join('')}</div><p class="bio" style="font-size:13px;color:var(--dim)">Absent un jour ? Ton avis reste visible, mais tu ne comptes pas dans les teams de ce jour-là.</p></div>
    <div style="display:flex;flex-direction:column;gap:8px"><span class="h3 disp">Mes genres</span><p class="bio" style="font-size:14px">${(S.mine.g || []).length ? esc(PICK.filter((x, i) => S.mine.g.includes(i)).map(x => x[0]).join(', ')) : 'Aucun choisi'}</p><button class="btn ghost" data-act="gedit-profile" style="align-self:flex-start">Modifier mes genres</button></div>
    <div style="display:flex;flex-direction:column;gap:8px"><span class="h3 disp">Changer de téléphone</span><p class="bio" style="font-size:13.5px;color:var(--dim)">Ce lien ouvre ton profil sur un autre téléphone ou ordinateur. Il est à toi seul, ne le poste pas dans le groupe.</p><button class="btn ghost" data-act="copylink" data-link="${esc(link)}" style="align-self:flex-start">Copier mon lien perso</button>${recoverHtml()}</div>
    ${notifSection()}
    <p class="bio" style="font-size:12.5px;color:var(--mute);margin-top:24px">L'affiche est officielle, les horaires sont estimés en attendant le running order. Présentations rédigées par Claude.</p>
    <button class="link" data-act="delete-me" style="align-self:flex-start;padding:4px 0;font-size:12px;color:var(--mute)">Supprimer mon profil</button>
  </div></div>`;
}

function gateHtml() {
  return `<div class="gate"><span class="gothic" style="font-size:30px">Hellfest 2027</span><h1 class="disp">Le baromètre</h1><p>Qui va voir quoi, entre potes. Entre le code partagé dans le groupe WhatsApp.</p>
  <input class="field" id="gcode" autocomplete="off" autocapitalize="characters" placeholder="Code d'accès" aria-label="Code d'accès"><p class="err" id="gerr">${esc(S.gateErr)}</p><button class="btn" data-act="gok-code">Entrer</button></div>`;
}
function nameHtml() {
  return `<div class="gate"><span class="gothic" style="font-size:30px">Hellfest 2027</span><h1 class="disp">Ton prénom</h1><p>C'est ce que tes potes verront à côté de tes votes.</p><p style="font-size:14px;color:var(--dim)">L'affiche est officielle. Les horaires sont estimés en attendant le running order : les conflits entre concerts sont donc provisoires.</p>
  <input class="field" id="fname" maxlength="24" autocomplete="nickname" placeholder="ex. Max" value="${esc(S.mine.pseudo)}" aria-label="Ton prénom"><button class="btn" data-act="name-ok">C'est parti</button>
  ${isIOS && !standalone() ? `<p class="bio" style="font-size:13px;color:var(--gold)">Sur iPhone, installe d'abord l'appli (Partager > Sur l'écran d'accueil) et vote depuis l'icône : Safari et l'icône ne partagent pas tes votes.</p>` : ''}
  ${recoverHtml()}</div>`;
}
function recoverHtml() {
  return `<details class="recover"><summary>J'ai déjà un profil</summary><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px"><span class="bio" style="font-size:13.5px;color:var(--dim)">Sur ton ancien téléphone (ou dans Safari) : Mon profil > Copier mon lien perso, puis colle-le ici.</span><div class="cform"><input class="field" id="rlink" placeholder="Colle ton lien perso" autocomplete="off" aria-label="Lien perso"><button class="btn ghost" data-act="recover">Récupérer</button></div></div></details>`;
}
async function deleteMe() {
  if (!confirm('Supprimer ton profil, tes votes et tes commentaires ? Ça ne peut pas être annulé.')) return;
  try {
    await apiPost({ api: 'save', json: JSON.stringify({ pseudo: '', v: {}, c: {}, merged: true, at: Date.now() }) });
    try { const OS = await Promise.race([loadOneSignal(), new Promise((_, r) => setTimeout(r, 3000))]); await OS.logout(); } catch (e) {}
    ['hf27-token', 'hf27-mine', 'hf27-me', 'hf27-dirty'].forEach(k => ls.del(k));
    location.reload();
  } catch (e) { toast('Pas de réseau, réessaie plus tard'); }
}
// fusionne le profil courant dans celui du lien perso, puis vide l'ancien
async function recover(raw) {
  const m = String(raw || '').match(/(?:t=)?([A-Za-z0-9]{20,64})\s*$/);
  if (!m) { toast('Lien perso non reconnu'); return; }
  const tok = m[1];
  if (tok === S.token) { toast("C'est déjà ce profil"); return; }
  const old = JSON.parse(JSON.stringify(S.mine)), oldTok = S.token;
  try {
    const hadData = Object.keys(old.v || {}).length || Object.keys(old.c || {}).length;
    if (hadData) await apiPost({ api: 'save', token: oldTok, json: JSON.stringify({ pseudo: '', v: {}, c: {}, merged: true, at: Date.now() }) });
    S.token = tok; ls.set('hf27-token', tok); S.dirty = false; ls.set('hf27-dirty', false);
    S.mine = { pseudo: '', v: {}, g: null, days: null, c: {} };
    setAll(await apiGet('all'));
    S.mine.v = Object.assign({}, S.mine.v, old.v || {});
    for (const [id, arr] of Object.entries(old.c || {})) S.mine.c[id] = [...(S.mine.c[id] || []), ...arr];
    if (!S.mine.pseudo) S.mine.pseudo = old.pseudo || '';
    if (S.mine.g == null) S.mine.g = old.g; if (!S.mine.days) S.mine.days = old.days;
    S.profile = false; queueSave(); nSync(); render(); toast('Profil récupéré');
  } catch (e) { toast('Échec, vérifie le lien et ta connexion'); }
}

// ---------- Notifications (OneSignal) ----------
const OS_APP = '0874a60c-a3b7-41b6-ab15-309501599583';
const N = { state: 'off', digest: ls.get('hf27-digest', true), card: ls.get('hf27-ncard', true) };
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const pushSupported = () => 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;
function nStatus() {
  if (!pushSupported()) return isIOS && !standalone() ? 'install' : 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  return N.state === 'on' ? 'on' : 'off';
}
let osReady = null;
function loadOneSignal() {
  if (osReady) return osReady;
  osReady = new Promise((res, rej) => {
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async OneSignal => {
      try {
        await OneSignal.init({ appId: OS_APP, serviceWorkerPath: 'hellfest27/sw.js', serviceWorkerParam: { scope: '/hellfest27/' }, notifyButton: { enable: false }, welcomeNotification: { title: 'Hellfest 2027 · le baromètre', message: "C'est bon : tu recevras les annonces et le résumé des commentaires." }, allowLocalhostAsSecureOrigin: true });
        res(OneSignal);
      } catch (e) { rej(e); }
    });
    const s = document.createElement('script'); s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; s.defer = true; s.onerror = () => rej(new Error('OS')); document.head.appendChild(s);
  });
  return osReady;
}
async function nSync() {
  if (!pushSupported() || Notification.permission !== 'granted' || !S.me) return;
  try {
    const OS = await loadOneSignal();
    await OS.login(S.me);
    OS.User.addTags({ digest: N.digest ? '1' : '0', prenom: (S.mine.pseudo || '').slice(0, 24) });
    N.state = OS.User.PushSubscription.optedIn ? 'on' : 'off';
  } catch (e) {}
}
async function nEnable() {
  if (nStatus() === 'install') { toast("Ajoute d'abord l'appli à l'écran d'accueil"); return; }
  try {
    const OS = await loadOneSignal();
    await OS.Notifications.requestPermission();
    if (Notification.permission === 'granted') { await OS.User.PushSubscription.optIn(); N.state = 'on'; N.card = false; ls.set('hf27-ncard', false); await nSync(); toast('Notifications activées'); }
    else toast('Notifications refusées');
  } catch (e) { toast("Impossible d'activer les notifications"); }
  softRender();
}
async function nDisable() {
  try { const OS = await loadOneSignal(); await OS.User.PushSubscription.optOut(); } catch (e) {}
  N.state = 'off'; softRender();
}
function notifSection() {
  const st = nStatus();
  let body;
  if (st === 'install') body = `<p class="bio" style="font-size:13.5px;color:var(--dim)">Sur iPhone, ajoute d'abord l'appli à l'écran d'accueil (Safari > Partager > Sur l'écran d'accueil), puis ouvre-la depuis l'icône pour activer les notifications.</p>`;
  else if (st === 'unsupported') body = `<p class="bio" style="font-size:13.5px;color:var(--dim)">Ce navigateur ne gère pas les notifications.</p>`;
  else if (st === 'denied') body = `<p class="bio" style="font-size:13.5px;color:var(--dim)">Les notifications sont bloquées pour l'appli. Réactive-les dans les réglages de ton téléphone.</p>`;
  else if (st === 'on') body = `<p class="bio" style="font-size:14px">Activées : tu reçois les annonces de Rémy.</p><div class="chips"><button class="chip" data-act="digest" aria-pressed="${N.digest}">Résumé des commentaires chaque soir</button></div><button class="link" data-act="notif-off" style="align-self:flex-start;padding:4px 0">Couper toutes les notifications</button>`;
  else body = `<p class="bio" style="font-size:13.5px;color:var(--dim)">Les annonces de Rémy et, si tu veux, un résumé des commentaires chaque soir.</p><button class="btn" data-act="notif-on" style="align-self:flex-start">Activer les notifications</button>`;
  return `<div style="display:flex;flex-direction:column;gap:8px"><span class="h3 disp">Notifications</span>${body}</div>`;
}
function notifCard() {
  const st = nStatus();
  if (!N.card || st === 'on' || st === 'denied' || st === 'unsupported') return '';
  const txt = st === 'install' ? "Ajoute l'appli à l'écran d'accueil pour recevoir les annonces et le résumé des commentaires." : 'Reçois les annonces et le résumé des commentaires du soir.';
  return `<div class="card" style="margin:10px 20px 0"><div class="card-body" style="gap:10px"><p class="bio" style="font-size:14px">${txt}</p><div style="display:flex;gap:10px;justify-content:flex-end">${st === 'install' ? '' : '<button class="btn" data-act="notif-on">Activer</button>'}<button class="link" data-act="ncard-off">Plus tard</button></div></div></div>`;
}

// ---------- Rendu ----------
function route() {
  if (!S.code) S.step = 'code';
  else if (!S.loaded && !S.bands.length) S.step = 'loading';
  else if (!S.mine.pseudo.trim()) S.step = 'name';
  else S.step = null;
}
// remplace le contenu sans faire clignoter les photos déjà affichées (on réutilise les mêmes <img>)
function swapHTML(el, html) {
  const keep = new Map();
  el.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth) (keep.get(i.src) || keep.set(i.src, []).get(i.src)).push(i); });
  el.innerHTML = html;
  if (!keep.size) return;
  el.querySelectorAll('img').forEach(n => { const l = keep.get(n.src); if (l && l.length) { const o = l.shift(); o.className = n.className; o.alt = n.alt; n.replaceWith(o); } });
}
function render() {
  route();
  if (S.pendingOpen && !S.step && S.by[S.pendingOpen]) { S.open = S.pendingOpen; S.pendingOpen = null; }
  const root = $('#root');
  if (S.step === 'code') { root.innerHTML = gateHtml(); return; }
  if (S.step === 'loading') { root.innerHTML = `<div class="gate"><span class="gothic" style="font-size:30px">Hellfest 2027</span><p>${S.offline ? "Pas de réseau. L'appli a besoin d'une connexion au premier lancement." : 'Chargement…'}</p>${S.offline ? '<button class="btn" data-act="retry">Réessayer</button>' : ''}</div>`; return; }
  if (S.step === 'name') { root.innerHTML = nameHtml(); return; }
  const ps = people();
  let h = S.offline ? `<div class="offline">Hors ligne : tes votes sont gardés sur ton téléphone et partiront dès que ça capte.</div>` : '';
  h += `<div class="app">`;
  h += S.tab === 'decouvrir' ? viewDecouvrir(ps) : S.tab === 'programme' ? viewProgramme(ps) : S.tab === 'barometre' ? viewBarometre(ps) : viewPourtoi(ps);
  h += `</div>` + tabbar();
  swapHTML(root, h);
  let host = $('#sheet-host'); if (!host) { host = document.createElement('div'); host.id = 'sheet-host'; document.body.appendChild(host); }
  const key = S.open ? 'b:' + S.open : S.friend ? 'f:' + S.friend : S.profile ? 'profile' : '';
  if (!key) { host.innerHTML = ''; host.dataset.key = ''; }
  else if (key === host.dataset.key && S.open && $('#sd-rest')) {
    const b = S.by[S.open]; $('#sd-vote').innerHTML = myVoteHtml(b); $('#sd-rest').innerHTML = sheetRest(b, ps);
  } else {
    swapHTML(host, S.open ? sheetBand(ps) : S.friend ? sheetFriend() : sheetProfile()); host.dataset.key = key;
    const sh = host.querySelector('.sheet'); if (sh) sh.scrollTop = 0;
  }
  document.body.style.overflow = key ? 'hidden' : '';
  // mini-lecteur : construit une seule fois par groupe pour ne pas couper la musique
  let ph = $('#player-host'); if (!ph) { ph = document.createElement('div'); ph.id = 'player-host'; document.body.appendChild(ph); }
  const lb = S.listen && S.by[S.listen], show = lb && !S.step;
  if (!show) { if (ph.dataset.id) { ph.innerHTML = ''; ph.dataset.id = ''; } }
  else if (ph.dataset.id !== lb.id) { const m = lb.pl.match(/open\.spotify\.com\/(playlist|album|artist)\/([A-Za-z0-9]+)/); ph.dataset.id = lb.id; ph.innerHTML = m ? `<div class="player"><iframe title="${esc(lb.n)} sur Spotify" src="https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0" height="80" allow="autoplay; clipboard-write; encrypted-media" loading="lazy"></iframe><button class="round" data-act="listen-off" aria-label="Fermer le lecteur">${I.xs}</button></div>` : ''; }
  document.body.classList.toggle('playing', !!show); document.body.classList.toggle('ontop', !!show && S.tab === 'decouvrir' && !key);
}
// rendu sans casser une saisie en cours
function softRender() {
  const ae = document.activeElement;
  if (ae && (ae.tagName === 'TEXTAREA' || ae.tagName === 'INPUT') && ae.value) { S.pending = true; return; }
  const sh = document.querySelector('.sheet'), top = sh ? sh.scrollTop : 0;
  render();
  const sh2 = document.querySelector('.sheet'); if (sh2) sh2.scrollTop = top;
}
document.addEventListener('focusout', () => { if (S.pending) setTimeout(() => { const ae = document.activeElement; if (!(ae && ae.value)) { S.pending = false; softRender(); } }, 200); });

let toastT = null;
function toast(msg) {
  let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2200);
}
const vib = () => { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} };

// ---------- Actions ----------
async function tryCode(c) {
  c = String(c || '').trim(); if (!c) return;
  const btn = document.querySelector('[data-act="gok-code"]'); if (btn) { btn.disabled = true; btn.textContent = 'Vérification…'; }
  S.code = c;
  try {
    const d = await apiGet('boot');
    ls.set('hf27-code', c); S.gateErr = '';
    setBands(d.concerts); setAll(d.all); ls.set('hf27-cache', { concerts: d.concerts, all: d.all, at: Date.now() });
    S.loaded = true; render();
  } catch (e) {
    S.code = ''; S.gateErr = isCodeErr(e) ? 'Code incorrect.' : 'Connexion impossible, réessaie.'; render();
  }
}
function setVote(id, k, toggle) {
  const before = lvl(nVotes(S.mine));
  if (toggle && S.mine.v[id] === k) delete S.mine.v[id]; else S.mine.v[id] = k;
  S.mine.vt = S.mine.vt || {}; if (S.mine.v[id] === 's' || S.mine.v[id] === 'y') S.mine.vt[id] = Date.now(); else delete S.mine.vt[id];
  const after = lvl(nVotes(S.mine)); if (after > before) { S.celebrate = after; toast('Palier atteint : ' + LV[after][1]); }
  vib(); queueSave();
}
function voteCard(id, k) { setVote(id, k, false); S.invite = !ls.get('hf27-noinv', false) && (k === 's' || ((k === 'n' || k === 'm') && Math.random() < 0.3)) ? { id, k } : null; S.hist.push(id); if (S.hist.length > 30) S.hist.shift(); render(); scrollTo(0, 0); }

// ---------- Glisser (carte Découvrir et lignes du Programme) ----------
const SW = { el: null, suppress: 0 };
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('[data-sw]');
  if (!el || e.button > 0 || e.target.closest('a,iframe,input,textarea,.right,.links,.listen')) return;
  Object.assign(SW, { el, x0: e.clientX, y0: e.clientY, dx: 0, on: false });
});
document.addEventListener('pointermove', e => {
  const el = SW.el; if (!el) return;
  const dx = e.clientX - SW.x0, dy = e.clientY - SW.y0;
  if (!SW.on) {
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.3) { SW.on = true; el.classList.add('dragging'); }
    else { if (Math.abs(dy) > 10) SW.el = null; return; }
  }
  const card = el.dataset.swk === 'card', lim = card ? 110 : 80;
  SW.dx = dx;
  el.style.transform = card ? `translateX(${dx}px) rotate(${dx / 22}deg)` : `translateX(${dx}px)`;
  el.dataset.dir = dx > 0 ? 'y' : 'n';
  el.style.setProperty('--sw', Math.min(1, Math.abs(dx) / lim).toFixed(2));
});
function swReset(el) { el.classList.remove('dragging'); el.style.transform = ''; el.style.removeProperty('--sw'); delete el.dataset.dir; }
function swEnd(cancel) {
  const el = SW.el; SW.el = null; if (!el || !SW.on) return;
  SW.suppress = Date.now();
  const card = el.dataset.swk === 'card', lim = card ? 110 : 80, id = el.dataset.sw;
  if (cancel || Math.abs(SW.dx) < lim) { swReset(el); return; }
  const k = SW.dx > 0 ? 'y' : 'n';
  if (card) {
    el.classList.remove('dragging'); el.classList.add('flying');
    el.style.transform = `translateX(${SW.dx > 0 ? 520 : -520}px) rotate(${SW.dx > 0 ? 18 : -18}deg)`;
    setTimeout(() => voteCard(id, k), 170);
  } else {
    swReset(el); setVote(id, k, false); ls.set('hf27-swtip', ls.get('hf27-swtip', 0) + 1);
    toast((k === 'y' ? 'Envie : ' : 'Non : ') + S.by[id].n); render();
  }
}
document.addEventListener('pointerup', () => swEnd(false));
document.addEventListener('pointercancel', () => swEnd(true));

document.addEventListener('click', e => {
  if (Date.now() - SW.suppress < 350) { e.preventDefault(); return; }
  const t = e.target.closest('button,[data-open]'); if (!t) return;
  const d = t.dataset;
  if (d.tab) { S.tab = d.tab; S.open = null; S.friend = null; S.profile = false; S.editG = false; ls.set('hf27-tab', S.tab); render(); scrollTo(0, 0); return; }
  if (d.day) { S.day = d.day; S.q = ''; S.searching = false; ls.set('hf27-day', S.day); render(); return; }
  if (d.view) { S.view = d.view; render(); return; }
  if ('filter' in d) { S.filter = d.filter; render(); return; }
  if ('stage' in d) { S.stage = d.stage; S.showStages = false; render(); return; }
  if ('bfilter' in d) { S.bfilter = d.bfilter; render(); return; }
  if (d.open) { S.open = d.open; S.profile = false; S.replyTo = null; render(); return; }
  if (d.tri) { voteCard(t.parentElement.dataset.id, d.tri); return; }
  if (d.friend) { S.fold.clear(); S.friend = d.friend; S.open = null; S.profile = false; render(); return; }
  if (d.skip) { S.skipped.add(d.skip); render(); return; }
  if (d.v && t.closest('.myvote')) { setVote(t.closest('.myvote').dataset.id, d.v, true); softRender(); return; }
  if (d.quick) { setVote(d.quick, 'y', false); toast('Ajouté à tes envies'); render(); return; }
  if (d.g) { t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true'); return; }
  if (d.myday) { const ds = new Set(Array.isArray(S.mine.days) ? S.mine.days : DK); ds.has(d.myday) ? ds.delete(d.myday) : ds.add(d.myday); S.mine.days = DK.filter(k => ds.has(k)); queueSave(); softRender(); return; }
  if (d.tedit) { S.editTeam = d.tedit; render(); const i = $('#tname'); if (i) { i.focus(); i.select(); } return; }
  if (d.tsave) { const nm = ($('#tname') || {}).value || ''; S.teamNames = Object.assign({}, S.teamNames, { [d.tsave]: nm.trim().slice(0, 40) }); S.editTeam = null; render(); saveTeams(); return; }
  if (d.pvote) { const i = d.pvote.lastIndexOf('|'), k = d.pvote.slice(0, i), n = +d.pvote.slice(i + 1); S.mine.pa = S.mine.pa || {}; if (S.mine.pa[k] === n) delete S.mine.pa[k]; else S.mine.pa[k] = n; vib(); queueSave(); softRender(); return; }
  if (d.pdel) { if (!confirm('Supprimer ce sondage ?')) return; S.mine.polls = (S.mine.polls || []).filter(x => x.id !== d.pdel); queueSave(); render(); return; }
  if (d.pclash) { const b = S.by[d.pclash]; if (!b) return; const opts = [b, ...clashes(b)].sort((x, y) => (goers(whoFor(y, people())) - goers(whoFor(x, people())))).slice(0, 4); if (!opts.includes(b)) opts[3] = b; S.pollNew = { q: `${DAYS[b.d][0]} vers ${fmt(b.a)} : on va voir qui ?`, o: opts.map(x => x.n) }; S.open = null; S.friend = null; S.tab = 'barometre'; render(); { const f = document.querySelector('.pform'); f && f.scrollIntoView({ block: 'center' }); } return; }
  if (d.listen) { S.listen = S.listen === d.listen ? null : d.listen; render(); return; }
  if (d.react) { const i = d.react.lastIndexOf('|'), k = d.react.slice(0, i), e = d.react.slice(i + 1); S.mine.r = S.mine.r || {}; if (S.mine.r[k] === e) delete S.mine.r[k]; else S.mine.r[k] = e; vib(); queueSave(); softRender(); return; }
  if (d.reply) { S.replyTo = d.reply; render(); const ta = $('#cmt'); if (ta) { ta.scrollIntoView({ block: 'center' }); ta.focus(); } return; }
  if (d.bshare) { const b = S.by[d.bshare]; if (b) share(`${b.n} au Hellfest 2027 (${DAYS[b.d][0]}, ${ST[b.s]}). Tu y vas ?`, b.id); return; }
  if (d.cshare) { const [bid, ...rest] = d.cshare.split('|'), k = rest.join('|'), [pid, at] = [k.slice(0, k.lastIndexOf(':')), +k.slice(k.lastIndexOf(':') + 1)]; const p = pid === S.me ? S.mine : S.all[pid]; const m = p && p.c && (p.c[bid] || []).find(x => +x.at === at); if (m && S.by[bid]) share(`${nameOf(p)} sur ${S.by[bid].n} : « ${m.t} »`, bid); return; }
  if (d.csend) { const ta = $(d.src === 'inv' ? '#icmt' : '#cmt'); const txt = (ta && ta.value || '').trim().slice(0, 500); if (!txt) return; S.mine.c = S.mine.c || {}; const re = d.src === 'inv' ? null : S.replyTo; S.mine.c[d.csend] = [...(S.mine.c[d.csend] || []), re ? { t: txt, at: Date.now(), re } : { t: txt, at: Date.now() }]; S.replyTo = null; if (d.src === 'inv') { S.invite = null; toast('Commentaire envoyé'); } ta.value = ''; S.pending = false; queueSave(); softRender(); return; }
  if (d.cdel) { const [id, i] = d.cdel.split('|'); if (S.mine.c && Array.isArray(S.mine.c[id])) { S.mine.c[id] = S.mine.c[id].filter((_, k) => k !== +i); if (!S.mine.c[id].length) delete S.mine.c[id]; queueSave(); softRender(); } return; }
  switch (d.act) {
    case 'close': if (S.open) S.open = null; else { S.friend = null; S.profile = false; } render(); return;
    case 'poll-new': S.pollNew = { q: '', o: ['', ''] }; render(); { const q = $('#pq'); q && q.focus(); } return;
    case 'poll-cancel': S.pollNew = null; render(); return;
    case 'poll-all': S.pollAll = !S.pollAll; render(); return;
    case 'goto-polls': S.tab = 'barometre'; render(); { const x = document.querySelector('.poll'); x && x.scrollIntoView({ block: 'center' }); } return;
    case 'poll-send': {
      const q = (($('#pq') || {}).value || '').trim(), o = [0, 1, 2, 3].map(i => (($('#po' + i) || {}).value || '').trim()).filter(Boolean);
      if (!q || o.length < 2) { toast('Une question et au moins 2 choix'); return; }
      S.mine.polls = [...(S.mine.polls || []), { id: Date.now().toString(36), q: q.slice(0, 100), o: o.map(x => x.slice(0, 60)), at: Date.now() }].slice(-10);
      S.pollNew = null; queueSave(); toast('Sondage publié'); render(); return;
    }
    case 'listen-off': S.listen = null; render(); return;
    case 'reply-off': S.replyTo = null; softRender(); return;
    case 'inv-off': S.invite = null; render(); return;
    case 'inv-never': S.invite = null; ls.set('hf27-noinv', true); toast("C'est noté"); render(); return;
    case 'feed-all': S.feedAll = !S.feedAll; render(); return;
    case 'lvl-off': S.celebrate = 0; render(); return;
    case 'profile': S.profile = true; S.friend = null; render(); return;
    case 'search': S.searching = !S.searching; if (!S.searching) S.q = ''; render(); if (S.searching) { const q = $('#q'); q && q.focus(); } return;
    case 'search-off': S.q = ''; render(); return;
    case 'stages': S.showStages = !S.showStages; render(); return;
    case 'exclude': case 'include': {
      const k = '__x:' + d.id, nm = nameOf(S.all[d.id]);
      if (d.act === 'exclude') { if (!confirm('Exclure ' + nm + ' ? Son profil sera caché pour tout le monde (tu pourras le réintégrer).')) return; S.teamNames = Object.assign({}, S.teamNames, { [k]: '1' }); }
      else { const t = Object.assign({}, S.teamNames); delete t[k]; S.teamNames = t; }
      S.excluded = new Set(Object.keys(S.teamNames).filter(x => x.startsWith('__x:')).map(x => x.slice(4)));
      saveTeams(); render(); return;
    }
    case 'undo': { const id = S.hist.pop(); if (id) { delete S.mine.v[id]; S.skipped.delete(id); queueSave(); render(); } return; }
    case 'gedit': S.editG = true; render(); scrollTo(0, 0); return;
    case 'gedit-profile': S.profile = false; S.tab = 'decouvrir'; S.editG = true; render(); scrollTo(0, 0); return;
    case 'gok': case 'gskip': {
      const chosen = d.act === 'gok' ? [...document.querySelectorAll('#gpick [aria-pressed=true]')].map(b => +b.dataset.g) : (Array.isArray(S.mine.g) ? S.mine.g : []);
      S.mine.g = chosen; S.editG = false; queueSave(); render(); scrollTo(0, 0); return;
    }
    case 'gok-code': tryCode(($('#gcode') || {}).value); return;
    case 'name-ok': { const v = (($('#fname') || {}).value || '').trim().slice(0, 24); if (!v) { $('#fname').focus(); return; } S.mine.pseudo = v; queueSave(); render(); return; }
    case 'copylink': {
      const l = d.link;
      (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(() => toast('Lien copié')).catch(() => { prompt('Copie ce lien :', l); });
      return;
    }
    case 'retry': S.offline = false; render(); boot(); return;
    case 'recover': recover(($('#rlink') || {}).value); return;
    case 'delete-me': deleteMe(); return;
    case 'notif-on': nEnable(); return;
    case 'notif-off': nDisable(); return;
    case 'digest': N.digest = !N.digest; ls.set('hf27-digest', N.digest); nSync(); softRender(); return;
    case 'vtip-off': ls.set('hf27-vtip', true); render(); return;
    case 'gask-off': ls.set('hf27-gask', true); render(); return;
    case 'ncard-off': N.card = false; ls.set('hf27-ncard', false); render(); return;
  }
});
document.addEventListener('toggle', e => {
  const k = e.target.dataset && e.target.dataset.fold; if (!k) return;
  e.target.open ? S.fold.add(k) : S.fold.delete(k);
  const f = e.target.querySelector('.fbtn'); if (f && f.textContent) f.textContent = e.target.open ? 'Masquer' : 'Voir la liste';
}, true);
document.addEventListener('input', e => {
  if (e.target.id === 'q') { S.q = e.target.value.trim(); const c = $('#content'); if (c) c.innerHTML = progList(people()); document.querySelectorAll('[data-day]').forEach(b => b.setAttribute('aria-selected', b.dataset.day === S.day && !S.q)); }
  if (e.target.id === 'pseudo') { const v = e.target.value.slice(0, 24); if (v.trim()) { S.mine.pseudo = v; queueSave(); } }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'gcode') tryCode(e.target.value);
  if (e.target.id === 'fname') { const b = document.querySelector('[data-act="name-ok"]'); b && b.click(); }
  if (e.target.id === 'tname') { const b = document.querySelector('[data-tsave]'); b && b.click(); }
  if (e.target.id === 'q') e.target.blur();
});
addEventListener('popstate', () => { if (S.open || S.profile || S.friend) { S.open = null; S.friend = null; S.profile = false; render(); } });

// ---------- Démarrage ----------
(function start() {
  const c = ls.get('hf27-cache', null);
  if (c && S.code) { try { setBands(c.concerts); setAll(c.all); } catch (e) {} }
  render();
  if (S.code) boot();
  if ('serviceWorker' in navigator) {
    // un seul service worker partagé avec OneSignal : on n'en réenregistre pas un autre s'il existe déjà
    navigator.serviceWorker.getRegistration('./').then(reg => {
      if (!reg) return navigator.serviceWorker.register('sw.js', { scope: './' });
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => {});
  }
  if (pushSupported() && Notification.permission === 'granted') setTimeout(() => nSync().then(softRender), 1500);
})();

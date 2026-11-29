/* ŚLAD 2.0 — silnik gry. Wszystkie postacie i zdarzenia są fikcyjne. */
'use strict';
const VERSION = '2.19.1';
const BUILD = '29.11.2026';
let swReg = null;
const STORE_KEY = 'slad.v2';

/* ---------- narzędzia ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9:/ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const digits = s => String(s ?? '').replace(/\D/g, '');
const hash = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
const rot = id => (((hash(id) % 9) - 4) * 0.55).toFixed(2) + 'deg';
const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const DAYS = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];

const I = {
  db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.5"/><path d="M4.5 12v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V12"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  files: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 10h18"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6-.3 4.8 1.2 5.5 4.4"/></svg>',
  brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/><path d="M8.5 11h5M11 8.5v5"/></svg>',
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="8" cy="9" r="1.2" fill="currentColor"/><circle cx="16" cy="8" r="1.2" fill="currentColor"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor"/><path d="M8 9l8-1-4 7.5z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 5l-7 7 7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3h6l-1 6 3 3H7l3-3z"/><path d="M12 12v9"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="10" width="14" height="10" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/></svg>',
  phones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="13" height="9" rx="1"/><path d="M6 17h5"/><rect x="16" y="8" width="6" height="12" rx="1.2"/><path d="M18.5 17.5h1"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>'
};

/* Uprawnienia wydziału — raz odblokowane zostają w kolejnych sprawach (od sprawy, która je wprowadza). */
const FEATURES = {
  db: { name: 'Terminal baz danych', since: '005', where: 'Zakładka „Bazy” na dolnym pasku (i w każdej teczce w telefonie).', text: 'Od dziś macie dostęp do ogólnopolskich rejestrów: PESEL (osoby), CEPiK (pojazdy), KRS (firmy) i elektronicznych ksiąg wieczystych. Wyszukiwanie jest bezpłatne, ale dane trzeba wpisać dokładnie, jak w prawdziwym systemie. Żeby użyć wyniku w śledztwie, dołączcie wydruk do akt (1 ruch).' },
  show: { name: 'Okazywanie dowodów', since: '005', where: 'U każdej osoby zakładka „Okaż dowód”.', text: 'Możecie pokazać świadkowi zdjęcie, dokument albo wydruk i zobaczyć, jak zareaguje. To jeden ruch i nie jest to konfrontacja — nic nie tracicie, a jedno zdjęcie potrafi otworzyć nowy wątek.' },
  look: { name: 'Oględziny na zdjęciu', since: '006', where: 'W niektórych miejscach przycisk „Rozpocznij oględziny”.', text: 'Sami przeszukujecie zdjęcie miejsca. Przybliżcie je i wskażcie ślad palcem albo myszą. Licznik pokazuje, ile śladów jest w miejscu i ile już znaleźliście. Pudło nic nie kosztuje, znaleziony ślad to jeden ruch.' },
  warrant: { name: 'Wnioski do prokuratora', since: '008', where: 'Analiza → Prokurator.', text: 'Przeszukanie, dane od operatora, rachunek w banku — o to prosicie prokuratora. Wybieracie, czego chcecie, i dołączacie od jednego do trzech dowodów jako uzasadnienie. Prokurator się zgodzi albo odmówi i powie ogólnie, czego brakuje. Każdy wniosek to jeden ruch, a odrzucony możecie złożyć jeszcze raz.' },
  phone: { name: 'Analiza zabezpieczonego telefonu', since: '008', where: 'W aktach, przy zabezpieczonym telefonie: przycisk „Otwórz telefon”.', text: 'Zabezpieczony telefon możecie przejrzeć: wiadomości, połączenia, aplikacje i kosz. Najpierw trzeba go odblokować: kodem, jeśli go ustalicie, albo przez biegłego, co kosztuje kilka ruchów. Przeglądanie jest bezpłatne, dołączenie znaleziska do akt to jeden ruch.' },
};
const ROLES = [
  { id: 'koord', name: 'Koordynator', tip: 'Pilnujesz głównych pytań sprawy i decydujesz, kiedy zespół jest gotów złożyć raport.' },
  { id: 'analityk', name: 'Analityk dowodów', tip: 'Czytasz dokumenty jako pierwszy i szukasz w nich liczb, dat i drobnych niezgodności.' },
  { id: 'chrono', name: 'Chronolog', tip: 'Prowadzisz oś czasu. Każda godzina musi się zgadzać — sprawdzaj, w jakim czasie ją zapisano.' },
  { id: 'przesl', name: 'Prowadzący przesłuchania', tip: 'Zadajesz pytania i wyłapujesz zdania, które można podważyć dowodem.' },
  { id: 'weryf', name: 'Weryfikator hipotez', tip: 'Twoja rola to mówić „sprawdzam”. Każdą teorię zespołu próbuj obalić, zanim trafi do raportu.' },
  { id: 'protokol', name: 'Protokolant', tip: 'Prowadzisz notatki i tablicę. Kto ma motyw, kto okazję, kto kłamał?' }
];
const POWERS = {
  koord: { kind: 'trop', name: 'Odprawa u szefa', desc: 'Jeden trop bez utraty punktów.' },
  analityk: { kind: 'search', name: 'Szybkie oględziny', desc: 'Jedno przeszukanie punktu bez zużycia ruchu.' },
  chrono: { kind: 'hint', name: 'Konsultacja', desc: 'Jedna podpowiedź w zagadce bez utraty punktów.' },
  przesl: { kind: 'ask', name: 'Pytanie z doświadczenia', desc: 'Jedno pytanie do świadka bez zużycia ruchu.' },
  weryf: { kind: 'confront', name: 'Sprawdzam', desc: 'Jedna konfrontacja bez ruchu — a jeśli chybi, bez kary.' },
  protokol: { kind: 'par', name: 'Porządek w aktach', desc: 'Norma ruchów tej sprawy rośnie o 3. Działa od razu.' }
};
const DIFFS = {
  rekrut: { name: 'Rekrut', sub: 'Dla zaczynających: łagodniejsza norma i tańsze podpowiedzi.', par: 8, hint: 1, hints: 3, trop: 2, wrong: 1 },
  sledczy: { name: 'Śledczy', sub: 'Pełne zasady, tak jak zaprojektowano sprawę.', par: 0, hint: 2, hints: 3, trop: 3, wrong: 2 },
  weteran: { name: 'Weteran', sub: 'Bez tropów (poza zdolnością Koordynatora), jedna podpowiedź w zagadce, ostrzejsza norma i kary.', par: -4, hint: 3, hints: 1, trop: null, wrong: 3 }
};
const pkt = n => `${n} ${n === 1 ? 'punkt' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'punkty' : 'punktów'}`;
const podp = n => `${n === 1 ? 'jedna podpowiedź' : n === 2 ? 'dwie podpowiedzi' : n === 3 ? 'trzy podpowiedzi' : n + ' podpowiedzi'}`;
const diffOf = g => DIFFS[(g && g.diff) || 'sledczy'] || DIFFS.sledczy;
const effPar = (c, g) => c.par + diffOf(g).par + (g.parBonus || 0);
const MARK_ORDER = ['001', '002', '003', '004', '005', '006', '007', '008', '009'];
const RANKS = [[92, 'Legenda archiwum'], [78, 'Komisarz'], [60, 'Inspektor'], [40, 'Aspirant'], [0, 'Stażysta']];

/* ---------- pamięć ---------- */
function freshStore() { return { v: 2, settings: { sound: false, text: 'm', motion: 'on' }, games: {}, chronicle: [], marks: {} }; }
function loadStore() {
  try { const s = JSON.parse(localStorage.getItem(STORE_KEY)); if (s && s.v === 2 && s.games && s.settings) return s; } catch (_) {}
  return freshStore();
}
let S = loadStore();
let saveFailed = false;
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); saveFailed = false; }
  catch (_) { if (!saveFailed) toast('Zapis nie powiódł się', 'Pamięć przeglądarki jest pełna albo zablokowana. Wyeksportuj zapis w ustawieniach.', 'Błąd'); saveFailed = true; }
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
function applySettings() {
  document.documentElement.dataset.text = S.settings.text;
  document.documentElement.dataset.motion = S.settings.motion;
  document.documentElement.dataset.tv = S.settings.tv ? 'on' : 'off';
}

/* ---------- dane spraw ---------- */
let CATALOG = null;
const CASES = {};
async function fetchJSON(url) { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); }
async function getCatalog() { if (!CATALOG) CATALOG = (await fetchJSON('cases/index.json')).cases; return CATALOG; }
function indexCase(c) {
  c.ev = Object.fromEntries(c.evidence.map(e => [e.id, e]));
  c.person = Object.fromEntries(c.people.map(p => [p.id, p]));
  c.loc = Object.fromEntries(c.locations.map(l => [l.id, l]));
  c.spot = {}; c.locations.forEach(l => l.spots.forEach((s, i) => { c.spot[s.id] = { ...s, loc: l.id, n: i + 1 }; }));
  c.stmt = {}; c.q = {};
  c.people.forEach(p => { p.statements.forEach(s => { c.stmt[s.id] = { ...s, person: p.id }; }); p.questions.forEach(q => { c.q[q.id] = { ...q, person: p.id }; }); });
  c.show = {}; c.people.forEach(p => (p.shows || []).forEach(x => { c.show[x.id] = { ...x, person: p.id }; }));
  c.puzzle = Object.fromEntries(c.puzzles.map(p => [p.id, p])); c.dbMap = c.dbMap || {};
  c.mark = {}; c.evidence.forEach(e => ((e.audio || {}).marks || []).forEach(m => { c.mark[m.id] = { ...m, ev: e.id }; }));
  // skąd pochodzi dowód (do grupowania w konfrontacji)
  c.evSrc = {}; const setSrc = (ids, k) => (ids || []).forEach(id => { if (!c.evSrc[id]) c.evSrc[id] = k; });
  c.evidence.forEach(e => { if (e.start) c.evSrc[e.id] = 'start'; else if (e.private) c.evSrc[e.id] = 'team'; });
  c.locations.forEach(l => l.spots.forEach(sp => setSrc(sp.gives, 'loc:' + l.id)));
  ((c.tableMode && c.tableMode.locations) || []).forEach(l => l.spots.forEach(sp => setSrc(sp.gives, 'team')));
  c.people.forEach(p => { p.questions.forEach(q => setSrc(q.gives, 'talk')); p.statements.forEach(st => setSrc(st.gives, 'talk')); (p.shows || []).forEach(x => setSrc(x.gives, 'talk')); });
  c.evidence.forEach(e => ((e.audio || {}).marks || []).forEach(m => setSrc(m.gives, 'other')));
  c.warrant = Object.fromEntries((c.warrants || []).map(w => [w.id, w])); (c.warrants || []).forEach(w => setSrc(w.gives, 'prok'));
  c.phoneItem = {}; c.evidence.forEach(e => ((e.phone || {}).apps || []).forEach(a => a.items.forEach(it => { c.phoneItem[it] = { phone: e.id, app: a.id }; setSrc([it], 'phone'); })));
  c.evidence.forEach(e => { if (!c.evSrc[e.id]) c.evSrc[e.id] = 'other'; });
  return c;
}
async function getCase(id) {
  if (CASES[id]) return CASES[id];
  const raw = await fetchJSON(`cases/${id}.json`); if (raw.db) { try { await loadDB(); } catch (_) { DBP = null; } }
  CASES[id] = indexCase(raw); dbFill(CASES[id]); return CASES[id];
}
/* Wariant sprawy dla trybu: „Wspólny stół” przenosi tajne akta do świata gry. */
function variant(base, mode) {
  if (!base || mode !== 'table') return base;
  if (base._table) return base._table;
  const t = base.tableMode || {};
  const c = { ...base };
  c.evidence = base.evidence.map(e => e.private ? { ...e, private: false, coop: true } : e);
  c.locations = [...base.locations, ...(t.locations || [])];
  c.people = base.people.map(p => (t.questions || {})[p.id] ? { ...p, questions: [...p.questions, ...t.questions[p.id]] } : p);
  c.privateClues = []; c.par = base.par + (t.parBonus || 0); c.mode = 'table';
  base._table = indexCase(c); dbFill(base._table); return base._table;
}
const caseFor = (id) => { const g = G(id); const c = variant(CASES[id], g && g.mode); ensureDbEv(c, g); return c; };
const MODES = {
  table: { name: 'Wspólny stół', sub: 'Jeden ekran: laptop, telewizor albo tablet', points: ['Wszyscy widzicie wszystko i gracie jak jeden zespół detektywów przy jednym stole.', 'Nie ma tajnych akt. Informacje, które w drugim trybie trafiają do kieszeni graczy, trzeba zdobyć w śledztwie — m.in. w miejscu „Centrala wydziału”.', 'Najlepszy we dwoje: jedna osoba czyta dokumenty na głos, druga prowadzi tablicę i oś czasu.'] },
  phones: { name: 'Telewizor + telefony', sub: 'Wspólny ekran i prywatne teczki w telefonach', points: ['Gra toczy się na wspólnym ekranie. Na starcie każdy skanuje aparatem telefonu swój kod QR i widzi tylko swoje tajne akta.', 'Sami decydujecie, kiedy podzielić się wiedzą: możecie ją opowiedzieć albo ujawnić dokument na wspólnym ekranie, wpisując jego kod z telefonu.', 'Najlepszy dla 3–6 osób. Telefon potrzebuje internetu tylko przy pierwszym otwarciu kodu. Ktoś bez telefonu może zajrzeć do teczki na wspólnym ekranie.'] }
};
const codeFor = (g, id) => {
  let h = 2166136261; for (const ch of g.created + ':' + id + ':slad') { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let o = ''; for (let i = 0; i < 4; i++) o += A[(h >>> (i * 5)) & 31]; return o;
};

/* ---------- stan rozgrywki ---------- */
function shuffle(arr, seed) { const a = arr.slice(); let s = seed || 1; for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function newGame(c, names, mode, diff) {
  const seed = Date.now() % 100000;
  const priv = {}; names.forEach((_, i) => { priv[i] = []; });
  if (mode !== 'table') shuffle(c.privateClues, seed).forEach((id, i) => priv[i % names.length].push(id));
  const roles = shuffle(ROLES.map(r => r.id), seed + 7);
  return {
    v: 2, created: Date.now(), mode, phase: mode === 'table' ? 'play' : mode === 'phones' ? 'qr' : 'distribute', distIdx: 0,
    players: names.map((n, i) => ({ name: n, role: roles[i % roles.length] })), priv, shared: [],
    found: c.evidence.filter(e => e.start).map(e => e.id), read: [], spots: [], asked: [], claims: [], broken: [],
    log: {}, failed: 0, actions: 0, puzzles: {}, trops: 0, notes: '', board: { items: [], links: [], zoom: 1, v: 2 },
    draft: { step: 0, answers: {}, proofs: [], order: null }, report: null,
    diff: diff || 'sledczy', used: {}, armed: null, parBonus: 0, freeTrops: 0, bt: [], matrix: {}, vote: null
  };
}
const G = id => S.games[id];
function usePower(g, kind) { if (g.armed !== kind) return false; const role = g.players.find(p => POWERS[p.role] && POWERS[p.role].kind === kind && !(g.used || {})[p.role]); if (!role) { g.armed = null; return false; } (g.used = g.used || {})[role.role] = true; g.armed = null; toast(POWERS[role.role].name, `Zdolność: ${role.name}`, 'Rola'); return true; }
const known = (g, id) => g.found.includes(id) || g.shared.includes(id);
function has(g, c, tok) {
  if (tok.startsWith('lie:')) return g.broken.includes(tok.slice(4));
  if (tok.startsWith('st:')) return g.claims.includes(tok.slice(3));
  if (tok.startsWith('show:')) return (g.showsDone || []).includes(tok.slice(5));
  if (tok.startsWith('w:')) return !!((g.warrants || {})[tok.slice(2)] || {}).ok;
  if (tok.startsWith('ph:')) return !!((g.phones || {})[tok.slice(3)] || {}).open;
  if (c.mark && c.mark[tok]) return (g.marks || []).includes(tok);
  if (c.puzzle[tok]) return !!(g.puzzles[tok] && g.puzzles[tok].solved);
  if (c.spot[tok]) return g.spots.includes(tok);
  if (c.q[tok]) return g.asked.includes(tok);
  return known(g, tok);
}
const visibleEvidence = (g, c) => [...g.found, ...g.shared].filter((id, i, a) => a.indexOf(id) === i && c.ev[id]);
const unread = (g, c) => visibleEvidence(g, c).filter(id => !g.read.includes(id)).length;
function personName(g, p) { return p.revealName && (p.revealOn || []).some(b => g.broken.includes(b)) ? p.revealName : p.name; }
function personRole(g, p) { return p.revealRole && (p.revealOn || []).some(b => g.broken.includes(b)) ? p.revealRole : p.role; }
function gain(g, c, ids, silent) {
  const got = [];
  (ids || []).forEach(id => { if (c.ev[id] && !known(g, id)) { g.found.push(id); got.push(id); } });
  if (got.length && !silent) { got.forEach((id, i) => setTimeout(() => toast(c.ev[id].title, c.ev[id].summary, 'Nowy dowód', id), i * 450)); sfx(); }
  return got;
}


/* ---------- BAZY DANYCH (terminal śledczy, wspólny dla całego uniwersum) ---------- */
let DB = null, DBP = null;
function loadDB() {
  if (DB) return Promise.resolve(DB);
  if (!DBP) DBP = (async () => {
    const ix = await fetchJSON('data/baza/index.json');
    const parts = await Promise.all(ix.files.map(f => fetchJSON('data/baza/' + f)));
    const d = { osoby: [], pojazdy: [], firmy: [], ksiegi: [], byId: {}, baseOf: {} };
    parts.forEach(pt => DBASE_KEYS.forEach(k => (pt[k] || []).forEach(r => { d[k].push(r); d.byId[r.id] = r; d.baseOf[r.id] = k; })));
    DB = d; return d;
  })();
  return DBP;
}
const DBASE_KEYS = ['osoby', 'pojazdy', 'firmy', 'ksiegi'];
const lc = v => String(v || '').trim().toLocaleLowerCase('pl');
const FORM_ABBR = [[/\bsp\.\s*z\s*o\.\s*o\.?/g, 'spółka z ograniczoną odpowiedzialnością'], [/\bs\.\s*a\./g, 'spółka akcyjna'], [/\bsp\.\s*j\./g, 'spółka jawna'], [/\bsp\.\s*k\./g, 'spółka komandytowa']];
const nameTokens = v => { let t = lc(v); FORM_ABBR.forEach(([re, full]) => { t = t.replace(re, full); }); return t.split(/\s+/).filter(Boolean); };
function solvedSet() { const s = new Set((S.chronicle || []).map(x => x.id)); Object.entries(S.games || {}).forEach(([id, g]) => { if (g && g.report) s.add(id); }); return s; }
function dbCtx(c, solved) { return { date: c.db.date, caseId: c.id, solved: solved || solvedSet() }; }
function dbVisible(r, x) {
  if (r.from && r.from > x.date) return false;
  if (r.to && r.to <= x.date) return false;
  if (r.afterSolved && !x.solved.has(r.afterSolved)) return false;
  if (r.case && !r.neutral && r.case !== x.caseId && !x.solved.has(r.case)) return false;
  return true;
}
const fmtD = iso => { if (!iso) return '—'; const [y, m, d] = iso.split('-'); return `${d}.${m}.${y}`; };
const BASES = {
  osoby: { name: 'Ewidencja ludności (PESEL)', short: 'PESEL', fields: [['nazwisko', 'Nazwisko'], ['imie', 'Imię'], ['pesel', 'Numer PESEL']],
    need: f => f.nazwisko || f.pesel, needMsg: 'Podajcie nazwisko albo numer PESEL.',
    match: (r, f) => (!f.nazwisko || lc(r.nazwisko) === lc(f.nazwisko)) && (!f.imie || r.imiona.some(n => lc(n) === lc(f.imie))) && (!f.pesel || r.pesel === f.pesel.trim()),
    row: r => [`${r.nazwisko} ${r.imiona.join(' ')}`, `ur. ${fmtD(r.urodzony)} · ${r.adres.split(', ').pop().replace(/^\d{2}-\d{3} /, '')}${r.zgon ? ' · zmarł(a)' : ''}`],
    title: r => `PESEL: ${r.nazwisko} ${r.imiona[0]}`,
    body: r => [{ kv: [['Nazwisko', r.nazwisko], ...(r.rodowe ? [['Nazwisko rodowe', r.rodowe]] : []), ['Imiona', r.imiona.join(' ')], ['PESEL', r.pesel], ['Płeć', r.plec === 'M' ? 'mężczyzna' : 'kobieta'],
      ['Data urodzenia', fmtD(r.urodzony)], ['Miejsce urodzenia', r.miejsceUr], ['Imię ojca', r.ojciec], ['Imię matki', r.matka], ['Adres zameldowania', r.adres],
      ['Stan cywilny', r.stan], ...(r.malzonek ? [['Małżonek', `${r.malzonek.imie} ${r.malzonek.nazwisko}, PESEL ${r.malzonek.pesel}`]] : []), ...(r.zgon ? [['Data zgonu', fmtD(r.zgon)]] : [])] },
      { h: 'Dowód osobisty' }, { kv: [['Seria i numer', r.dowod.nr], ['Data wydania', fmtD(r.dowod.wydany)], ['Ważny do', fmtD(r.dowod.wazny)], ['Organ wydający', r.dowod.organ]] }] },
  pojazdy: { name: 'Centralna Ewidencja Pojazdów (CEPiK)', short: 'CEPiK', fields: [['nr', 'Numer rejestracyjny'], ['vin', 'Numer VIN']],
    need: f => f.nr || f.vin, needMsg: 'Podajcie numer rejestracyjny albo VIN.',
    match: (r, f) => (!f.nr || lc(r.nr) === lc(f.nr)) && (!f.vin || lc(r.vin) === lc(f.vin)),
    row: r => [r.nr, `${r.marka} ${r.model}, ${r.kolor}, ${r.rok}`],
    title: r => `CEPiK: ${r.nr}`,
    body: r => [{ kv: [['Numer rejestracyjny', r.nr], ['VIN', r.vin], ['Marka i model', `${r.marka} ${r.model}`], ['Rodzaj', r.rodzaj], ['Rok produkcji', String(r.rok)], ['Kolor', r.kolor], ['Data rejestracji', fmtD(r.rejestracja)], ['Status', r.status]] },
      { h: 'Właściciel' }, { kv: [['Nazwa / imię i nazwisko', r.wlasciciel.nazwa], ...(r.wlasciciel.pesel ? [['PESEL', r.wlasciciel.pesel]] : []), ...(r.wlasciciel.krs ? [['KRS', r.wlasciciel.krs]] : []), ['Adres', r.wlasciciel.adres]] },
      { h: 'Ubezpieczenie i badania' }, { kv: [['Ubezpieczyciel OC', r.oc.ubezpieczyciel], ['OC ważne do', fmtD(r.oc.do)], ['Badanie techniczne ważne do', fmtD(r.badanie)]] }] },
  firmy: { name: 'Krajowy Rejestr Sądowy (KRS)', short: 'KRS', fields: [['krs', 'Numer KRS'], ['nip', 'NIP'], ['nazwa', 'Nazwa (całe słowa)']],
    need: f => f.krs || f.nip || f.nazwa, needMsg: 'Podajcie numer KRS, NIP albo nazwę.',
    match: (r, f) => (!f.krs || r.krs === f.krs.trim()) && (!f.nip || r.nip === f.nip.trim()) && (!f.nazwa || (t => nameTokens(f.nazwa).every(w => t.includes(w)))(nameTokens(r.nazwa))),
    row: r => [r.nazwa, `KRS ${r.krs} · ${r.adres.split(', ').pop().replace(/^\d{2}-\d{3} /, '')}${r.status !== 'aktywny' ? ' · ' + r.status : ''}`],
    title: r => `KRS: ${r.nazwa.replace(/ SPÓŁKA .*$/, '')}`,
    body: r => [{ kv: [['Nazwa', r.nazwa], ['Forma prawna', r.forma], ['Numer KRS', r.krs], ['NIP', r.nip], ['REGON', r.regon], ['Siedziba i adres', r.adres], ['Data wpisu do rejestru', fmtD(r.dataWpisu)], ...(r.kapital ? [['Kapitał zakładowy', r.kapital]] : []), ['Status', r.status]] },
      { h: 'Reprezentacja' }, { kv: r.zarzad.map(z => [z.funkcja, `${z.nazwisko} ${z.imiona}, PESEL ${z.pesel}`]) },
      ...(r.wspolnicy ? [{ h: 'Wspólnicy' }, { kv: r.wspolnicy.map(w => [w.nazwa, w.udzialy]) }] : []),
      { h: 'Przedmiot działalności (PKD)' }, { kv: r.pkd.map((x, i) => [i ? 'Pozostała' : 'Przeważająca', x]) }] },
  ksiegi: { name: 'Elektroniczne Księgi Wieczyste (EKW)', short: 'EKW', fields: [['nr', 'Numer księgi (np. AB1C/00012345/6)']],
    need: f => f.nr, needMsg: 'Podajcie pełny numer księgi.',
    match: (r, f) => lc(r.nr) === lc(f.nr),
    row: r => [r.nr, r.polozenie],
    title: r => `EKW: ${r.nr}`,
    body: r => [{ kv: [['Numer księgi', r.nr], ['Rodzaj nieruchomości', r.typ], ['Położenie', r.polozenie]] },
      { h: 'Dział I-O — oznaczenie nieruchomości' }, r.opis,
      { h: 'Dział II — własność' }, { kv: r.wlasciciele.map(w => [w.nazwa + (w.pesel ? `, PESEL ${w.pesel}` : '') + (w.krs ? `, KRS ${w.krs}` : ''), w.udzial]) }, `Podstawa nabycia: ${r.podstawa}.`,
      { h: 'Dział III — prawa, roszczenia i ograniczenia' }, ...(r.ostrzezenia.length ? r.ostrzezenia : ['Brak wpisów.']),
      { h: 'Dział IV — hipoteka' }, ...(r.hipoteki.length ? r.hipoteki : ['Brak wpisów.'])] },
};
function dbSearch(base, f, x) {
  const B = BASES[base]; if (!B.need(f)) return { err: B.needMsg };
  const res = DB[base].filter(r => dbVisible(r, x) && B.match(r, f));
  return { res };
}
function dbEvidence(id) { const r = DB && DB.byId[id]; if (!r) return null; const B = BASES[DB.baseOf[id]];
  return { id: 'db:' + id, type: 'Wydruk z bazy', title: B.title(r), summary: `${B.name} — wydruk dołączony do akt.`, body: B.body(r), dbRec: id }; }
function dbFill(c) { if (!c.db || !DB) return; c.evidence.forEach(e => { if (e.db && DB.byId[e.db]) { const B = BASES[DB.baseOf[e.db]]; e.body = B.body(DB.byId[e.db]); } });
  c.dbMap = Object.fromEntries((c.db.attach || []).map(a => [a.rec, a.ev])); (c.db.attach || []).forEach(a => { c.evSrc[a.ev] = 'db'; }); }
function ensureDbEv(c, g) { if (!c || !g || !DB) return; g.found.forEach(id => { if (id.startsWith('db:') && !c.ev[id]) { const e = dbEvidence(id.slice(3)); if (e) { c.ev[id] = e; c.evSrc[id] = 'db'; } } }); }
const dbUI = {}; // stan formularzy terminala (na sesję)
function dbState(key, bases) { return dbUI[key] || (dbUI[key] = { base: bases[0], f: {}, res: null, err: null }); }
function terminalHTML(c, key, canAttach, g) {
  if (!DB) return '<div class="term"><div class="empty"><h3>Baza niedostępna</h3><p>Połączcie się z internetem i otwórzcie teczkę ponownie.</p></div></div>';
  const bases = c.db.bases; const st = dbState(key, bases); const B = BASES[st.base];
  const res = st.res; const att = id => g && (g.found.includes(c.dbMap[id]) || g.found.includes('db:' + id));
  return `<div class="term"><div class="term-tabs">${bases.map(b => `<button data-a="db-base" data-k="${key}" data-b="${b}" aria-pressed="${b === st.base}">${BASES[b].short}</button>`).join('')}</div>
   <div class="term-box"><div class="term-name">${esc(B.name)}</div>
    <form class="term-form" data-k="${key}" onsubmit="return false">${B.fields.map(([k, l]) => `<label class="field"><span>${esc(l)}</span><input class="input" name="${k}" value="${esc(st.f[k] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`).join('')}
    <button class="btn" data-a="db-search" data-k="${key}">Szukaj</button></form>
    <div class="term-res">${st.err ? `<div class="result-bad">${esc(st.err)}</div>` : !res ? `<p class="muted" style="font-size:.85rem">Wyszukiwanie jest bezpłatne. Baza obejmuje cały kraj. Dane muszą być wpisane dokładnie — jak w prawdziwym systemie.</p>`
      : !res.length ? `<div class="term-none">Brak rekordów spełniających kryteria.</div>` : res.length > 30 ? `<div class="term-none">Znaleziono ${res.length} rekordów. Zawęźcie kryteria wyszukiwania.</div>`
      : `<div class="term-count">Znaleziono: ${res.length}</div>${res.map(r => { const [a, b] = B.row(r); return `<button class="term-row" data-a="db-rec" data-id="${esc(r.id)}" data-k="${key}"><b>${esc(a)}</b><span>${esc(b)}</span>${att(r.id) ? '<i>w aktach</i>' : ''}</button>`; }).join('')}`}</div></div>
   ${canAttach ? '' : '<p class="muted" style="font-size:.85rem;margin-top:12px">Wydruki do akt dołącza się na wspólnym ekranie (zakładka Bazy).</p>'}</div>`;
}
function viewBases(c, g) {
  if (!DB && !(c.offline && c.offline.db)) { loadDB().then(() => { dbFill(c); if (CASES[c.id]) dbFill(CASES[c.id]); rerender(); }).catch(() => { DBP = null; }); return `<div class="page-head"><div><div class="eyebrow">Terminal śledczy</div><h2>Bazy danych</h2></div></div><div class="empty"><h3>Łączenie z bazą…</h3><p>Baza danych nie jest jeszcze zapisana na tym urządzeniu. Połączcie się z internetem — po pierwszym otwarciu zadziała też offline.</p></div>`; }
  if (c.offline && c.offline.db) return `<div class="page-head"><div><div class="eyebrow">Terminal śledczy</div><h2>Bazy danych</h2></div></div><div class="empty"><h3>Brak dostępu</h3><p>${esc(c.offline.db)}</p></div>`;
  return `<div class="page-head"><div><div class="eyebrow">Terminal śledczy</div><h2>Bazy danych</h2><p>Ogólnopolskie rejestry: osoby, pojazdy, firmy i księgi wieczyste. Wyszukiwanie nic nie kosztuje. Żeby użyć danych w śledztwie — w pytaniach, konfrontacjach i raporcie — dołączcie wydruk do akt (1 ruch).</p></div></div>
   ${terminalHTML(c, 'g' + g.created, true, g)}`;
}
function ovDbRec(c, g, id, canAttach) {
  const r = DB.byId[id]; const B = BASES[DB.baseOf[id]]; const evId = c.dbMap[id] || 'db:' + id; const inF = g && g.found.includes(evId);
  const e = c.dbMap[id] ? { ...c.ev[c.dbMap[id]], body: B.body(r) } : dbEvidence(id);
  return { title: B.title(r), kicker: B.name, body: `<article class="paper doc dbprint"><div class="dh"><div><small>${esc(B.name)} · stan na ${fmtD(c.db.date)}</small><h3>${esc(B.title(r))}</h3></div><span class="stamp">Wydruk</span></div>${blocksHTML(e.body)}</article>
   ${canAttach ? `<div class="doc-actions">${inF ? `<button class="btn small ghost" data-a="ev" data-id="${esc(evId)}">W aktach — otwórz</button>` : `<button class="btn small" data-a="db-attach" data-id="${esc(id)}">Dołącz wydruk do akt · ${c.clock ? costTxt(c, 'attach') : '1 ruch'}</button>`}</div>` : ''}` };
}
function doAttach(c, g, id) {
  const evId = c.dbMap[id] || 'db:' + id; if (g.found.includes(evId)) return;
  spend(c, g, 'attach');
  if (c.dbMap[id]) gain(g, c, [evId]);
  else { c.ev[evId] = dbEvidence(id); c.evSrc[evId] = 'db'; g.found.push(evId); toast(c.ev[evId].title, 'Wydruk dołączony do akt', 'Bazy danych', evId); sfx(); }
  save();
}

/* ---------- dźwięk (Web Audio: pętla bez przerw, osobne głośności) ---------- */
let currentCaseId = null;
const AU = { ctx: null, bufs: {}, amb: null, ambSrc: null, token: 0 };
const vol = k => Math.max(0, Math.min(1, S.settings[k] == null ? (k === 'music' ? 0.6 : k === 'voice' ? 1 : 0.8) : S.settings[k]));
function audioCtx() {
  if (!AU.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AU.ctx = new C(); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {} }
  if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => {});
  return AU.ctx;
}
async function loadBuf(url) {
  if (AU.bufs[url]) return AU.bufs[url];
  const ctx = audioCtx(); if (!ctx) return null;
  const data = await (await fetch(url)).arrayBuffer();
  AU.bufs[url] = await new Promise((res, rej) => ctx.decodeAudioData(data, res, rej));
  return AU.bufs[url];
}
function loopBounds(b) { // pomija ciszę dodaną przez koder MP3, żeby pętla była bez przerw
  const d = b.getChannelData(0); let s = 0, e = d.length - 1;
  while (s < d.length && Math.abs(d[s]) < 1e-4) s++; while (e > s && Math.abs(d[e]) < 1e-4) e--;
  return [s / b.sampleRate, (e + 1) / b.sampleRate];
}
function stopAmb(fade = 0.8) {
  const a = AU.amb; AU.amb = null; AU.ambSrc = null; if (!a || !AU.ctx) return;
  const t = AU.ctx.currentTime; try { a.g.gain.cancelScheduledValues(t); a.g.gain.setValueAtTime(a.g.gain.value, t); a.g.gain.linearRampToValueAtTime(0, t + fade); a.n.stop(t + fade + 0.05); } catch (_) {}
}
async function syncAudio() {
  const c = currentCaseId && CASES[currentCaseId]; const gg = c && G(c.id); const src = c && (c.ambienceStorm && gg && gg.weather === 'storm' ? c.ambienceStorm : c.ambience);
  const want = S.settings.sound && src && !document.hidden;
  const my = ++AU.token;
  if (!want) { stopAmb(); return; }
  const ctx = audioCtx(); if (!ctx) return;
  if (AU.amb && AU.ambSrc === src) { AU.amb.g.gain.setTargetAtTime(vol('music') * 0.9, ctx.currentTime, 0.2); return; }
  stopAmb(0.6);
  let buf; try { buf = await loadBuf(src); } catch (_) { return; }
  if (my !== AU.token || !buf) return; // w międzyczasie zmieniono ustawienia lub sprawę
  const n = ctx.createBufferSource(); n.buffer = buf; n.loop = true;
  const [ls, le] = loopBounds(buf); n.loopStart = ls; n.loopEnd = le;
  const g = ctx.createGain(); g.gain.value = 0; n.connect(g).connect(ctx.destination);
  n.start(0, ls); g.gain.linearRampToValueAtTime(vol('music') * 0.9, ctx.currentTime + 2.5);
  AU.amb = { n, g }; AU.ambSrc = src;
}
function duck(on) { if (!AU.amb || !AU.ctx) return; try { AU.amb.g.gain.setTargetAtTime(vol('music') * (on ? 0.22 : 0.9), AU.ctx.currentTime, 0.35); } catch (_) {} }
/* głosy świadków: plik = <voiceDir>/<id pytania lub zeznania>.mp3, odmowy: <osoba>-deflect-<n>.mp3 */
const voicesOn = () => S.settings.voices !== false;
function caseMedia(c) { const L = []; if (!c) return L; if (c.voice && c.voice.brief) L.push(c.voice.brief); (c.evidence || []).forEach(e => { if (e.audio && e.audio.src) L.push(e.audio.src); }); if (c.introVideo) L.push(c.introVideo, c.introVideo.replace(/\.mp4$/, '.webp'));
  (c.breakthroughs || []).forEach(b => { if (b.video) L.push(b.video, b.video.replace(/\.mp4$/, '.webp')); });
  if (c.voiceDir) c.people.forEach(p => { [...p.questions, ...((c.tableMode && c.tableMode.questions && c.tableMode.questions[p.id]) || [])].forEach(q => L.push(`${c.voiceDir}/${q.id}.mp3`)); p.statements.filter(x => x.response).forEach(x => L.push(`${c.voiceDir}/${x.id}.mp3`)); (p.deflect || []).forEach((_, i) => L.push(`${c.voiceDir}/${p.id}-deflect-${i}.mp3`)); });
  return [...new Set(L)]; }
const prefetched = new Set();
const cachedMedia = new Set(); // ścieżki nagrań i filmów zapisanych w pamięci offline
const mediaKey = u => { try { return new URL(u, location.href).pathname; } catch (_) { return u; } };
const mediaOK = u => !!u && (navigator.onLine !== false || cachedMedia.has(mediaKey(u)));
if ('caches' in window) caches.open('slad-' + VERSION).then(c => c.keys()).then(K => K.forEach(r => { const pth = new URL(r.url).pathname; if (/\.(mp3|mp4)$/.test(pth)) cachedMedia.add(pth); })).catch(() => {});
async function prefetchMedia(c) { // zapis nagrań i filmów sprawy do pamięci offline, w tle i po kolei
  if (!c || prefetched.has(c.id) || !('caches' in window) || (navigator.connection && navigator.connection.saveData)) return; prefetched.add(c.id);
  try { const cache = await caches.open('slad-' + VERSION); for (const u of caseMedia(c)) { if (await cache.match(u)) { cachedMedia.add(mediaKey(u)); continue; } try { const r = await fetch(u); if (r.ok && r.status === 200) { await cache.put(u, r); cachedMedia.add(mediaKey(u)); } } catch (_) {} await new Promise(r => setTimeout(r, 40)); } } catch (_) {}
}
function voiceFor(c, pid, m) {
  if (!c || !c.voiceDir || !m || m.t === 'q') return null; if (m.v) return m.v;
  const p = c.person[pid]; if (!p) return null;
  if (m.t === 'a') { const q = p.questions.find(x => x.a === m.text) || ((c.tableMode && c.tableMode.questions && c.tableMode.questions[pid]) || []).find(x => x.a === m.text); return q ? `${c.voiceDir}/${q.id}.mp3` : null; }
  if (m.t === 'break') { const st = p.statements.find(x => x.response === m.text); return st ? `${c.voiceDir}/${st.id}.mp3` : null; }
  if (m.t === 'deflect') { const i = (p.deflect || []).indexOf(m.text); return i >= 0 ? `${c.voiceDir}/${pid}-deflect-${i}.mp3` : null; }
  return null;
}
const VO = typeof Audio !== 'undefined' ? new Audio() : null; let voTok = 0; // jeden odtwarzacz: iPhone odblokowuje go przy pierwszym dotknięciu
function speak(src, btn) {
  stopVoice(); if (!VO || !src || !mediaOK(src)) { if (btn && src) toast('Nagranie niedostępne bez internetu', 'Odsłuchacie je po połączeniu z siecią.', 'Głos'); return; }
  const tok = ++voTok; VO.src = src; VO.volume = vol('voice'); window.__voice = VO; duck(true);
  document.querySelectorAll('.vplay.on').forEach(b => b.classList.remove('on')); if (btn) btn.classList.add('on');
  const done = () => { if (tok !== voTok) return; window.__voice = null; duck(false); if (btn) btn.classList.remove('on'); };
  VO.onended = VO.onerror = done; VO.onpause = () => { if (!VO.ended) done(); }; VO.play().catch(done);
}
function stopVoice() { voTok++; const v = window.__voice; if (v) { try { v.pause(); } catch (_) {} window.__voice = null; } document.querySelectorAll('.vplay.on').forEach(b => b.classList.remove('on')); duck(false); }
async function sfx(name = 'paper') {
  if (!S.settings.sound) return;
  try { const ctx = audioCtx(); const b = await loadBuf(`assets/audio/sfx-${name}.mp3`); if (!ctx || !b) return;
    const n = ctx.createBufferSource(); n.buffer = b; const g = ctx.createGain(); g.gain.value = vol('fx'); n.connect(g).connect(ctx.destination); n.start(); } catch (_) {}
}
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (S.settings.sound && (!AU.amb || (AU.ctx && AU.ctx.state !== 'running'))) syncAudio(); }, { passive: true }));
/* blokada powiększania strony gestem (iOS ignoruje user-scalable=no) — poza podglądem zdjęcia */
const zoomOK = e => !!(e.target && e.target.closest && e.target.closest('.zoom'));
['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, e => { if (!zoomOK(e)) e.preventDefault(); }, { passive: false }));
document.addEventListener('touchmove', e => { if ((e.touches.length > 1 || (e.scale && e.scale !== 1)) && !zoomOK(e)) e.preventDefault(); }, { passive: false });
document.addEventListener('wheel', e => { if (e.ctrlKey && !zoomOK(e)) e.preventDefault(); }, { passive: false });
document.addEventListener('visibilitychange', () => { if (!AU.ctx) return; if (document.hidden) AU.ctx.suspend().catch(() => {}); else { AU.ctx.resume().catch(() => {}); syncAudio(); } });

/* ---------- toasty ---------- */
function toast(title, sub, label = 'Akta', evId) {
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `<span class="stamp">${esc(label)}</span><div><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`;
  if (evId) { t.style.cursor = 'pointer'; t.onclick = () => openOv({ type: 'ev', id: evId }); }
  const box = $('#toasts'); box.appendChild(t); while (box.children.length > 3) box.firstElementChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 3400);
}

/* ---------- routing ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  return { name: h[0] || 'home', id: h[1], sub: h[2] };
}
function go(path) { if (location.hash !== '#/' + path) location.hash = '#/' + path; else render(); }
window.addEventListener('hashchange', () => { stopVoice(); ovStack = []; renderOv(); render(); });

/* ---------- nakładki (stos, z obsługą przycisku Wstecz) ---------- */
let ovStack = [];
function openOv(o) { ovStack.push(o); history.pushState({ ov: ovStack.length }, '', location.href); renderOv(); }
function closeOv() { if (!ovStack.length) return; if (history.state && history.state.ov) history.back(); else { ovStack.pop(); renderOv(); } }
window.addEventListener('popstate', () => { const depth = (history.state && history.state.ov) || 0; if (ovStack.length > depth) { ovStack = ovStack.slice(0, depth); renderOv(); } });
const topOv = () => ovStack[ovStack.length - 1];

/* ---------- render główny ---------- */
const app = () => $('#app');
async function render() {
  const r = route(); applySettings();
  try {
    if (r.name === 'teczka' && r.id) { currentCaseId = null; await renderFolder(r.id); }
    else if (r.name === 'sprawa' && r.id) { currentCaseId = r.id; await renderIntro(r.id); }
    else if (r.name === 'gra' && r.id) { currentCaseId = r.id; await renderGame(r.id, r.sub || 'akta'); }
    else if (r.name === 'kronika') { currentCaseId = null; await renderChronicle(); }
    else { currentCaseId = null; await renderHome(); }
  } catch (err) {
    console.error(err);
    app().innerHTML = `<div class="section"><div class="empty"><h2>Nie udało się otworzyć akt</h2><p>${esc(err.message)}</p><p>Sprawdź połączenie przy pierwszym uruchomieniu — potem gra działa offline.</p><button class="btn" data-a="home">Wróć do archiwum</button></div></div>`;
  }
  document.body.classList.toggle('locked', r.name === 'gra');
  syncAudio();
}

/* ---------- ekran główny ---------- */
async function renderHome() {
  const cat = await getCatalog();
  const c1 = cat[0];
  const cards = cat.map(k => {
    const g = G(k.id);
    const status = !k.ready ? '' : g && g.report ? `<span class="chip status">Zamknięta · ${g.report.total} pkt</span>` : g ? '<span class="chip red status">W toku</span>' : '';
    return `<button class="case-card ${k.ready ? '' : 'soon'}" data-a="${k.ready ? 'open-case' : 'soon'}" data-id="${k.id}">
      <div class="cv" style="background-image:url('${esc(k.cover)}')"><span class="num">AKTA · ${esc(k.id)}</span>${k.ready ? '' : '<span class="seal">Ś</span>'}</div>
      ${status}
      <div class="body"><h3>${esc(k.title)}</h3><div class="tl">${esc(k.tagline)}</div>
      <div class="meta"><span class="chip">${esc(k.duration)}</span><span class="chip">${esc(k.players)} graczy</span><span class="chip">${k.ready ? esc(k.difficulty) : 'W przygotowaniu'}</span></div></div></button>`;
  }).join('');
  app().innerHTML = `<div class="home">
   <header class="hero"><div class="hero-bg" style="background-image:url('assets/art/001-manor.webp')"></div>
    <div class="hero-top"><span class="mini">Wydział spraw niewyjaśnionych</span><button class="icon-btn" data-a="settings" aria-label="Ustawienia">${I.gear}</button></div>
    <div class="hero-inner"><div class="logo">ŚLAD</div><div class="tag">Interaktywna gra detektywistyczna · 1–6 graczy</div>
     <p class="lead">Każda sprawa ma swoją prawdę. Wy macie jedną noc, żeby ją odkryć.</p>
     <div class="actions"><button class="btn" data-a="open-case" data-id="${c1.id}">${G(c1.id) ? 'Wróć do śledztwa' : 'Otwórz sprawę 001'}</button><button class="btn ghost" data-a="how">Jak grać</button><button class="btn ghost" data-a="chronicle">Kronika wydziału</button></div></div>
   </header>
   <section class="section"><div class="section-head"><div><div class="eyebrow">Archiwum</div><h2>Akta spraw</h2></div></div><div class="cases">${cards}</div></section>
   <section class="section" id="how"><div class="section-head"><div><div class="eyebrow">Przy jednym stole</div><h2>Jak się gra</h2></div></div>
    <div class="how">
     <div class="step"><span class="eyebrow">01</span><b>Wybierzcie tryb</b><p><b style="display:inline;font-family:inherit;font-size:inherit">Wspólny stół</b> — wszystko na jednym ekranie, idealny we dwoje przy telewizorze. <b style="display:inline;font-family:inherit;font-size:inherit">Telewizor + telefony</b> — każdy ma w telefonie tajne akta, które widzi tylko on.</p></div>
     <div class="step"><span class="eyebrow">02</span><b>Śledztwo</b><p>Przeszukujcie miejsca, przesłuchujcie świadków, łamcie kłamstwa dowodami. Każdy ruch się liczy.</p></div>
     <div class="step"><span class="eyebrow">03</span><b>Dedukcja</b><p>Zagadki nie mają odpowiedzi w pytaniu. Trzeba połączyć dwa, trzy dokumenty — i nie dać się złapać w pułapki.</p></div>
     <div class="step"><span class="eyebrow">04</span><b>Akt oskarżenia</b><p>Wskażcie sprawcę, narzędzie, godzinę i motyw — i podeprzyjcie je dowodami. Raport oceni każdy wniosek.</p></div>
    </div></section>
   <footer class="foot"><span>ŚLAD · wersja ${VERSION}</span><span>Wszystkie postacie i zdarzenia są fikcyjne</span></footer></div>`;
}

/* ---------- wprowadzenie do sprawy ---------- */
let setupCount = 2; let setupNames = []; let setupMode = null; let setupDiff = 'sledczy';
function prologueHTML(c) {
  const P = c.intro && c.intro.prologue; if (!P) return '';
  return `<article class="paper brief prologue"><span class="stamp">Prolog</span><div class="eyebrow" style="color:var(--red)">${esc(P.kicker)}</div><h2>${esc(P.title)}</h2>${P.paras.map((x, i) => `<p${i === P.paras.length - 1 ? ' class="pro-last"' : ''}>${esc(x)}</p>`).join('')}</article>`;
}
async function renderIntro(id) {
  const c = await getCase(id); const g = G(id);
  if (!setupNames.length) setupNames = ['', '', '', '', '', ''];
  const names = Array.from({ length: setupCount }, (_, i) => `<div class="field"><label for="pn${i}">Gracz ${i + 1}</label><input class="input" id="pn${i}" data-name="${i}" maxlength="18" placeholder="Imię gracza ${i + 1}" value="${esc(setupNames[i])}"></div>`).join('');
  const rules = [...c.intro.rules, ...(setupMode && c.intro.modeRules ? [c.intro.modeRules[setupMode]] : [])];
  const tiles = Object.entries(MODES).map(([k, m]) => `<button class="mode ${setupMode === k ? 'on' : ''}" aria-pressed="${setupMode === k}" data-a="mode" data-m="${k}">
     <span class="mode-ic">${k === 'table' ? I.table : I.phones}</span><b>${esc(m.name)}</b><small>${esc(m.sub)}</small>
     <ul>${m.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><span class="mode-pick">${setupMode === k ? 'Wybrano' : 'Wybierz ten tryb'}</span></button>`).join('');
  const inProgress = g && !['distribute', 'qr'].includes(g.phase);
  app().innerHTML = `<div class="intro">
   <div class="intro-hero">${c.introVideo && S.settings.motion !== 'off' && mediaOK(c.introVideo) ? `<video src="${esc(c.introVideo)}" poster="${esc(c.introVideo.replace(/\.mp4$/, '.webp'))}" autoplay muted loop playsinline preload="auto" aria-label="${esc(c.title)}"></video>` : `<img src="${esc(c.keyart || c.art || c.cover)}" alt="${esc(c.title)} — plansza tytułowa">`}<button class="icon-btn back" data-a="home" aria-label="Archiwum">${I.back}</button></div>
   <div class="intro-wrap">
    ${prologueHTML(c)}
    <article class="paper brief"><span class="stamp">Ściśle tajne</span>
     <div class="eyebrow" style="color:var(--red)">Akta sprawy ${esc(c.id)} · ${esc(c.genre)}</div>
     <h1>${esc(c.title)}</h1><p class="lead tw">${esc(c.intro.lead)}</p>
     ${c.voice && c.voice.brief ? `<button class="btn small ghost voice-btn" data-a="voice" data-src="${esc(c.voice.brief)}">${I.sound} <span class="vl">Odsłuchaj briefing szefa wydziału</span></button>` : ''}
     ${c.intro.brief.map(p => `<p>${esc(p)}</p>`).join('')}
     <h4>Zadanie zespołu</h4><ol>${c.intro.task.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
     <h4>Parametry</h4><p>${esc(c.duration)} · ${esc(c.players)} graczy · trudność: ${esc(c.difficulty)}</p>
    </article>
    ${inProgress ? `<div class="setup"><div class="eyebrow">Śledztwo w toku · ${esc((MODES[g.mode] || { name: 'przekazywanie urządzenia' }).name)}</div><h3>${g.report ? 'Sprawa zamknięta' : 'Wróćcie do akt'}</h3>
      <p class="muted">Zespół: ${g.players.map(p => esc(p.name)).join(', ')} · ${c.clock ? `godzina w grze: ${fmtHM(nowMin(c, g))}` : `ruchy: ${g.actions}`}${g.report ? ` · wynik: ${g.report.total} pkt` : ''}</p>
      <div class="row-actions"><button class="btn" data-a="continue" data-id="${c.id}">${g.report ? 'Zobacz raport' : 'Kontynuuj śledztwo'}</button><button class="btn ghost" data-a="restart" data-id="${c.id}">Zacznij od nowa</button></div></div>` :
    `<div class="setup"><div class="eyebrow">Krok 1 z 2</div><h3>Jak gracie?</h3>
      <div class="modes">${tiles}</div>
      <button class="tv-chip" data-a="tv" aria-pressed="${!!S.settings.tv}"><span class="switch" aria-hidden="true" aria-pressed="${!!S.settings.tv}"></span><span><b>Tryb telewizora</b> — większy tekst, czytelny z kanapy. ${S.settings.tv ? 'Włączony.' : 'Włącz, jeśli gracie na telewizorze.'} Zmienisz go też w ustawieniach (⚙).</span></button>
    </div>
    ${setupMode ? `<div class="setup"><div class="eyebrow">Krok 2 z 2</div><h3>Kto siada do stołu?</h3>
      <p class="muted">${setupMode === 'table' ? 'Imiona przydadzą się do podziału ról w zespole. Każdy dostanie funkcję, która podpowiada, czym się zająć. Można grać także w pojedynkę.' : 'Za chwilę na ekranie pojawi się kod QR dla każdego gracza. Każdy skanuje swój — i nie pokazuje telefonu reszcie.'}</p>
      <div class="count" role="group" aria-label="Liczba graczy">${(setupMode === 'table' ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6]).map(n => `<button aria-pressed="${n === setupCount}" data-a="count" data-n="${n}">${n}</button>`).join('')}</div>
      <div class="names">${names}</div>
      <div class="eyebrow" style="margin-top:18px">Poziom trudności</div>
      <div class="diffs">${Object.entries(DIFFS).map(([k, d]) => `<button class="diff ${setupDiff === k ? 'on' : ''}" aria-pressed="${setupDiff === k}" data-a="diff" data-k="${k}"><b>${esc(d.name)}</b><small>${esc(d.sub)}</small></button>`).join('')}</div>
      <details class="rules"><summary>Zasady tej sprawy</summary><ul>${rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>
      <button class="btn block" data-a="begin" data-id="${c.id}">${setupMode === 'table' ? 'Rozpocznij śledztwo' : 'Rozdaj tajne akta'}</button></div>` : ''}`}
   </div></div>`;
  const tw = app().querySelector('.tw');
  if (tw && S.settings.motion !== 'off' && !inProgress && !tw.dataset.done) { const full = tw.textContent; tw.dataset.done = 1; tw.textContent = ''; tw.classList.add('typing'); let k = 0; const step = () => { if (!document.body.contains(tw)) return; k += 2; tw.textContent = full.slice(0, k); if (k < full.length) setTimeout(step, 22); else tw.classList.remove('typing'); }; setTimeout(step, 300); }
}

/* --- rozdanie kodów QR (Telewizor + telefony) --- */
const b64u = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
function folderURL(c, g, i) {
  const pl = g.players[i];
  const payload = b64u(JSON.stringify({ c: c.id, n: pl.name, r: pl.role, e: g.priv[i] || [], s: g.created, ...(c.db ? { sv: [...solvedSet()] } : {}) }));
  return location.href.split('#')[0] + '#/teczka/' + payload;
}
function qrSVG(text) {
  if (typeof qrcode !== 'function') return '<p class="muted">Generator kodów QR niedostępny.</p>';
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 6, margin: 3, scalable: true });
}
function renderQR(c, g) {
  app().innerHTML = `<div class="qr-screen"><div class="eyebrow">Telewizor + telefony · rozdanie tajnych akt</div>
   <h2>Zeskanujcie swoje teczki</h2>
   <p class="muted">Każdy otwiera aparat w telefonie, celuje w kod ze swoim imieniem i dotyka linku. Nie pokazujcie sobie telefonów. Kod działa też później — znajdziecie go w <b>Analiza → Tajne akta</b>.</p>
   <div class="qr-grid">${g.players.map((pl, i) => `<div class="qr-card"><div class="qr">${qrSVG(folderURL(c, g, i))}</div><b>${esc(pl.name)}</b><small>${esc(ROLES.find(r => r.id === pl.role).name)}</small>
     <button class="btn small ghost" data-a="priv" data-i="${i}">Nie mam telefonu — pokaż tutaj</button></div>`).join('')}</div>
   <button class="btn" data-a="qr-done">Wszyscy mają swoje akta — zaczynamy</button></div>`;
}

/* --- teczka gracza na jego telefonie --- */
let FOLDER = null, folderTab = 'files';
async function renderFolder(payload) {
  let d; try { d = JSON.parse(unb64u(payload)); } catch (_) { app().innerHTML = '<div class="section"><div class="empty"><h2>Nieprawidłowy kod</h2><p>Zeskanujcie kod jeszcze raz z głównego ekranu.</p></div></div>'; return; }
  const c = await getCase(d.c); const role = ROLES.find(r => r.id === d.r) || ROLES[0];
  const g = { created: d.s };
  let html = `<div class="folder"><div class="folder-top"><div class="logo">ŚLAD</div><span class="stamp" style="color:#e8695e;border-color:#e8695e">Tylko dla: ${esc(d.n)}</span></div>
   <p class="muted">Sprawa ${esc(c.id)} · ${esc(c.title)}. Nie pokazuj tego ekranu innym graczom. Gra toczy się na wspólnym ekranie — tutaj masz tylko swoje tajne akta.</p>
   <div class="role-card"><span class="eyebrow">Twoja funkcja w zespole</span><br><b>${esc(role.name)}</b><p class="muted" style="margin:.4em 0 0">${esc(role.tip)}</p></div>
   <p style="margin-top:18px">Chcesz pokazać dokument wszystkim? Na wspólnym ekranie wybierz <b>Analiza → Tajne akta → Ujawnij dokument</b> i wpisz jego kod.</p>
   ${(d.e || []).filter(id => c.ev[id]).map(id => `<div class="code-tag">Kod do ujawnienia: <b>${esc(codeFor(g, id))}</b></div>${docHTML(c, c.ev[id], true)}`).join('')}
   ${(() => { const qw = c.report.questions.find(q => q.id === 'r-who'), qm = c.report.questions.find(q => q.id === 'r-motive'); return qw ? `<section class="vote-phone"><div class="eyebrow">Głosowanie zespołu</div><h3>Mój typ</h3><p class="muted">Wybierz po cichu. Pokażesz ekran, gdy wspólny ekran da sygnał.</p>
     <label class="field"><span>Sprawca</span><select class="input" id="v-who">${['<option value="">— wybierz —</option>', ...qw.options.map(o => `<option>${esc(o[1])}</option>`)].join('')}</select></label>
     ${qm ? `<label class="field"><span>Motyw</span><select class="input" id="v-mot">${['<option value="">— wybierz —</option>', ...qm.options.map(o => `<option>${esc(o[1])}</option>`)].join('')}</select></label>` : ''}
     <button class="btn block" data-a="vote-card">Gotowe — schowaj</button><div id="v-card" class="vote-card" hidden></div></section>` : ''; })()}
   <p class="muted" style="text-align:center;margin:30px 0 10px">Możesz zablokować telefon — ta strona zostanie w przeglądarce.</p></div>`;
  if (c.db) { FOLDER = { c, x: dbCtx(c, new Set(d.sv || [])) }; const cut = html.indexOf('<div class="role-card">');
    const tabs = `<div class="tabs fold-tabs"><button data-a="fold-tab" data-t="files" aria-pressed="${folderTab !== 'db'}">Moja teczka</button><button data-a="fold-tab" data-t="db" aria-pressed="${folderTab === 'db'}">${I.db} Terminal baz</button></div>`;
    html = html.slice(0, cut) + tabs + (folderTab === 'db' ? terminalHTML(c, 'f' + d.s, false, null) + '</div>' : html.slice(cut)); }
  app().innerHTML = html;
  const tf = document.querySelector('.term-form'); if (tf) tf.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); handlers['db-search']({ dataset: { k: tf.dataset.k } }); } });
}

/* ---------- gra ---------- */
async function renderGame(id, tab) {
  const g = G(id); const c = variant(await getCase(id), g && g.mode);
  if (!g) return go('sprawa/' + id);
  if (g.phase === 'distribute') return renderDistribute(c, g);
  if (g.phase === 'qr') return renderQR(c, g);
  if (tab === 'raport' && !g.report) return renderShell(c, g, 'analiza', renderReport(c, g));
  if (tab === 'wynik' || (tab === 'raport' && g.report)) { if (!g.report) return go(`gra/${id}/analiza`); return renderShell(c, g, 'analiza', renderResult(c, g)); }
  ensureDbEv(c, g);
  const views = { akta: viewFiles, miejsca: viewPlaces, osoby: viewPeople, analiza: viewAnalysis, tablica: viewBoard, ...(c.db || (c.offline && c.offline.db) ? { bazy: viewBases } : {}) };
  const view = views[tab] || viewFiles;
  renderShell(c, g, views[tab] ? tab : 'akta', view(c, g));
  if (tab === 'tablica') mountBoard(c, g);
  if (tab === 'miejsca' && c.map) { const ms = $('#mapsheet'), n = nodeOf(c, posOf(c, g)); if (ms && n && ms.scrollWidth > ms.clientWidth) ms.scrollLeft = Math.max(0, n.x / c.map.w * ms.scrollWidth - ms.clientWidth / 2); }
  if (tab === 'bazy') { const tf = document.querySelector('.term-form'); if (tf) tf.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); handlers['db-search']({ dataset: { k: tf.dataset.k } }); } }); }
}
function renderShell(c, g, tab, inner) {
  if (!prefetched.has(c.id)) setTimeout(() => prefetchMedia(c), 4000);
  const n = unread(g, c);
  const tabs = [['akta', 'Akta', I.files], ['miejsca', 'Miejsca', I.map], ['osoby', 'Osoby', I.people], ...(c.db || (c.offline && c.offline.db) ? [['bazy', 'Bazy', I.db]] : []), ['analiza', 'Analiza', I.brain], ['tablica', 'Tablica', I.board]];
  const keepScroll = app().querySelector('.main') && app().dataset.tab === tab ? app().querySelector('.main').scrollTop : 0;
  app().dataset.tab = tab;
  app().innerHTML = `<div class="shell">
   <header class="topbar"><button class="icon-btn" data-a="home" aria-label="Archiwum">${I.back}</button>
    <div class="t"><small>Akta ${esc(c.id)}${g.report ? ' · zamknięta' : ''}</small><b>${esc(c.title)}</b></div>
    ${c.clock ? `<button class="moves clock${stormy(c, g) ? ' storm' : ''}" data-a="clock" title="Zegar w grze — plan dnia" aria-label="Zegar: ${fmtHM(nowMin(c, g))}">${stormy(c, g) ? '❄ ' : ''}Godzina<b>${fmtHM(nowMin(c, g))}</b></button>` : `<div class="moves" title="Ruchy śledcze">Ruchy<b>${g.actions}</b></div>`}
    ${g.report ? '' : `<button class="icon-btn" data-a="trop" aria-label="Trop — podpowiedź">${I.bulb}</button>`}
    <button class="icon-btn hide-sm" data-a="sound" aria-label="Dźwięk">${S.settings.sound ? I.sound : I.mute}</button>
    <button class="icon-btn" data-a="case-menu" aria-label="Menu sprawy">${I.menu}</button></header>
   <nav class="nav" aria-label="Sekcje śledztwa"><div class="brand-rail"><div class="logo">ŚLAD</div><small>Akta ${esc(c.id)}</small></div>
    ${tabs.map(([k, l, ic]) => `<button data-a="tab" data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic}<span>${l}</span>${k === 'akta' && n ? `<span class="badge">${n}</span>` : ''}</button>`).join('')}</nav>
   <main class="main" id="main"><div class="main-inner">${inner}</div></main></div>`;
  if (keepScroll) app().querySelector('.main').scrollTop = keepScroll;
}

/* --- dystrybucja tajnych akt --- */
let distRevealed = false;
function renderDistribute(c, g) {
  const p = g.players[g.distIdx]; const role = ROLES.find(r => r.id === p.role);
  if (!distRevealed) {
    app().innerHTML = `<div class="pass"><div class="eyebrow">Tajne akta · ${g.distIdx + 1} z ${g.players.length}</div>
     <p>Przekażcie urządzenie graczowi:</p><div class="who">${esc(p.name)}</div><p>Pozostali niech nie patrzą. Złam pieczęć, gdy trzymasz urządzenie tylko ty.</p>
     <button class="seal" data-a="dist-open" aria-label="Złam pieczęć">Ś</button><span class="eyebrow">Dotknij pieczęci</span></div>`;
    return;
  }
  app().innerHTML = `<div class="pass" style="justify-content:flex-start"><div class="eyebrow">Tylko dla: ${esc(p.name)}</div>
   <div class="role-card"><span class="eyebrow">Twoja funkcja w zespole</span><br><b>${esc(role.name)}</b><p class="muted" style="margin:.4em 0 0">${esc(role.tip)}</p></div>
   <p style="margin-top:18px">Twoje tajne akta. Zapamiętaj je. Później możesz je przeczytać ponownie i ujawnić zespołowi w zakładce <b>Analiza → Tajne akta</b>.</p>
   <div class="private-list">${g.priv[g.distIdx].map(id => docHTML(c, c.ev[id], true)).join('')}</div>
   <button class="btn" data-a="dist-next">${g.distIdx + 1 < g.players.length ? 'Zamknij teczkę i przekaż dalej' : 'Zamknij teczkę i zacznij śledztwo'}</button></div>`;
  $('.pass').scrollTop = 0;
}

/* --- dokument --- */
function blocksHTML(body, pin) { // pin = id dowodu → przy każdym fragmencie jest pinezka „Przypnij na tablicę”
  const fp = (b, sub) => pin ? `<button class="fpin" data-a="pin-frag" data-id="${esc(pin)}" data-b="${b}" data-s="${sub}" aria-label="Przypnij ten fragment na tablicę" title="Przypnij fragment na tablicę">${I.pin}</button>` : '';
  const pc = pin ? ' pinnable' : '';
  return (body || []).map((b, i) => {
    if (typeof b === 'string') return `<p class="${pc.trim()}">${esc(b)}${fp(i, -1)}</p>`;
    if (b.h) return `<h5>${esc(b.h)}</h5>`;
    if (b.kv) return `<dl class="kv">${b.kv.map(([k, v], j) => `<dt>${esc(k)}</dt><dd class="${pc.trim()}">${esc(v)}${fp(i, j)}</dd>`).join('')}</dl>`;
    if (b.log) return `<div class="log">${b.log.map((l, j) => `<span class="ln${pc}"><span class="lw">${esc(l)}</span><span class="lc">${esc(l.trim().replace(/\s{2,}/g, ' · '))}</span>${fp(i, j)}</span>`).join('')}</div>`;
    if (b.quote) return `<blockquote class="quote${pc}">${esc(b.quote)}${b.by ? `<cite>— ${esc(b.by)}</cite>` : ''}${fp(i, -1)}</blockquote>`;
    if (b.note) return `<div class="note${pc}">${esc(b.note)}${fp(i, -1)}</div>`;
    return '';
  }).join('');
}
function docHTML(c, e, compact) {
  const kind = e.private ? 'Tajne akta' : e.testimony ? 'Protokół' : 'Dowód';
  return `<article class="paper doc"><div class="dh"><div><small>Akta ${esc(c.id)} · ${kind} ${esc(evNo(e.id))}</small><h3>${esc(e.title)}</h3></div><span class="stamp">${esc(e.type)}</span></div>
   ${imgsOf(e).length ? `<div class="photos">${imgsOf(e).map((src, i) => `<figure class="photo${e.wide ? ' wide' : ''}" style="--rot:${i % 2 ? '1.6deg' : '-1.2deg'}"><button class="zoomable" data-a="pzoom" data-src="${esc(src)}" aria-label="Powiększ zdjęcie"><img src="${esc(src)}" alt="${esc(e.title)}" loading="lazy"><span class="zoom-ic">⤢</span></button></figure>`).join('')}</div>` : ''}
   ${compact ? '' : `<p style="font-style:italic;color:var(--paperMuted);margin-top:0">${esc(e.summary)}</p>`}${blocksHTML(e.body, compact ? null : e.id)}${e.audio && !compact ? `<button class="btn small listen-btn" data-a="listen" data-id="${esc(e.id)}">${I.sound} Odsłuchaj i analizuj nagranie</button>` : ''}${e.mark && !compact ? `<button class="amark ${(S.marks || {})[c.id] ? 'got' : ''}" data-a="amark" data-c="${esc(c.id)}" data-l="${esc(e.mark)}" title="Ta pieczęć nie należy do sprawy."><span class="amark-ic">${I.key || '⚿'}</span><span>ARCH.</span><b>${esc(e.mark)}</b></button>` : ''}</article>`;
}

/* --- AKTA --- */
let filesFilter = 'all';
const evNo = id => id.startsWith('db:') ? 'WYDRUK' : id.toUpperCase();
const imgsOf = e => !e.img ? [] : Array.isArray(e.img) ? e.img : [e.img];
function evCard(c, g, id) {
  const e = c.ev[id]; const isNew = !g.read.includes(id); const im = imgsOf(e)[0];
  return `<button class="ev ${e.testimony ? 'testimony' : ''} ${e.private ? 'private' : ''}" style="--rot:${rot(id)}" data-a="ev" data-id="${id}">
   ${isNew ? '<span class="new">NOWE</span>' : ''}${im ? `<span class="thumb" style="background-image:url('${esc(im)}')"></span>` : ''}<span class="type">${esc(e.type)}</span><h4>${esc(e.title)}</h4><p>${esc(e.summary)}</p><span class="id">${esc(evNo(id))}</span></button>`;
}
function viewFiles(c, g) {
  let ids = visibleEvidence(g, c).slice().reverse();
  const counts = { all: ids.length, docs: ids.filter(i => !c.ev[i].testimony && !c.ev[i].private).length, test: ids.filter(i => c.ev[i].testimony).length, priv: ids.filter(i => c.ev[i].private).length };
  if (filesFilter === 'docs') ids = ids.filter(i => !c.ev[i].testimony && !c.ev[i].private);
  if (filesFilter === 'test') ids = ids.filter(i => c.ev[i].testimony);
  if (filesFilter === 'priv') ids = ids.filter(i => c.ev[i].private);
  const total = c.evidence.length;
  return `<div class="page-head"><div><div class="eyebrow">Materiał dowodowy</div><h2>Akta sprawy</h2><p>Zebrane dokumenty, fotografie i protokoły${c.mode === 'table' ? '' : ' oraz ujawnione tajne akta'}. Zebrano ${visibleEvidence(g, c).filter(i => !i.startsWith('db:')).length} z ${total} pozycji.</p></div></div>
   <div class="tabs" role="group">${[['all', 'Wszystkie'], ['docs', 'Dowody'], ['test', 'Protokoły'], ...(c.mode === 'table' ? [] : [['priv', 'Ujawnione tajne']])].map(([k, l]) => `<button aria-pressed="${filesFilter === k}" data-a="filter" data-f="${k}">${l} · ${counts[k]}</button>`).join('')}</div>
   ${ids.length ? `<div class="ev-grid">${ids.map(id => evCard(c, g, id)).join('')}</div>` : '<div class="empty">Brak materiałów w tej kategorii.</div>'}`;
}


/* --- PLAN MIEJSCA ZDARZENIA (szkic SVG z danych sprawy) --- */
const planView = {};
function spotLoc(c, sid) { const l = c.locations.find(l => l.spots.some(s => s.id === sid)); return l ? l.id : null; }
function spotNo(c, sid) { const l = c.locations.find(l => l.spots.some(s => s.id === sid)); return l ? l.spots.findIndex(s => s.id === sid) + 1 : 0; }
function planSvg(c, g, v) {
  const n = x => Math.round(x * 10) / 10;
  const out = [];
  const lbl = (x, y, t, cls, extra = '') => `<text class="${cls}" x="${n(x)}" y="${n(y)}" ${extra}>${esc(t)}</text>`;
  v.items.forEach(it => {
    if (it.req && it.t !== 'body' && !has(g, c, it.req)) return;
    if (it.unless && has(g, c, it.unless)) return;
    if (it.t === 'room') {
      const live = it.loc && c.loc[it.loc];
      const lx = it.lx != null ? it.lx : it.x + it.w / 2, ly = it.ly != null ? it.ly : it.y + it.h / 2 + 5;
      out.push(`<g class="pr ${it.cls || ''} ${live ? 'go' : ''}" ${live ? `data-a="loc" data-id="${it.loc}" role="button" tabindex="0" aria-label="${esc(c.loc[it.loc].name)}"` : ''}>
        <rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}"/>${it.label ? lbl(lx, ly, it.label, 'pl') : ''}${it.sub ? lbl(lx, ly + 17, it.sub, 'ps') : ''}</g>`);
    } else if (it.t === 'furn') {
      const cx = it.x + it.w / 2, cy = it.y + it.h / 2;
      out.push(`<g class="pf" ${it.rot ? `transform="rotate(${it.rot} ${cx} ${cy})"` : ''}><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="2"/></g>${it.label ? lbl(it.lx != null ? it.lx : cx, it.ly != null ? it.ly : it.y + it.h + 13, it.label, 'pfl') : ''}`);
    } else if (it.t === 'circ') out.push(`<circle class="pc ${it.cls || ''}" cx="${it.x}" cy="${it.y}" r="${it.r}"/>`);
    else if (it.t === 'door') { const [a, b, x, y] = it.p; out.push(`<line class="pd" x1="${a}" y1="${b}" x2="${x}" y2="${y}"/>`); }
    else if (it.t === 'win') { const [a, b, x, y] = it.p; out.push(`<line class="pwg" x1="${a}" y1="${b}" x2="${x}" y2="${y}"/><line class="pw" x1="${a}" y1="${b}" x2="${x}" y2="${y}"/>`); }
    else if (it.t === 'line') { const [a, b, x, y] = it.p; out.push(`<line class="pln ${it.cls || ''}" x1="${a}" y1="${b}" x2="${x}" y2="${y}"/>`); }
    else if (it.t === 'text') out.push(lbl(it.x, it.y, it.label, 'pn ' + (it.cls || ''), `text-anchor="${it.anchor || 'middle'}" ${it.rot ? `transform="rotate(${it.rot} ${it.x} ${it.y})"` : ''}`));
    else if (it.t === 'body' && has(g, c, it.req)) out.push(it.pose === 'seated'
      ? `<g class="pbody" transform="translate(${it.x} ${it.y}) rotate(${it.rot || 0}) scale(${it.s || 1})"><image href="assets/plan/body-seated.webp" x="-35" y="-26" width="70" height="52"/></g>`
      : `<g class="pbody" transform="translate(${it.x} ${it.y}) rotate(${it.rot || 0}) scale(${it.s || 1})"><image href="assets/plan/body-lying.webp" transform="rotate(90)" x="0" y="-16" width="64" height="32"/></g>`);
  });
  Object.entries(v.spots || {}).forEach(([sid, [x, y]]) => {
    if (!g.spots.includes(sid)) return;
    const lid = spotLoc(c, sid); if (!lid) return;
    out.push(`<g class="mk" data-a="loc" data-id="${lid}" role="button" aria-label="${esc(c.spot[sid] ? c.spot[sid].name : '')}" transform="translate(${x} ${y})"><image href="assets/plan/marker.webp" x="-13" y="-15" width="26" height="28"/><text y="7">${spotNo(c, sid)}</text></g>`);
  });
  return `<svg class="plan" viewBox="0 0 ${v.w} ${v.h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Szkic: ${esc(v.name)}" style="--pw:${v.w}">
    <defs><pattern id="ph" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="rgba(43,34,25,.35)" stroke-width="2"/></pattern>
    <pattern id="pfo" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.2" fill="rgba(58,90,52,.38)"/><circle cx="13" cy="12" r="2.6" fill="rgba(58,90,52,.3)"/></pattern></defs>
    ${out.join('')}${v.north ? `<image class="pnorth" href="assets/plan/compass.webp" x="${v.w - 80}" y="6" width="72" height="70"/><text class="pn small" x="${v.w - 44}" y="90" text-anchor="middle">N ↑</text>` : ''}</svg>`;
}
function planBlock(c, g) {
  const views = c.plan.views.filter(v => !v.req || has(g, c, v.req)); let i = planView[c.id] || 0; if (!views[i]) i = 0;
  const marks = views.reduce((a, v) => a + Object.keys(v.spots || {}).filter(s => g.spots.includes(s)).length, 0);
  return `<section class="plan-card">
    <div class="plan-top"><div><div class="eyebrow">Szkic miejsca zdarzenia</div><small class="muted">Stuknijcie pomieszczenie, by do niego przejść. Żółte znaczniki — przeszukane punkty (${marks}).</small></div>
    ${views.length > 1 ? `<div class="plan-tabs">${views.map((v, k) => `<button class="chip ${k === i ? 'on' : ''}" data-a="plan-view" data-i="${k}">${esc(v.name)}</button>`).join('')}</div>` : ''}</div>
    <div class="plan-sheet"><img class="pdeco tape-a" src="assets/plan/tape1.webp" alt=""><img class="pdeco tape-b" src="assets/plan/tape2.webp" alt=""><img class="pdeco clip" src="assets/plan/clip.webp" alt=""><div class="plan-hint">← przesuńcie szkic w bok →</div><div class="plan-scroll">${planSvg(c, g, views[i])}</div></div></section>`;
}

/* --- MIEJSCA --- */
const ART_POS = ['30% 45%', '75% 35%', '50% 80%', '15% 70%', '90% 55%', '55% 20%'];
function locArt(c, l, i) { const img = l.img || (i % 2 ? c.cover : (c.art || c.cover)); return `background-image:url('${esc(img)}');background-position:${l.img ? 'center' : ART_POS[i % ART_POS.length]};${l.img ? '' : 'filter:saturate(.6) brightness(.75)'}`; }
function viewPlaces(c, g) {
  return `<div class="page-head"><div><div class="eyebrow">${c.map ? 'Mapa i miejsca' : 'Plan miejsc'}</div><h2>Miejsca</h2><p>${c.clock ? `Przeszukanie punktu trwa ${costTxt(c, 'search')}. Przeszukujecie tylko miejsca w punkcie mapy, w którym właśnie jesteście.` : 'Każde przeszukanie punktu to jeden ruch.'} Niektóre punkty otworzycie dopiero, gdy będziecie wiedzieć, czego szukać.</p></div></div>
  ${c.map ? mapBlock(c, g) : ''}${c.plan ? planBlock(c, g) : ''}
  <div class="loc-grid">${c.locations.map((l, i) => {
    const done = l.spots.filter(s => g.spots.includes(s.id)).length; const away = c.map && l.at && !isHere(c, g, l.at);
    return `<button class="loc${away ? ' away' : ''}" data-a="loc" data-id="${l.id}"><div class="art" style="${locArt(c, l, i)}"></div><div class="in"><div class="k">${String(i + 1).padStart(2, '0')} · ${esc(l.kind)}</div><h3>${esc(l.name)}</h3>${c.map && l.at ? `<small class="loc-at${away ? '' : ' here'}">${away ? '⌖ ' + esc(nodeName(c, l.at)) : '● jesteście tutaj'}</small>` : ''}
     <div class="muted" style="font-size:.88rem">${esc(l.desc)}</div><div class="prog">${l.spots.map(s => `<i class="${g.spots.includes(s.id) ? 'on' : ''}"></i>`).join('')}</div>
     <small class="eyebrow" style="display:block;margin-top:6px">${done}/${l.spots.length} punktów</small></div></button>`;
  }).join('')}</div>`;
}
function spotState(c, g, s) {
  if (g.spots.includes(s.id)) return 'done';
  if (spotGone(c, g, s)) return 'gone';
  if (s.requires && s.requires.puzzle && !has(g, c, s.requires.puzzle)) return 'locked';
  if (s.requires && s.requires.all && !s.requires.all.every(t => has(g, c, t))) return 'locked';
  return 'open';
}
function awayNote(c, g, at) {
  const P = pathTo(c, g, posOf(c, g), at);
  return `<div class="away-note"><b>Jesteście: ${esc(nodeName(c, posOf(c, g)))}.</b> To miejsce jest w punkcie „${esc(nodeName(c, at))}”${P ? ` — przejście ${fmtDur(P.total)}` : ' — przy tej pogodzie nie ma tam przejścia'}. Możecie obejrzeć, co już tu znaleźliście, ale żeby szukać dalej, musicie tam dojść.${P ? `<div class="act"><button class="btn small" data-a="travel" data-id="${at}">Przejdźcie tam (${fmtDur(P.total)})</button></div>` : ''}</div>`;
}
function ovLocation(c, g, id) {
  const l = c.loc[id]; const i = c.locations.indexOf(l); const away = c.map && l.at && !isHere(c, g, l.at);
  if (l.search) return { title: l.name, kicker: l.kind, full: true, body: `<div class="scene" style="${locArt(c, l, i)}"><div class="in"><div class="eyebrow">${esc(l.kind)}</div><h2>${esc(l.name)}</h2></div></div>
   <p style="margin:14px 2px 0;color:#d6cebf">${esc(l.desc)}</p>${away ? awayNote(c, g, l.at) : ''}${lookBlock(c, g, l, away)}` };
  return { title: l.name, kicker: l.kind, full: true, body: `<div class="scene" style="${locArt(c, l, i)}">${l.img ? `<button class="scene-zoom" data-a="pzoom" data-src="${esc(l.img)}" aria-label="Powiększ zdjęcie miejsca">⤢</button>` : ''}<div class="in"><div class="eyebrow">${esc(l.kind)}</div><h2>${esc(l.name)}</h2></div></div>
   <p style="margin:14px 2px 0;color:#d6cebf">${esc(l.desc)}</p>${away ? awayNote(c, g, l.at) : ''}
   <div class="spots">${l.spots.map((s, k) => {
     const st = spotState(c, g, s);
     const found = st === 'done' ? (s.gives || []).filter(e => known(g, e)) : [];
     return `<div class="spot ${st}"><span class="tent">${st === 'gone' ? '✕' : k + 1}</span><div style="flex:1"><b>${esc(s.name)}</b>
       <p>${esc(st === 'locked' ? s.lockedText : st === 'gone' ? s.expiredText : s.text)}</p>
       ${st === 'done' ? `<div class="found-list">${found.map(e => `<button class="chip" data-a="ev" data-id="${e}">${esc(c.ev[e].title)}</button>`).join('')}</div>` : ''}
       ${st === 'open' && !away ? `<div class="act"><button class="btn small" data-a="search" data-id="${s.id}">${id === 'hq' && c.clock ? 'Zapytaj' : 'Przeszukaj'} · ${c.clock ? costTxt(c, id === 'hq' ? 'hq' : 'search') : '1 ruch'}</button></div>` : ''}
       ${st === 'locked' && s.requires.puzzle ? `<div class="act"><button class="btn small ghost" data-a="puzzle-from-spot" data-id="${s.requires.puzzle}">${I.lock} ${esc(c.puzzle[s.requires.puzzle].title)}</button></div>` : ''}
     </div></div>`;
   }).join('')}</div>` };
}
function lookCount(c, g, l) { const ids = Object.keys(l.search.spots); return { all: ids.length, found: ids.filter(id => g.spots.includes(id)).length }; }
function lookBlock(c, g, l, away) {
  const n = lookCount(c, g, l); const seen = g.lookSeen || [];
  return `<div class="look-head"><div><div class="eyebrow">Oględziny na zdjęciu</div><b>Ślady w tym miejscu: ${n.found} z ${n.all}</b></div>${away ? '' : `<button class="btn" data-a="look-open" data-id="${l.id}">${n.found ? 'Wróć do oględzin' : 'Rozpocznij oględziny'}</button>`}</div>
   <div class="spots">${l.spots.map(sp => { const st = spotState(c, g, sp);
     if (st === 'done') { const found = (sp.gives || []).filter(e => known(g, e)); return `<div class="spot done"><span class="tent">✓</span><div style="flex:1"><b>${esc(sp.name)}</b><p>${esc(sp.text)}</p><div class="found-list">${found.map(e => `<button class="chip" data-a="ev" data-id="${e}">${esc(c.ev[e].title)}</button>`).join('')}</div></div></div>`; }
     if (st === 'gone') return `<div class="spot locked gone"><span class="tent">✕</span><div style="flex:1"><b>${esc(sp.name)}</b><p>${esc(sp.expiredText)}</p></div></div>`;
     if ((seen.includes(sp.id) || !l.search.spots[sp.id]) && st === 'locked') return `<div class="spot locked"><span class="tent">${I.lock}</span><div style="flex:1"><b>${esc(sp.name)}</b><p>${esc(sp.lockedText)}</p>${sp.requires.puzzle ? `<div class="act"><button class="btn small ghost" data-a="puzzle-from-spot" data-id="${sp.requires.puzzle}">${I.lock} ${esc(c.puzzle[sp.requires.puzzle].title)}</button></div>` : ''}</div></div>`;
     return `<div class="spot unknown"><span class="tent">?</span><div style="flex:1"><b>Nieodkryty ślad</b><p class="muted">Szukajcie na zdjęciu.</p></div></div>`; }).join('')}</div>`;
}
function lookTap(c, g, l, nx, ny, scale) {
  if (scale < 1.8) return { msg: 'Przybliżcie zdjęcie (co najmniej dwukrotnie), żeby wskazać ślad.' };
  const W = l.search.aspect || 1.5;
  const hit = Object.entries(l.search.spots).find(([, [x, y, r]]) => Math.hypot((nx - x) * W, ny - y) <= r * W);
  if (!hit) return { miss: true };
  const sp = c.spot[hit[0]]; if (g.spots.includes(sp.id)) return { msg: `${sp.name} — już obejrzane.` };
  if (c.map && l.at && !isHere(c, g, l.at)) return { msg: 'Najpierw musicie dojść na miejsce.' };
  if (spotGone(c, g, sp)) return { msg: `${sp.name}: ${sp.expiredText}` };
  if (spotState(c, g, sp) === 'locked') { g.lookSeen = [...new Set([...(g.lookSeen || []), sp.id])]; save(); return { msg: `${sp.name}: ${sp.lockedText}` }; }
  doSearch(c, g, sp.id); return { hit: sp.id };
}
function doSearch(c, g, sid) {
  const s = c.spot[sid]; if (g.spots.includes(sid) || spotState(c, g, s) !== 'open' || !isHere(c, g, c.loc[s.loc] && c.loc[s.loc].at)) return;
  if (!usePower(g, 'search')) spend(c, g, s.loc === 'hq' ? 'hq' : 'search'); g.spots.push(sid); gain(g, c, s.gives); save();
}

/* ---------- ZEGAR W GRZE, MAPA SZLAKÓW, ANALIZA NAGRAŃ (od sprawy 007) ----------
   c.clock = { start: 'RRRR-MM-DD GG:MM', par: 'GG:MM', unit: 10, costs: {search, ask, show, confront, attach, hq, listen, wait}, events: [{id, at, title, text, public, weather, gives}] }
   c.map = { w, h, start, nodes: [{id, name, alt, x, y}], edges: [{a, b, t: [a→b, b→a], storm: [..] | null, name, kind}] }
   miejsce.at / osoba.at = węzeł mapy; punkt.expires = 'GG:MM' (+ expiredText) — po tej godzinie śladu nie da się już zbadać. */
const hm = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + m; };
const fmtHM = mins => { const m = ((Math.round(mins) % 1440) + 1440) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
const fmtDur = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}` : `${m} min`;
const clockStart = c => hm(c.clock.start.split(' ')[1]);
const nowMin = (c, g) => clockStart(c) + ((g && g.mins) || 0);
const costTxt = (c, kind) => c.clock ? fmtDur(c.clock.costs[kind] || 0) : '1 ruch';
const parMin = (c, g) => hm(c.clock.par) - clockStart(c) + (diffOf(g).par + (g.parBonus || 0) + (c.mode === 'table' ? ((c.tableMode || {}).parBonus || 0) : 0)) * (c.clock.unit || 10);
function spend(c, g, kind) { g.actions++; if (c.clock) clockAdvance(c, g, c.clock.costs[kind] || 0); }
function clockAdvance(c, g, m) {
  const before = nowMin(c, g); g.mins = (g.mins || 0) + m; const after = nowMin(c, g);
  (c.clock.events || []).filter(ev => !(g.evDone || []).includes(ev.id) && hm(ev.at) > before && hm(ev.at) <= after)
    .sort((a, b) => hm(a.at) - hm(b.at)).forEach(ev => fireEvent(c, g, ev));
}
function fireEvent(c, g, ev) {
  (g.evDone = g.evDone || []).push(ev.id);
  if (ev.weather) { g.weather = ev.weather; setTimeout(syncAudio, 60); }
  gain(g, c, ev.gives || [], true); (g.clockQ = g.clockQ || []).push(ev.id);
}
function checkClockQ() {
  const r = route(); if (r.name !== 'gra' || !r.id) return; const g = G(r.id); if (!g || !(g.clockQ || []).length || g.report) return;
  const c = caseFor(r.id); if (!c || !c.clock) return;
  const ids = g.clockQ.slice(); g.clockQ = []; save(); sfx('stamp');
  setTimeout(() => openOv({ type: 'events', ids }), 420);
}
const spotGone = (c, g, s) => !!(c.clock && s.expires && !g.spots.includes(s.id) && nowMin(c, g) >= hm(s.expires));
const posOf = (c, g) => (g && g.pos) || (c.map && c.map.start);
const nodeOf = (c, id) => c.map && c.map.nodes.find(n => n.id === id);
const nodeName = (c, id) => (nodeOf(c, id) || {}).name || '';
const isHere = (c, g, at) => !c.map || !at || posOf(c, g) === at;
const stormy = (c, g) => !!(c.clock && g && g.weather === 'storm');
function edgeMin(c, g, e, fwd) { const t = stormy(c, g) && 'storm' in e ? e.storm : e.t; return t ? t[fwd ? 0 : 1] : null; }
function pathTo(c, g, from, to) {
  const dist = { [from]: 0 }, prev = {}, todo = new Set(c.map.nodes.map(n => n.id));
  while (todo.size) {
    let u = null; todo.forEach(n => { if (dist[n] != null && (u == null || dist[n] < dist[u])) u = n; }); if (u == null) break; todo.delete(u); if (u === to) break;
    c.map.edges.forEach(e => [[e.a, e.b, true], [e.b, e.a, false]].forEach(([x, y, f]) => { if (x !== u) return; const m = edgeMin(c, g, e, f); if (m == null) return; if (dist[y] == null || dist[u] + m < dist[y]) { dist[y] = dist[u] + m; prev[y] = [u, e, f]; } }));
  }
  if (dist[to] == null) return null;
  const legs = []; let k = to; while (k !== from) { const [u, e, f] = prev[k]; legs.unshift({ from: u, to: k, e, m: edgeMin(c, g, e, f) }); k = u; }
  return { total: dist[to], legs };
}
function whatsAt(c, g, id) {
  const L = c.locations.filter(l => l.at === id).map(l => l.name), P = c.people.filter(p => p.at === id).map(p => personName(g, p));
  return [L.length ? `Miejsca: ${L.join(', ')}` : '', P.length ? `Osoby: ${P.join(', ')}` : ''].filter(Boolean).join('<br>');
}
function mapSvg(c, g) {
  const M = c.map, pos = posOf(c, g), storm = stormy(c, g); const N = Object.fromEntries(M.nodes.map(n => [n.id, n]));
  const edges = M.edges.map(e => {
    const a = N[e.a], b = N[e.b]; const t = storm && 'storm' in e ? e.storm : e.t; const closed = !t;
    const mx = e.lx != null ? e.lx : (a.x + b.x) / 2, my = e.ly != null ? e.ly : (a.y + b.y) / 2; const d = e.path || `M${a.x} ${a.y} L${b.x} ${b.y}`;
    const l1 = closed ? 'zamknięty' : t[0] === t[1] ? fmtDur(t[0]) : `↑ ${fmtDur(t[0])}`, l2 = closed ? (e.closedWhy || '') : t[0] === t[1] ? '' : `↓ ${fmtDur(t[1])}`;
    return `<g class="me me-${e.kind || 'trail'}${closed ? ' closed' : ''}"><path class="me-bg" d="${d}"/><path d="${d}"/>${e.name ? `<text class="me-n" x="${e.nx != null ? e.nx : mx}" y="${e.ny != null ? e.ny : my - 24}" text-anchor="middle">${esc(e.name)}</text>` : ''}<g class="mt" transform="translate(${mx} ${my})"><rect x="-70" y="${l2 ? -23 : -15}" width="140" height="${l2 ? 46 : 30}" rx="6"/><text y="${l2 ? -3 : 6}">${esc(l1)}</text>${l2 ? `<text y="16" class="s">${esc(l2)}</text>` : ''}</g></g>`;
  }).join('');
  const nodes = M.nodes.map(n => { const here = n.id === pos; const ly = n.ly != null ? n.ly : -22, an = n.anchor || 'middle', lx = n.lx || 0;
    return `<g class="mn${here ? ' here' : ''}" data-a="travel" data-id="${n.id}" role="button" tabindex="0" aria-label="${esc(n.name)}${here ? ' — jesteście tutaj' : ''}" transform="translate(${n.x} ${n.y})">${here ? '<circle class="mp" r="24"/>' : ''}<circle class="mh" r="26"/><circle class="md" r="10"/>
     <text class="mnl" x="${lx}" y="${ly}" text-anchor="${an}">${esc(n.name)}</text>${n.alt ? `<text class="mna" x="${lx}" y="${ly + 21}" text-anchor="${an}">${n.alt} m n.p.m.</text>` : ''}${here ? `<text class="mhere" x="0" y="${n.hy || 46}" text-anchor="middle">jesteście tutaj</text>` : ''}</g>`; }).join('');
  return `<svg class="tmap${storm ? ' storm' : ''}" viewBox="0 0 ${M.w} ${M.h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa szlaków">
    <defs><pattern id="msnow" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="6" r="1.4" fill="rgba(255,255,255,.55)"/><circle cx="15" cy="16" r="1.1" fill="rgba(255,255,255,.45)"/></pattern></defs>
    ${(M.deco || []).map(d => `<path class="mc${d.k ? ' ' + d.k : ''}" d="${d.d}"/>`).join('')}${(M.labels || []).map(l => `<text class="mlab${l.k ? ' ' + l.k : ''}" x="${l.x}" y="${l.y}" text-anchor="middle"${l.r ? ` transform="rotate(${l.r} ${l.x} ${l.y})"` : ''}>${esc(l.t)}</text>`).join('')}
    ${edges}${nodes}${storm ? `<rect class="msnow" x="0" y="0" width="${M.w}" height="${M.h}" fill="url(#msnow)"/>` : ''}</svg>`;
}
function mapBlock(c, g) {
  return `<section class="plan-card map-card"><div class="plan-top"><div><div class="eyebrow">Mapa szlaków · ${stormy(c, g) ? 'śnieżyca' : 'warunki zimowe'}</div><small class="muted">Jesteście: <b>${esc(nodeName(c, posOf(c, g)))}</b> · ${fmtHM(nowMin(c, g))}. Stuknijcie punkt na mapie, żeby tam przejść. Czasy podano dla waszego zespołu w rakietach śnieżnych${c.map.note ? '. ' + esc(c.map.note) : ''}.</small></div></div>
    <div class="map-sheet" id="mapsheet">${mapSvg(c, g)}</div><div class="map-hint">← przesuńcie mapę w bok →</div></section>`;
}
function ovTravel(c, g, id) {
  const n = nodeOf(c, id), from = posOf(c, g); const at = whatsAt(c, g, id);
  if (id === from) return { title: n.name, kicker: 'Mapa szlaków', body: `<p>Jesteście tutaj${n.alt ? `, ${n.alt} m n.p.m.` : ''}.</p>${at ? `<p class="muted">${at}</p>` : ''}<button class="btn" data-a="close">Zostajemy</button>` };
  const P = pathTo(c, g, from, id);
  if (!P) return { title: n.name, kicker: 'Mapa szlaków', body: `<p>Przy obecnej pogodzie ratownik nie poprowadzi was tam żadnym szlakiem.</p><button class="btn" data-a="close">Rozumiem</button>` };
  const now = nowMin(c, g), arr = now + P.total;
  const ahead = (c.clock.events || []).filter(e => e.public && !(g.evDone || []).includes(e.id) && hm(e.at) > now && hm(e.at) <= arr);
  return { title: n.name, kicker: 'Przejście', body: `<ol class="legs">${P.legs.map(l => `<li><b>${esc(nodeName(c, l.from))} → ${esc(nodeName(c, l.to))}</b><span>${esc(l.e.name || 'szlak')} · ${fmtDur(l.m)}</span></li>`).join('')}</ol>
   <p>Czas przejścia: <b>${fmtDur(P.total)}</b>. Na miejscu będziecie o <b>${fmtHM(arr)}</b>.</p>${ahead.length ? `<p class="result-bad" style="margin:10px 0">Po drodze: ${ahead.map(e => `${e.at} — ${esc(e.title)}`).join('; ')}.</p>` : ''}
   ${at ? `<p class="muted">${at}</p>` : ''}<div class="row-actions"><button class="btn" data-a="travel-go" data-id="${id}">Idziemy</button><button class="btn ghost" data-a="close">Zostajemy</button></div>` };
}
function doTravel(c, g, id) {
  const from = posOf(c, g); if (id === from) return null; const P = pathTo(c, g, from, id); if (!P) return null;
  (g.trail = g.trail || []).push([nowMin(c, g), from, id]); g.pos = id; clockAdvance(c, g, P.total); save(); return P;
}
function dayLabel(c, g) { const [d] = c.clock.start.split(' '); const [y, m, dd] = d.split('-').map(Number); const extra = Math.floor(nowMin(c, g) / 1440); const dt = new Date(y, m - 1, dd + extra); return `${DAYS[dt.getDay()]}, ${dt.getDate()} ${MONTHS[dt.getMonth()]}`; }
function ovClock(c, g) {
  const now = nowMin(c, g), done = g.evDone || [], E = c.clock.events || [];
  const pub = E.filter(e => e.public && !done.includes(e.id) && hm(e.at) > now).sort((a, b) => hm(a.at) - hm(b.at)); const past = E.filter(e => done.includes(e.id)).sort((a, b) => hm(a.at) - hm(b.at));
  const C = c.clock.costs; const rows = [['Pytanie albo okazanie dowodu', C.ask], ['Przeszukanie punktu, ślad na zdjęciu', C.search], ['Konfrontacja', C.confront], ['Rozpoznany dźwięk w nagraniu', C.listen], ['Dołączenie wydruku z bazy', C.attach], ...(c.mode === 'table' ? [['Zapytanie do centrali', C.hq]] : [])];
  const pm = parMin(c, g), over = Math.max(0, (g.mins || 0) - pm);
  return { title: fmtHM(now), kicker: `Zegar · ${dayLabel(c, g)}`, body: `<div class="clockface"><b>${fmtHM(now)}</b><small>${esc(dayLabel(c, g))} · ${stormy(c, g) ? 'śnieżyca' : 'pogoda bez opadów'}</small></div>
   ${c.map ? `<p>Jesteście: <b>${esc(nodeName(c, posOf(c, g)))}</b>.</p>` : ''}
   <h4 class="eyebrow" style="margin-top:16px">Zapowiedziane</h4>${pub.length ? `<ul class="clock-list">${pub.map(e => `<li><b>${e.at}</b> ${esc(e.title)}</li>`).join('')}</ul>` : '<p class="muted">Nic więcej nie zapowiedziano.</p>'}
   ${past.length ? `<h4 class="eyebrow" style="margin-top:16px">Co już się wydarzyło</h4><ul class="clock-list">${past.map(e => `<li><b>${e.at}</b> ${esc(e.title)}</li>`).join('')}</ul>` : ''}
   <h4 class="eyebrow" style="margin-top:16px">Ile to trwa</h4><table class="g-table">${rows.map(([k, v]) => `<tr><td>${k}</td><td>${fmtDur(v || 0)}</td></tr>`).join('')}<tr><td>Przejście szlakiem</td><td>tyle, ile pokazuje mapa</td></tr><tr><td>Czytanie akt, zagadki, bazy, notatki, tablica</td><td>nic</td></tr></table>
   <p class="muted" style="font-size:.88rem">Norma tej sprawy: raport do <b>${fmtHM(clockStart(c) + pm)}</b>${over ? ` — jesteście już ${fmtDur(over)} po normie` : ''}. Każde rozpoczęte 20 minut ponad normę to −1 pkt (najwyżej −15).</p>
   <div class="row-actions">${pub[0] ? `<button class="btn ghost" data-a="wait-until" data-id="${pub[0].id}">Czekajcie do ${pub[0].at}</button>` : ''}<button class="btn ghost" data-a="wait">Odczekajcie ${fmtDur(C.wait || 30)}</button></div>` };
}
function ovEvents(c, g, ids) {
  const E = ids.map(id => (c.clock.events || []).find(e => e.id === id)).filter(Boolean); if (!E.length) return { title: 'Zegar', kicker: '', body: '' };
  return { title: E.length > 1 ? 'Tymczasem…' : E[0].title, kicker: `Zegar · ${fmtHM(nowMin(c, g))}`, body: E.map(e => `<article class="paper doc clock-ev"><div class="dh"><div><small>Godzina ${e.at}</small><h3>${esc(e.title)}</h3></div><span class="stamp">${e.weather ? 'Pogoda' : 'Wydarzenie'}</span></div><p>${esc(e.text)}</p>${(e.gives || []).filter(x => known(g, x) && c.ev[x]).map(x => `<button class="chip" data-a="ev" data-id="${x}">${esc(c.ev[x].title)}</button>`).join(' ')}</article>`).join('') + '<button class="btn block" data-a="close" style="margin-top:14px">Dalej</button>' };
}
/* analiza nagrania: fala dźwięku, znaczniki, rozpoznawanie odgłosów tła */
let LA = null, laRaf = 0, laMark = null;
function laStop() { if (LA) { try { LA.a.pause(); } catch (_) {} } cancelAnimationFrame(laRaf); duck(false); }
function ovListen(c, g, id) {
  const e = c.ev[id], A = e.audio, got = g.marks || [], n = A.marks.filter(m => got.includes(m.id)).length;
  const W = 600, H = 96, P = A.peaks || [], bw = W / Math.max(1, P.length);
  const bars = P.map((v, i) => `<rect x="${(i * bw).toFixed(1)}" y="${(H / 2 - v * H * 0.46).toFixed(1)}" width="${Math.max(1, bw - 0.8).toFixed(1)}" height="${Math.max(1.5, v * H * 0.92).toFixed(1)}"/>`).join('');
  const pins = A.marks.filter(m => got.includes(m.id)).map(m => { const x = (m.at[0][0] / A.dur * W).toFixed(1); return `<line class="lpin" x1="${x}" x2="${x}" y1="0" y2="${H}"/>`; }).join('');
  const fmtS = s => s.toFixed(1).replace('.', ',');
  return { title: e.title, kicker: 'Analiza nagrania', full: true, body: `<p class="muted" style="font-size:.92rem">Odtwórzcie nagranie. Kiedy usłyszycie coś w tle, zatrzymajcie je albo stuknijcie falę w tym miejscu, naciśnijcie <b>„To tutaj”</b> i wybierzcie, co słychać. Pudło nic nie kosztuje, rozpoznany dźwięk to ${costTxt(c, 'listen')}.</p>
   <div class="lwave" id="lwave"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><g class="lbars">${bars}</g>${pins}<line id="lhead" class="lhead" x1="0" x2="0" y1="0" y2="${H}"/></svg></div>
   <div class="lctl"><button class="btn" data-a="lplay" id="lplay">▶ Odtwórz</button><button class="btn ghost" data-a="lback">⟲ 3 s</button><span class="ltime" id="ltime">0,0 / ${fmtS(A.dur)} s</span></div>
   <div class="row-actions"><button class="btn red" data-a="lmark" data-id="${id}">To tutaj — co słychać?</button></div>
   <div class="lopts" id="lopts" hidden><p class="eyebrow" id="lat"></p>${A.options.map(o => `<button class="opt" data-a="lpick" data-id="${id}" data-l="${esc(o)}">${esc(o)}</button>`).join('')}</div>
   <div class="look-msg static" id="lmsg" hidden></div>
   <h4 class="eyebrow" style="margin:18px 0 8px">Rozpoznane dźwięki: ${n} z ${A.marks.length}</h4>
   <div class="spots">${A.marks.map(m => got.includes(m.id) ? `<div class="spot done"><span class="tent">✓</span><div style="flex:1"><b>${esc(m.label)}</b> <small class="muted">· ${fmtS(m.at[0][0])} s</small><div class="found-list">${(m.gives || []).filter(x => known(g, x)).map(x => `<button class="chip" data-a="ev" data-id="${x}">${esc(c.ev[x].title)}</button>`).join('')}</div></div></div>` : `<div class="spot unknown"><span class="tent">?</span><div style="flex:1"><b>Nierozpoznany dźwięk</b></div></div>`).join('')}</div>
   ${n < A.marks.length ? `<div class="row-actions" style="margin-top:12px"><button class="btn ghost" data-a="lhint" data-id="${id}">Analiza technika — wskaże jeden dźwięk (${g.armed === 'hint' ? 'zdolność: bez kary' : '−' + diffOf(g).hint + ' pkt'})</button></div>` : ''}` };
}
function mountListen(c, g, id) {
  const A = c.ev[id].audio; if (!LA || LA.id !== id) { laStop(); const a = new Audio(A.src); a.preload = 'auto'; LA = { id, a }; }
  const a = LA.a, wave = $('#lwave'), head = $('#lhead'), t = $('#ltime'), btn = $('#lplay'); if (!wave) return;
  const fmtS = s => s.toFixed(1).replace('.', ',');
  const draw = () => { const p = Math.min(1, (a.currentTime || 0) / A.dur); if (head) { head.setAttribute('x1', p * 600); head.setAttribute('x2', p * 600); } if (t) t.textContent = `${fmtS(a.currentTime || 0)} / ${fmtS(A.dur)} s`; if (btn) btn.textContent = a.paused ? '▶ Odtwórz' : '❚❚ Pauza'; };
  const loop = () => { draw(); if (!a.paused) laRaf = requestAnimationFrame(loop); };
  a.onplay = () => { duck(true); cancelAnimationFrame(laRaf); loop(); }; a.onpause = () => { draw(); duck(false); }; a.onended = () => { draw(); duck(false); };
  a.volume = vol('voice');
  wave.addEventListener('pointerdown', ev => { const r = wave.getBoundingClientRect(); a.currentTime = Math.max(0, Math.min(A.dur, (ev.clientX - r.left) / r.width * A.dur)); draw(); });
  draw();
}
function listenPick(c, g, id, label, t) {
  const A = c.ev[id].audio; const got = g.marks || [];
  const near = A.marks.filter(m => m.at.some(([x, tol]) => Math.abs(t - x) <= tol));
  const m = near.find(m => !got.includes(m.id) && m.label === label);
  if (!m) { if (near.some(m => got.includes(m.id) && m.label === label)) return { msg: `${label} — ten dźwięk już rozpoznaliście.` }; return { miss: true }; }
  g.marks = [...got, m.id]; spend(c, g, 'listen'); gain(g, c, m.gives); save(); return { hit: m };
}
function listenHint(c, g, id) {
  const A = c.ev[id].audio; const got = g.marks || []; const m = A.marks.find(x => !got.includes(x.id)); if (!m) return null;
  if (!usePower(g, 'hint')) g.listenHints = (g.listenHints || 0) + 1;
  g.marks = [...got, m.id]; spend(c, g, 'listen'); gain(g, c, m.gives); save(); return m;
}
window.__listenTest = (eid, mid) => { const { c, g } = ctx(); const m = c.ev[eid].audio.marks.find(x => x.id === mid); return listenPick(c, g, eid, m.label, m.at[0][0]); };
window.__travelTest = id => { const { c, g } = ctx(); const P = doTravel(c, g, id); rerender(); return P ? P.total : 0; };
window.__waitAll = () => { const { c, g } = ctx(); const last = Math.max(...(c.clock.events || []).map(e => hm(e.at))); const d = last - nowMin(c, g); if (d > 0) clockAdvance(c, g, d); save(); rerender(); return fmtHM(nowMin(c, g)); };

/* --- OSOBY --- */
function portrait(p, g, cls = '') { return `<div class="polaroid ${cls}" style="--rot:${rot(p.id)}"><div class="ph" ${p.img ? `style="background-image:url('${esc(p.img)}')"` : ''}>${p.img ? '' : `<span>${esc(initials(personName(g, p)))}</span>`}</div><div class="cap">${esc(personName(g, p))}</div></div>`; }
const initials = n => n.replace(/[„”"]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
function availableQs(c, g, p) { return p.questions.filter(q => (!q.requires || q.requires.every(r => has(g, c, r))) && (!q.requiresAny || q.requiresAny.some(r => has(g, c, r)))); }
function openStatements(g, p) { return p.statements.filter(s => g.claims.includes(s.id)); }
function viewPeople(c, g) {
  return `<div class="page-head"><div><div class="eyebrow">Przesłuchania</div><h2>Osoby</h2><p>${c.clock ? `Pytanie trwa ${costTxt(c, 'ask')}, konfrontacja ${costTxt(c, 'confront')}. Rozmawiacie tylko z osobami, które są tam, gdzie wy.` : 'Każde pytanie to jeden ruch.'} Zeznania, które padną, trafiają do protokołu — możecie je podważyć dowodem. Nietrafiona konfrontacja kosztuje ${pkt(diffOf(g).wrong)}.</p></div></div>
  <div class="ppl-grid">${c.people.map(p => {
    const qs = availableQs(c, g, p); const left = qs.filter(q => !g.asked.includes(q.id)).length;
    const br = p.statements.filter(s => g.broken.includes(s.id) && !s.mistake).length, mk = p.statements.filter(s => g.broken.includes(s.id) && s.mistake).length;
    return `<button class="person" data-a="person" data-id="${p.id}">${portrait(p, g)}<div class="info"><b>${esc(personName(g, p))}</b><small>${esc(personRole(g, p))}</small>${c.map && p.at ? `<small class="loc-at${isHere(c, g, p.at) ? ' here' : ''}">${isHere(c, g, p.at) ? '● obok was' : '⌖ ' + esc(nodeName(c, p.at))}</small>` : ''}
     <div class="tally">${left ? `<span class="chip">${left} nowe pytania</span>` : ''}${br ? `<span class="chip red">${br} podważone</span>` : ''}${mk ? `<span class="chip">${mk} sprostowane</span>` : ''}</div></div></button>`;
  }).join('')}</div>`;
}
function ovPerson(c, g, id, mode) {
  const p = c.person[id]; const log = g.log[id] || []; const away = c.map && p.at && !isHere(c, g, p.at);
  const awayP = away ? (() => { const P = pathTo(c, g, posOf(c, g), p.at); return `<div class="away-note"><b>${esc(personName(g, p))} jest teraz w punkcie „${esc(nodeName(c, p.at))}”.</b> Żeby zadawać pytania, okazywać dowody i konfrontować zeznania, musicie tam dojść.${P ? `<div class="act"><button class="btn small" data-a="travel" data-id="${p.at}">Przejdźcie tam (${fmtDur(P.total)})</button></div>` : ''}</div>`; })() : '';
  const qs = availableQs(c, g, p); const stm = openStatements(g, p);
  const head = `<div class="room-head">${portrait(p, g)}<div><div class="eyebrow">${esc(personRole(g, p))}${p.age ? ' · ' + p.age + ' l.' : ''}</div><h3>${esc(personName(g, p))}</h3><p>${esc(p.desc)}</p></div></div>
   <div class="tabs"><button aria-pressed="${mode !== 'stmt' && mode !== 'show'}" data-a="pmode" data-id="${id}" data-m="talk">Rozmowa</button>${p.showDefault ? `<button aria-pressed="${mode === 'show'}" data-a="pmode" data-id="${id}" data-m="show">Okaż dowód</button>` : ''}<button aria-pressed="${mode === 'stmt'}" data-a="pmode" data-id="${id}" data-m="stmt">Protokół zeznań · ${stm.length}</button><button data-a="pin" data-key="p:${id}">${I.pin} Na tablicę</button></div>`;
  if (mode === 'show') {
    const shown = g.shown || []; const ids = visibleEvidence(g, c); const tab = (topOv() && topOv().cat) || 'all';
    const item = eid => { const was = shown.includes(id + '|' + eid); return `<div class="cf-item${was ? ' shown' : ''}" data-cat="${evCat(c, eid)}"><button class="cf-main" data-a="show" data-p="${id}" data-id="${eid}"><small>${esc(c.ev[eid].type)} · ${esc(evNo(eid))}${was ? ' · pokazano' : ''}</small><b>${esc(c.ev[eid].title)}</b><span>${esc(c.ev[eid].summary)}</span></button><button class="cf-prev" data-a="cf-preview" data-id="${eid}" data-p="${id}" aria-label="Podgląd">${I.eye}</button></div>`; };
    if (away) return { title: personName(g, p), kicker: 'Okazanie dowodu', full: true, body: head + awayP };
    return { title: personName(g, p), kicker: 'Okazanie dowodu', full: true, body: head + `<p class="muted" style="font-size:.9rem">Pokażcie tej osobie dowód i zobaczcie, jak zareaguje. Okazanie to ${c.clock ? costTxt(c, 'show') : 'jeden ruch'}. To nie konfrontacja — nie musicie niczego podważać.</p>
     <div class="cf-tabs" style="margin:10px 0 4px">${CONF_TABS.filter(([k]) => k !== 'talk').map(([k, n]) => `<button data-a="cf-tab" data-k="${k}" aria-pressed="${k === tab}">${n}</button>`).join('')}</div>
     <div id="cf-groups">${evGroups(c, ids, item).join('')}</div>` };
  }
  if (mode === 'stmt') {
    return { title: personName(g, p), kicker: 'Protokół zeznań', full: true, body: head + (stm.length ? `<p class="muted" style="font-size:.9rem">Wybierzcie zeznanie i wskażcie dowód, który mu przeczy. Prawdziwe zeznania też tu są — nie każde zdanie to kłamstwo.</p>
     ${awayP}<div class="stmts">${stm.map(s => { const b = g.broken.includes(s.id); return `<div class="stmt ${b ? 'broken' : ''}"><q>${esc(s.text)}</q><div class="row"><span class="eyebrow">${b ? (s.mistake ? 'Sprostowane — pomyłka, nie kłamstwo' : 'Podważone') : 'Zeznanie'}</span>${b || away ? '' : `<button class="btn small red" data-a="confront" data-id="${s.id}">Konfrontuj</button>`}</div></div>`; }).join('')}</div>` : '<div class="empty">Ta osoba nie złożyła jeszcze żadnych twierdzeń. Zacznijcie od pytań.</div>') };
  }
  const tr = log.map(m => { if (m.t === 'q') return `<div class="tq">${esc(m.text)}</div>`; if (m.t === 'show') return `<div class="tq show">${I.eye} ${esc(m.text)}</div>`; const vs = voiceFor(c, p.id, m); return `<div class="ta ${m.t === 'break' ? 'break' : m.t === 'deflect' ? 'deflect' : ''}"><span class="who">${esc(personName(g, p))}${m.t === 'break' ? (m.mk ? ' · sprostowanie' : ' · po konfrontacji') : ''}${vs ? `<button class="vplay" data-a="vplay" data-src="${esc(vs)}" aria-label="Odsłuchaj wypowiedź">${I.sound}</button>` : ''}</span>${esc(m.text)}</div>`; }).join('');
  return { title: personName(g, p), kicker: 'Przesłuchanie', full: true, body: head + `${c.voiceDir ? `<div class="vbar"><button class="btn small ghost" data-a="voices-toggle">${voicesOn() ? I.sound + ' Głosy świadków: włączone' : I.mute + ' Głosy świadków: wyłączone'}</button></div>` : ''}<div class="transcript" id="transcript">${tr || '<p class="muted">Rozmowa jeszcze się nie zaczęła.</p>'}</div>
   ${away ? awayP : `<div class="eyebrow" style="margin:18px 0 8px">Zadaj pytanie · ${c.clock ? costTxt(c, 'ask') : '1 ruch'}</div>
   <div class="qlist">${qs.map(q => `<button class="q ${g.asked.includes(q.id) ? 'asked' : ''}${q.columbo ? ' columbo' : ''}" data-a="ask" data-id="${q.id}" ${g.asked.includes(q.id) ? 'disabled' : ''}>${q.columbo ? '<span class="q-more">Jeszcze jedno pytanie…</span>' : ''}${esc(q.q)}</button>`).join('')}</div>`}
   ${qs.length < p.questions.length ? `<p class="muted" style="font-size:.85rem;margin-top:10px">Kolejne pytania pojawią się, gdy zdobędziecie odpowiednie materiały.</p>` : ''}` };
}
function doAsk(c, g, qid) {
  const q = c.q[qid]; if (g.asked.includes(qid)) return;
  if (c.person[q.person] && !isHere(c, g, c.person[q.person].at)) return;
  if (!usePower(g, 'ask')) spend(c, g, 'ask'); g.asked.push(qid);
  (g.log[q.person] = g.log[q.person] || []).push({ t: 'q', text: q.q }, { t: 'a', text: q.a, v: c.voiceDir ? `${c.voiceDir}/${q.id}.mp3` : undefined });
  (q.claims || []).forEach(s => { if (!g.claims.includes(s)) g.claims.push(s); });
  gain(g, c, q.gives); save();
}
function doShow(c, g, pid, eid) {
  const p = c.person[pid]; const e = c.ev[eid]; if (!p || !e) return;
  const now = Date.now(); if (doShow.last && doShow.last.k === pid + '|' + eid && now - doShow.last.t < 2000) return; doShow.last = { k: pid + '|' + eid, t: now };
  if (!isHere(c, g, p.at)) return;
  if (!usePower(g, 'ask')) spend(c, g, 'show');
  g.shown = g.shown || []; g.showsDone = g.showsDone || []; g.showDef = g.showDef || {};
  if (!g.shown.includes(pid + '|' + eid)) g.shown.push(pid + '|' + eid);
  const L = (g.log[pid] = g.log[pid] || []); L.push({ t: 'show', text: 'Okazujecie: ' + e.title });
  const au = (p.shows || []).find(x => x.ev === eid && (!x.requires || x.requires.every(r => has(g, c, r))));
  if (au) { L.push({ t: 'a', text: au.a, v: c.voiceDir ? `${c.voiceDir}/${au.id}.mp3` : undefined });
    if (!g.showsDone.includes(au.id)) { g.showsDone.push(au.id); (au.claims || []).forEach(s => { if (!g.claims.includes(s)) g.claims.push(s); }); gain(g, c, au.gives); } }
  else { const n = g.showDef[pid] || 0; const i = n % p.showDefault.length; g.showDef[pid] = n + 1; L.push({ t: 'deflect', text: p.showDefault[i], v: c.voiceDir ? `${c.voiceDir}/${pid}-show-${i}.mp3` : undefined }); }
  save();
}
const EV_THING = /^(Przedmiot|Oględziny|Obserwacja|Fotografia|Zdjęcie|Kadry|Kadr|Nagranie|Eksperyment|Ślad|Dowód)/i;
function evCat(c, id) { const e = c.ev[id]; if (c.evSrc[id] === 'team') return 'team'; if (e.testimony || /^Zeznanie/i.test(e.type)) return 'talk'; return EV_THING.test(e.type) ? 'thing' : 'doc'; }
const CONF_TABS = [['all', 'Wszystko'], ['thing', 'Rzeczy i oględziny'], ['doc', 'Dokumenty i wykazy'], ['team', 'Notatki zespołu'], ['talk', 'Zeznania']];
function ovConfront(c, g, sid, o) {
  const s = c.stmt[sid]; const p = c.person[s.person];
  const ids = visibleEvidence(g, c);
  const others = g.claims.map(id => c.stmt[id]).filter(x => x && x.person !== s.person);
  const tried = (g.tried && g.tried[sid]) || [];
  const tab = (o && o.cat) || 'all';
  const btn = (key, cat, small, title, sub, text, prevId) => { const bad = tried.includes(key);
    return `<div class="cf-item${bad ? ' tried' : ''}" data-cat="${cat}"><button class="cf-main" data-a="confront-with" data-s="${sid}" data-id="${key}"><small>${esc(small)}${bad ? ' · ✗ już okazane' : ''}</small><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}</button>${prevId ? `<button class="cf-prev" data-a="cf-preview" data-id="${prevId}" data-s="${sid}" aria-label="Podgląd">${I.eye}</button>` : ''}</div>`; };
  const groups = evGroups(c, ids, id => btn(id, evCat(c, id), `${c.ev[id].type} · ${evNo(id)}`, c.ev[id].title, c.ev[id].summary, '', id));
  const byP = {}; others.forEach(x => (byP[x.person] = byP[x.person] || []).push(x));
  Object.keys(byP).forEach(pid => { const pp = c.person[pid]; groups.push(`<details class="cf-group" open><summary>${pp.img ? `<img src="${esc(pp.img)}" alt="">` : ''}Zeznania: ${esc(personName(g, pp))} <i>${byP[pid].length}</i></summary><div class="cf-list">${byP[pid].map(x => btn('st:' + x.id, 'talk', 'Zeznanie', '„' + x.text + '”', '', personName(g, pp), null)).join('')}</div></details>`); });
  return { title: 'Konfrontacja', kicker: personName(g, p), body: `<div class="cf-sticky"><div class="stmt"><q>${esc(s.text)}</q></div>
   <div class="cf-tools"><div class="cf-tabs">${CONF_TABS.map(([k, n]) => `<button data-a="cf-tab" data-k="${k}" aria-pressed="${k === tab}">${n}</button>`).join('')}</div></div></div>
   <p class="muted" style="margin:12px 0 4px;font-size:.85rem">Co przeczy temu zeznaniu? Okażcie dowód albo zestawcie je z zeznaniem innej osoby. Konfrontacja kosztuje ${c.clock ? costTxt(c, 'confront') : '1 ruch'}; nietrafiona dodatkowo ${diffOf(g).wrong} pkt.${g.armed === 'confront' ? ' <b>Aktywna zdolność „Sprawdzam”: bez ruchu i bez kary.</b>' : ''}</p>
   <div id="cf-groups">${groups.join('')}</div>` };
}
function evGroups(c, ids, item) {
  const order = ['start', ...c.locations.map(l => 'loc:' + l.id), 'talk', 'db', 'prok', 'phone', 'team', 'other'];
  const label = k => k === 'start' ? 'Akta początkowe' : k === 'talk' ? 'Z przesłuchań' : k === 'db' ? 'Wydruki z baz danych' : k === 'prok' ? 'Na wniosek do prokuratora' : k === 'phone' ? 'Z zabezpieczonego telefonu' : k === 'team' ? 'Notatki zespołu' : k === 'other' ? 'Inne' : c.loc[k.slice(4)].name;
  ids = ids.filter(id => !(c.ev[id] && c.ev[id].noProof));
  return order.map(k => { const list = ids.filter(id => (c.evSrc[id] || 'other') === k); return list.length ? `<details class="cf-group" open><summary>${esc(label(k))} <i>${list.length}</i></summary><div class="cf-list">${list.map(item).join('')}</div></details>` : ''; }).filter(Boolean);
}
function cfFilter() {
  const o = topOv(); if (!o || !(o.type === 'confront' || o.type === 'warrant' || (o.type === 'person' && o.mode === 'show'))) return; const cat = o.cat || 'all'; let any = false;
  document.querySelectorAll('#cf-groups .cf-group').forEach(gr => { let n = 0; gr.querySelectorAll('.cf-item').forEach(it => { const ok = (cat === 'all' || it.dataset.cat === cat) ; it.hidden = !ok; if (ok) n++; }); gr.hidden = !n; if (n) any = true; });
}
function doConfront(c, g, sid, evid) {
  const s = c.stmt[sid]; const p = c.person[s.person]; if (g.broken.includes(sid)) return;
  const now = Date.now(); if (doConfront.last && doConfront.last.k === sid + '|' + evid && now - doConfront.last.t < 2000) return; doConfront.last = { k: sid + '|' + evid, t: now };
  const L = (g.log[p.id] = g.log[p.id] || []);
  if (!isHere(c, g, p.at)) return false;
  const free = usePower(g, 'confront'); if (!free) spend(c, g, 'confront');
  L.push({ t: 'q', text: evid.startsWith('st:') ? `Konfrontacja: „${s.text}” — zestawiamy z zeznaniem: ${personName(g, c.person[c.stmt[evid.slice(3)].person])} — „${c.stmt[evid.slice(3)].text}”.` : `Konfrontacja: „${s.text}” — okazujemy: ${c.ev[evid].title}.` });
  if (!s.truth && (s.contradicts || []).includes(evid)) {
    g.broken.push(sid); L.push({ t: 'break', mk: s.mistake ? 1 : undefined, text: s.response, v: c.voiceDir ? `${c.voiceDir}/${sid}.mp3` : undefined });
    (s.reveals || []).forEach(r => { if (!g.claims.includes(r)) g.claims.push(r); });
    gain(g, c, s.gives); save();
    toast(s.mistake ? 'Pomyłka wyjaśniona' : 'Zeznanie podważone', personName(g, p), s.mistake ? 'Sprostowanie' : 'Konfrontacja'); sfx('break');
    return true;
  }
  g.tried = g.tried || {}; (g.tried[sid] = g.tried[sid] || []).includes(evid) || g.tried[sid].push(evid);
  if (!free) g.failed++; const d = p.deflect || ['To niczego nie dowodzi.'];
  const di = (g.failed + L.length) % d.length; L.push({ t: 'deflect', text: d[di], v: c.voiceDir && p.deflect ? `${c.voiceDir}/${p.id}-deflect-${di}.mp3` : undefined }); save();
  toast('Nietrafiona konfrontacja', free ? 'Zdolność „Sprawdzam” — bez kary' : `−${diffOf(g).wrong} pkt w raporcie`, 'Błąd'); sfx('wrong');
  return false;
}

/* --- ANALIZA --- */
let anaTab = 'zagadki';
function puzzleVisible(c, g, pz) { return pz.requires.every(r => has(g, c, r)); }
function viewAnalysis(c, g) {
  const tabs = [['zagadki', 'Zagadki'], ...((c.warrants || []).length ? [['prokurator', 'Prokurator']] : []), ['czas', 'Oś czasu'], ['podejrzani', 'Podejrzani'], ...(c.mode === 'table' ? [] : [['tajne', 'Tajne akta']]), ['zespol', 'Zespół'], ['notatki', 'Notatki']];
  if (c.mode === 'table' && anaTab === 'tajne') anaTab = 'zagadki';
  if (anaTab === 'prokurator' && !(c.warrants || []).length) anaTab = 'zagadki';
  let inner = '';
  if (anaTab === 'zagadki') {
    const vis = c.puzzles.filter(pz => puzzleVisible(c, g, pz));
    inner = vis.length ? `<div class="cards2">${vis.map(pz => { const st = g.puzzles[pz.id] || {}; return `<div class="panel ${st.solved ? 'solved' : ''}"><div class="eyebrow">${esc(pz.kind)}</div><h3>${esc(pz.title)}</h3><p>${esc(pz.prompt)}</p>
      ${st.solved ? `<div class="result-ok"><b>Rozwiązane.</b> ${esc(pz.solution)}</div>` : `<button class="btn small" data-a="puzzle" data-id="${pz.id}">Rozwiąż</button>`}</div>`; }).join('')}</div>
      ${vis.length < c.puzzles.length ? `<p class="muted" style="margin-top:14px">Pozostałe zagadki (${c.puzzles.length - vis.length}) pojawią się, gdy zdobędziecie potrzebne materiały.</p>` : ''}` : '<div class="empty">Na razie brak zagadek. Zbierajcie materiały — pojawią się same.</div>';
  }
  if (anaTab === 'czas') inner = timelineHTML(c, g);
  if (anaTab === 'tajne' && g.mode === 'phones') inner = `<p class="muted">Każdy ma swoją teczkę w telefonie. Żeby ujawnić dokument na wspólnym ekranie, wpiszcie jego kod — widnieje przy dokumencie w telefonie.</p>
    <button class="btn" data-a="reveal">Ujawnij dokument z teczki</button>
    <div class="cards2" style="margin-top:16px">${g.players.map((pl, i) => { const all = g.priv[i] || []; const sh = all.filter(id => g.shared.includes(id)).length; return `<div class="panel"><div class="eyebrow">${esc(ROLES.find(r => r.id === pl.role).name)}</div><h3>${esc(pl.name)}</h3><p>Teczka: ${all.length} dokumenty · ujawnione: ${sh}</p><div class="row-actions"><button class="btn small ghost" data-a="qr" data-i="${i}">Pokaż kod QR</button><button class="btn small ghost" data-a="priv" data-i="${i}">${I.lock} Pokaż na tym ekranie</button></div></div>`; }).join('')}</div>`;
  else if (anaTab === 'tajne') inner = `<p class="muted">Każdy gracz ma swoje tajne akta. Przekażcie urządzenie właścicielowi — tylko on może je przeczytać i zdecydować o ujawnieniu.</p>
    <div class="cards2">${g.players.map((pl, i) => { const all = g.priv[i] || []; const sh = all.filter(id => g.shared.includes(id)).length; return `<div class="panel"><div class="eyebrow">${esc(ROLES.find(r => r.id === pl.role).name)}</div><h3>${esc(pl.name)}</h3><p>Teczka: ${all.length} dokumenty · ujawnione: ${sh}</p><button class="btn small ghost" data-a="priv" data-i="${i}">${I.lock} Otwórz teczkę</button></div>`; }).join('')}</div>`;
  if (anaTab === 'podejrzani') inner = matrixHTML(c, g);
  if (anaTab === 'prokurator') inner = viewWarrants(c, g);
  if (anaTab === 'zespol') inner = teamHTML(c, g);
  if (anaTab === 'notatki') inner = `<div class="field"><label for="notes">Wspólne notatki zespołu</label><textarea class="input" id="notes" data-notes placeholder="Hipotezy, podejrzenia, pytania do sprawdzenia…">${esc(g.notes)}</textarea></div>`;
  return `<div class="page-head"><div><div class="eyebrow">Warsztat dedukcji</div><h2>Analiza</h2><p>Zagadki, oś czasu, podejrzani${c.mode === 'table' ? '' : ', tajne akta'}, zespół i notatki. Gdy jesteście pewni — złóżcie akt oskarżenia.</p></div></div>
   <div class="tabs">${tabs.map(([k, l]) => `<button aria-pressed="${anaTab === k}" data-a="ana" data-t="${k}">${l}</button>`).join('')}</div>${inner}
   ${g.report ? `<button class="big-cta" data-a="tab" data-tab="wynik"><span class="seal">Ś</span><span><b>Raport złożony</b><span class="muted">Wynik: ${g.report.total} pkt — zobacz rozwiązanie</span></span></button>` :
   `<button class="big-cta" data-a="to-report"><span class="seal">Ś</span><span><b>Akt oskarżenia</b><span class="muted">Złóżcie raport końcowy. Po podpisaniu nie da się go zmienić.</span></span></button>`}`;
}
const MX_COLS = [['motyw', 'Motyw'], ['okazja', 'Okazja'], ['alibi', 'Alibi'], ['uwagi', 'Uwagi']];
function matrixHTML(c, g) {
  const m = g.matrix || {};
  return `<p class="muted">Wasza wspólna tabela podejrzanych. Gra niczego tu nie podpowiada — wpisujcie własne ustalenia. Licznik podważonych zeznań bierze się z protokołów.</p>
   <div class="mx">${c.people.map(p => { const br = p.statements.filter(s => g.broken.includes(s.id) && !s.mistake).length, mk = p.statements.filter(s => g.broken.includes(s.id) && s.mistake).length; return `<div class="mx-row"><div class="mx-who">${portrait(p, g, 'mini')}<div><b>${esc(personName(g, p))}</b><small>${esc(personRole(g, p))}</small>${br ? `<span class="chip red">${br} podważone</span>` : ''}${mk ? `<span class="chip">${mk} sprostowane</span>` : ''}</div></div>
     <div class="mx-cells">${MX_COLS.map(([k, l]) => `<label class="mx-cell"><span>${l}</span><textarea data-mx="${p.id}|${k}" rows="2" placeholder="—">${esc((m[p.id] || {})[k] || '')}</textarea></label>`).join('')}</div></div>`; }).join('')}</div>`;
}
const powerDesc = (c, P) => !c.clock ? P.desc : P.kind === 'par' ? `Norma czasu tej sprawy rośnie o ${fmtDur(3 * (c.clock.unit || 10))}. Działa od razu.` : P.desc.replace('bez zużycia ruchu', 'bez straty czasu').replace('bez ruchu', 'bez straty czasu');
function teamHTML(c, g) {
  const D = diffOf(g);
  const pw = g.players.map(pl => { const P = POWERS[pl.role]; const used = (g.used || {})[pl.role]; const armed = g.armed === P.kind && !used;
    return `<div class="panel power ${used ? 'used' : ''}"><div class="eyebrow">${esc(ROLES.find(r => r.id === pl.role).name)}</div><h3>${esc(pl.name)}</h3><p><b>${esc(P.name)}</b> — ${esc(powerDesc(c, P))}</p>
     ${used ? '<span class="chip">Wykorzystana</span>' : armed ? `<span class="chip red">Aktywna — zadziała przy następnej akcji</span> <button class="btn small ghost" data-a="power-off">Anuluj</button>` : `<button class="btn small" data-a="power" data-role="${pl.role}" ${g.report ? 'disabled' : ''}>Użyj zdolności</button>`}</div>`; }).join('');
  const vote = g.mode === 'phones' && c.report.questions.some(q => q.id === 'r-who') ? `<div class="panel"><div class="eyebrow">Przed aktem oskarżenia</div><h3>Głosowanie zespołu</h3><p>Każdy w swoim telefonie (w teczce) typuje sprawcę i motyw — po cichu. Na sygnał wszyscy pokazujecie ekrany. Jeśli się nie zgadzacie, najpierw dyskusja, potem raport.</p><button class="btn" data-a="vote" ${g.report ? 'disabled' : ''}>Rozpocznij głosowanie</button>${g.vote ? `<p class="muted" style="margin-top:10px">Ostatnie głosowanie: ${g.vote === 'zgodni' ? 'zespół zgodny' : 'zespół podzielony'}.</p>` : ''}</div>` : '';
  return `<p class="muted">Poziom trudności: <b>${esc(D.name)}</b> · ${c.clock ? `norma czasu: raport do <b>${fmtHM(clockStart(c) + parMin(c, g))}</b>` : `norma ruchów: <b>${effPar(c, g)}</b>`}. Każda rola ma jedną zdolność na całą sprawę. Uzgodnijcie, kto i kiedy jej użyje.</p>
   ${vote}<div class="cards2" style="margin-top:16px">${pw}</div>`;
}
function timeFacts(c, g) {
  const f = [];
  visibleEvidence(g, c).forEach(id => (c.ev[id].time || []).forEach(t => f.push({ k: t[0], text: t[1], src: t[2] })));
  g.asked.forEach(qid => (c.q[qid].time || []).forEach(t => f.push({ k: t[0], text: t[1], src: t[2] })));
  g.broken.forEach(sid => (c.stmt[sid].time || []).forEach(t => f.push({ k: t[0], text: t[1], src: t[2] })));
  c.puzzles.forEach(pz => { if (g.puzzles[pz.id] && g.puzzles[pz.id].solved) (pz.reward.time || []).forEach(t => f.push({ k: t[0], text: t[1], src: t[2], key: true })); });
  const seen = new Set(); return f.filter(x => { const k = x.k + x.text; if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => a.k.localeCompare(b.k));
}
function timelineHTML(c, g) {
  const f = timeFacts(c, g); if (!f.length) return '<div class="empty">Oś czasu wypełni się godzinami z zebranych materiałów i zeznań.</div>';
  let day = ''; let out = '<p class="muted">Godziny z dokumentów i zeznań, w kolejności. Zeznania to wersje świadków — nie fakty. Surowe dane techniczne trafią tu dopiero wtedy, gdy je przeanalizujecie.</p><div class="tl">';
  f.forEach(x => {
    const [d, t] = x.k.split(' '); const [y, m, dd] = d.split('-').map(Number);
    if (d !== day) { day = d; const dt = new Date(y, m - 1, dd); out += `<div class="tl-day">${DAYS[dt.getDay()]}, ${dd} ${MONTHS[m - 1]} ${y}</div>`; }
    out += `<div class="tl-item ${x.key ? 'key' : ''}"><time>${t && t !== '00:00' ? t : '—'}</time><p>${esc(x.text)}</p><small>Źródło: ${esc(x.src)}</small></div>`;
  });
  return out + '</div>';
}

/* --- WNIOSKI DO PROKURATORA (od 008): cel + 1–3 dowody jako uzasadnienie; każda grupa warunków musi mieć dowód --- */
const proofable = (c, id) => !!c.ev[id] && !c.ev[id].noProof;
function judgeWarrant(w, picks) {
  if (w.decoy) return { ok: false, reason: w.decoyText };
  const miss = w.groups.find(gr => !picks.some(id => gr.any.includes(id)));
  return miss ? { ok: false, reason: miss.refuse } : { ok: true };
}
function doWarrant(c, g, id, picks) {
  const w = c.warrant[id]; if (!w) return null; const W = (g.warrants = g.warrants || {});
  if (W[id] && W[id].ok) return W[id];
  picks = [...new Set(picks)].filter(x => proofable(c, x) && known(g, x)).slice(0, 3); if (!picks.length) return null;
  spend(c, g, 'warrant'); const r = judgeWarrant(w, picks);
  W[id] = { ok: r.ok, tries: ((W[id] || {}).tries || 0) + 1, reason: r.ok ? null : r.reason, picks };
  if (r.ok) gain(g, c, w.gives, true);
  save(); return W[id];
}
function viewWarrants(c, g) {
  const W = g.warrants || {};
  return `<p class="muted">Prokurator zgodzi się na przeszukanie, dane od operatora albo z banku tylko wtedy, gdy wniosek uzasadnicie dowodami z akt. Do każdego wniosku dołączacie od jednego do trzech dowodów. Złożenie wniosku to ${c.clock ? costTxt(c, 'warrant') : 'jeden ruch'}. Odrzucony możecie poprawić i złożyć jeszcze raz.</p>
   <div class="cards2">${c.warrants.map(w => { const s = W[w.id]; return `<div class="panel warrant ${s && s.ok ? 'solved' : ''}"><div class="eyebrow">${esc(w.kind)}</div><h3>${esc(w.title)}</h3><p>${esc(w.desc)}</p>
    ${s && s.ok ? `<div class="result-ok"><b>Zgoda prokuratora.</b> ${esc(w.okText)}${(w.gives || []).length ? `<div class="w-got">${w.gives.map(x => c.ev[x] ? `<button class="chip" data-a="ev" data-id="${x}">${esc(c.ev[x].title)}</button>` : '').join(' ')}</div>` : ''}</div>`
     : `${s ? `<div class="result-bad"><b>Odmowa (wniosek ${s.tries}).</b> ${esc(s.reason)}</div>` : ''}<button class="btn small" data-a="warrant" data-id="${w.id}" ${g.report ? 'disabled' : ''}>${s ? 'Popraw i złóż ponownie' : 'Przygotuj wniosek'}</button>`}</div>`; }).join('')}</div>`;
}
function ovWarrant(c, g, o) {
  const w = c.warrant[o.id]; const picks = o.picks = o.picks || []; const s = (g.warrants || {})[o.id];
  if (s && s.ok) return { title: w.title, kicker: 'Wniosek do prokuratora', body: `<div class="result-ok"><b>Zgoda prokuratora.</b> ${esc(w.okText)}</div>${(w.gives || []).map(x => c.ev[x] ? `<button class="chip" data-a="ev" data-id="${x}">${esc(c.ev[x].title)}</button>` : '').join(' ')}<div class="row-actions"><button class="btn" data-a="close-all">Wróć do śledztwa</button></div>` };
  const item = id => `<div class="cf-item" data-cat="${evCat(c, id)}"><button class="cf-main wpick" data-a="wpick" data-id="${id}" aria-pressed="${picks.includes(id)}"><small>${esc(c.ev[id].type)} · ${esc(evNo(id))}${picks.includes(id) ? ' · w uzasadnieniu' : ''}</small><b>${esc(c.ev[id].title)}</b><span>${esc(c.ev[id].summary)}</span></button><button class="cf-prev" data-a="cf-preview" data-id="${id}" aria-label="Podgląd">${I.eye}</button></div>`;
  return { title: w.title, kicker: 'Wniosek do prokuratora', full: true, body: `<div class="cf-sticky"><div class="stmt"><q>${esc(w.desc)}</q></div>
    ${o.msg ? `<div class="result-bad"><b>Odmowa.</b> ${esc(o.msg)}</div>` : s ? `<div class="result-bad"><b>Poprzednia odmowa.</b> ${esc(s.reason)}</div>` : ''}
    <div class="row-actions" style="margin-top:8px"><button class="btn red" data-a="warrant-go" data-id="${w.id}" ${picks.length ? '' : 'disabled'}>Złóż wniosek · ${picks.length}/3 dowody · ${c.clock ? costTxt(c, 'warrant') : '1 ruch'}</button></div>
    <div class="cf-tools"><div class="cf-tabs">${CONF_TABS.filter(([k]) => k !== 'talk').map(([k, n]) => `<button data-a="cf-tab" data-k="${k}" aria-pressed="${k === (o.cat || 'all')}">${n}</button>`).join('')}</div></div></div>
    <p class="muted" style="margin:12px 0 4px;font-size:.85rem">Zaznaczcie od jednego do trzech dowodów, które uzasadniają wniosek. Prokurator czyta tylko to, co dołączycie do wniosku.</p>
    <div id="cf-groups">${evGroups(c, visibleEvidence(g, c), item).join('')}</div>` };
}

/* --- ZABEZPIECZONY TELEFON (od 008): kod albo biegły; przeglądanie za darmo, dołączenie do akt = ruch --- */
function ovPhone(c, g, o) {
  const e = c.ev[o.id]; const P = e.phone; const st = (g.phones || {})[o.id] || {};
  const frame = (inner, bar) => `<div class="phone-wrap"><div class="phone-frame"><div class="ph-status"><span>${esc(P.clock || '')}</span><span>${esc(P.owner)}</span><span>${st.open ? '🔓' : '🔒'}</span></div>${bar || ''}<div class="ph-screen">${inner}</div></div></div>`;
  if (!st.open) {
    const pin = o.pin || ''; const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
    return { title: e.title, kicker: 'Zabezpieczony telefon', body: frame(`<div class="ph-lock"><div class="ph-lock-t">Wpisz kod</div><div class="ph-dots">${[0, 1, 2, 3].map(i => `<i class="${i < pin.length ? 'on' : ''}"></i>`).join('')}</div>
      ${o.msg ? `<div class="ph-err">${esc(o.msg)}</div>` : '<div class="ph-err"></div>'}
      <div class="ph-keys">${keys.map(k => k === '' ? '<span></span>' : k === '⌫' ? `<button data-a="ph-del" aria-label="Usuń cyfrę">⌫</button>` : `<button data-a="ph-key" data-k="${k}">${k}</button>`).join('')}</div></div>`)
      + `<p class="muted" style="font-size:.88rem;margin-top:14px">${esc(P.lockText)} Błędny kod nic nie kosztuje${st.tries ? ` (próby: ${st.tries})` : ''}.</p>
      <div class="row-actions"><button class="btn ghost" data-a="ph-expert" data-id="${o.id}" ${g.report ? 'disabled' : ''}>Przekażcie telefon biegłemu · ${P.expert} ${P.expert < 5 ? 'ruchy' : 'ruchów'}</button></div>` };
  }
  const apps = P.apps;
  if (o.item) {
    const it = c.ev[o.item]; const has1 = known(g, o.item); const app = apps.find(a => a.items.includes(o.item));
    return { title: e.title, kicker: app ? app.name : 'Telefon', body: frame(`<div class="ph-item">${docHTML(c, it, true)}</div>`, `<div class="ph-bar"><button data-a="ph-back" aria-label="Wstecz">${I.back}</button><b>${esc(app ? app.name : '')}</b></div>`)
      + `<div class="row-actions">${has1 ? `<span class="chip">W aktach</span><button class="btn small ghost" data-a="ev" data-id="${o.item}">Otwórz w aktach</button>` : `<button class="btn" data-a="ph-attach" data-id="${o.item}" ${g.report ? 'disabled' : ''}>Dołącz do akt · ${c.clock ? costTxt(c, 'attach') : '1 ruch'}</button>`}</div>` };
  }
  if (o.app) {
    const app = apps.find(a => a.id === o.app);
    return { title: e.title, kicker: app.name, body: frame(`<div class="ph-list">${app.items.map(id => `<button class="ph-row" data-a="ph-item" data-id="${id}"><b>${esc(c.ev[id].title)}</b><small>${esc(c.ev[id].summary)}</small>${known(g, id) ? '<span class="chip">w aktach</span>' : ''}</button>`).join('')}</div>`, `<div class="ph-bar"><button data-a="ph-back" aria-label="Wstecz">${I.back}</button><b>${esc(app.name)}</b></div>`) };
  }
  return { title: e.title, kicker: st.by === 'expert' ? 'Odblokowany przez biegłego' : 'Odblokowany kodem', body: frame(`<div class="ph-apps">${apps.map(a => { const n = a.items.filter(id => known(g, id)).length; return `<button class="ph-app" data-a="ph-app" data-id="${a.id}"><span class="ph-ic">${esc(a.icon || '•')}</span><b>${esc(a.name)}</b><small>${a.items.length} poz.${n ? ` · w aktach ${n}` : ''}</small></button>`; }).join('')}</div>`)
    + `<p class="muted" style="font-size:.88rem;margin-top:14px">Przeglądanie telefonu nic nie kosztuje. Żeby wykorzystać znalezisko w śledztwie (wnioski, konfrontacje, akt oskarżenia), dołączcie je do akt.</p>` };
}
function phoneOpen(c, g, id, by) { g.phones = g.phones || {}; g.phones[id] = { ...(g.phones[id] || {}), open: true, by }; save(); toast(c.ev[id].title, by === 'expert' ? 'Biegły odblokował telefon' : 'Telefon odblokowany', 'Telefon'); sfx('unlock'); }

/* zagadka */
let dialVals = {}, gridVals = {};
function ovPuzzle(c, g, id, msg) {
  const pz = c.puzzle[id]; const st = g.puzzles[id] || { hints: 0, attempts: 0 };
  if (!dialVals[id]) dialVals[id] = [0, 0, 0, 0];
  let input = '';
  if (pz.input === 'digits4' || pz.input === 'time') {
    input = `<div class="dials">${dialVals[id].map((v, i) => `${pz.input === 'time' && i === 2 ? '<span class="dial-sep">:</span>' : ''}<div class="dial"><button data-a="dial" data-id="${id}" data-i="${i}" data-d="1" aria-label="W górę">▲</button><div class="num">${v}</div><button data-a="dial" data-id="${id}" data-i="${i}" data-d="-1" aria-label="W dół">▼</button></div>`).join('')}</div>`;
  } else if (pz.input === 'grid') {
    const Gd = pz.grid, gv = gridVals[id] = gridVals[id] || {};
    input = `<div class="gridp" role="group" aria-label="${esc(pz.title)}">${Gd.rows.map(r => `<div class="gp-row"><b>${esc(r.label)}</b><div class="gp-cells">${Gd.cols.map(cl => `<label class="gp-cell"><span>${esc(cl.label)}</span><select data-gc="${esc(id)}|${esc(r.id)}|${esc(cl.id)}" aria-label="${esc(r.label)}, ${esc(cl.label)}"><option value="">—</option>${Gd.options.map(o => `<option value="${esc(o.id)}"${(gv[r.id] || {})[cl.id] === o.id ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select></label>`).join('')}</div></div>`).join('')}</div>`;
  } else if (pz.input === 'torn') { const pl = (st.placed || []).length, n = tornGeom(pz).length;
    input = `<p class="muted" style="font-size:.9rem;margin:10px 0 6px">Przeciągajcie skrawki na kartkę w ramce. Pasujący kawałek sam wskoczy na miejsce. Ułożone: <b id="torn-count">${pl} z ${n}</b>.</p><div class="torn-wrap" id="torn" data-id="${esc(id)}"></div>`;
  } else if (pz.input === 'number') input = `<div class="field" style="margin:16px 0;max-width:260px"><label for="pzin">Liczba</label><input class="input" id="pzin" inputmode="decimal" autocomplete="off" placeholder="np. 123" style="font-family:var(--f-mono);font-size:1.6rem"></div>`;
  else input = `<div class="field" style="margin:16px 0"><label for="pzin">Odpowiedź</label><input class="input" id="pzin" autocomplete="off" placeholder="Wpiszcie odpowiedź"></div>`;
  const hints = pz.hints.slice(0, st.hints || 0).map((h, i) => `<div class="hint-box"><span class="eyebrow">Podpowiedź ${i + 1}</span><br>${esc(h)}</div>`).join('');
  return { title: pz.title, kicker: pz.kind, body: st.solved ? `<div class="result-ok"><b>Rozwiązane.</b> ${esc(pz.solution)}</div>${pz.input === 'torn' ? `<div class="torn-done">${tornPaperHTML(pz)}</div>` : ''}` :
   `<p style="font-family:var(--f-display);font-size:1.3rem;margin-top:0">${esc(pz.prompt)}</p>
   <p class="muted" style="font-size:.88rem">Potrzebne materiały: ${pz.requires.map(r => c.ev[r] ? `<button class="chip" data-a="ev" data-id="${r}">${esc(c.ev[r].title)}</button>` : '').join(' ')}${pz.input === 'torn' ? '' : c.mode === 'table' ? ' — i może coś, czego dowiecie się w centrali.' : ' — i może coś, co ma ktoś z was w tajnych aktach.'}</p>
   ${input}${msg ? `<div class="result-bad">${esc(msg)}</div>` : ''}${hints}
   <div class="row-actions">${pz.input === 'torn' ? '' : `<button class="btn" data-a="solve" data-id="${id}">Sprawdź</button>`}${(st.hints || 0) < Math.min(pz.hints.length, diffOf(g).hints) ? `<button class="btn ghost" data-a="phint" data-id="${id}">Podpowiedź (${g.armed === 'hint' ? 'zdolność: bez kary' : '−' + diffOf(g).hint + ' pkt'})</button>` : ''}</div>
   ${pz.input === 'torn' ? '' : `<p class="muted" style="font-size:.8rem;margin-top:12px">Próby: ${st.attempts || 0}. Błędne próby nie kosztują punktów.</p>`}` };
}
function doSolve(c, g, id) {
  const pz = c.puzzle[id]; const st = (g.puzzles[id] = g.puzzles[id] || { hints: 0, attempts: 0 });
  let val;
  if (pz.input === 'digits4' || pz.input === 'time') val = dialVals[id].join('');
  else val = ($('#pzin') || {}).value || '';
  const num = parseFloat(String(val).replace(',', '.').replace(/[^0-9.\-]/g, ''));
  const gv = gridVals[id] || {};
  const ok = pz.input === 'torn' ? (st.placed || []).length === tornGeom(pz).length
    : pz.input === 'grid' ? pz.answers.some(a => pz.grid.rows.every(r => pz.grid.cols.every(cl => (gv[r.id] || {})[cl.id] === (a[r.id] || {})[cl.id])))
    : pz.input === 'text' ? pz.answers.some(a => norm(a) === norm(val))
    : pz.input === 'number' ? !isNaN(num) && pz.answers.some(a => { const [lo, hi] = String(a).split('-').map(Number); return num >= lo && num <= (isNaN(hi) ? lo : hi); })
    : pz.answers.some(a => digits(a) === digits(val));
  st.attempts++;
  if (!ok) { save(); sfx('wrong'); return pz.input === 'digits4' ? 'Zamek ani drgnie.' : pz.input === 'grid' ? 'Ta tabela nie zgadza się z materiałem. Sprawdźcie jeszcze raz każdą osobę.' : pz.input === 'number' ? 'Ta liczba nie zgadza się z materiałem. Policzcie jeszcze raz.' : pz.input === 'time' ? 'Ta godzina nie zgadza się z danymi. Sprawdźcie jeszcze raz.' : 'To nie pasuje do materiału. Spróbujcie inaczej.'; }
  st.solved = true;
  if (pz.reward && pz.reward.search) (pz.reward.spots || []).forEach(s => { if (!g.spots.includes(s)) { g.spots.push(s); gain(g, c, c.spot[s].gives); } });
  save(); toast(pz.title, 'Zagadka rozwiązana', 'Rozwiązane'); sfx('unlock');
  return null;
}

/* zagadka: podarty dokument — skrawki tej samej kartki (tekst rysuje aplikacja), przycięte postrzępionym wielokątem */
const TW = 520, TH = 680, tornMem = {};
const hashStr = str => { let h = 2166136261; for (const ch of str) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rngOf = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function tornGeom(pz) {
  if (pz._geo) return pz._geo;
  const T = pz.torn, C = T.cols || 3, R = T.rows || 3, r = rngOf(hashStr(pz.id));
  const P = []; for (let j = 0; j <= R; j++) { P[j] = []; for (let i = 0; i <= C; i++) { let x = i / C * TW, y = j / R * TH; if (i > 0 && i < C) x += (r() - .5) * TW / C * .3; if (j > 0 && j < R) y += (r() - .5) * TH / R * .3; P[j][i] = [x, y]; } }
  const jag = (a, b, edge) => { if (edge) return [a, b]; const n = 9, pts = [a], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    for (let k = 1; k < n; k++) { const t = k / n + (r() - .5) * .05, o = (r() - .5) * L * .06; pts.push([a[0] + dx * t + nx * o, a[1] + dy * t + ny * o]); } pts.push(b); return pts; };
  const H = [], V = [];
  for (let j = 0; j <= R; j++) { H[j] = []; for (let i = 0; i < C; i++) H[j][i] = jag(P[j][i], P[j][i + 1], j === 0 || j === R); }
  for (let j = 0; j < R; j++) { V[j] = []; for (let i = 0; i <= C; i++) V[j][i] = jag(P[j][i], P[j + 1][i], i === 0 || i === C); }
  const out = [];
  for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) {
    const poly = [...H[j][i], ...V[j][i + 1].slice(1), ...H[j + 1][i].slice().reverse().slice(1), ...V[j][i].slice().reverse().slice(1, -1)];
    const xs = poly.map(q => q[0]), ys = poly.map(q => q[1]); out.push({ poly, bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] });
  }
  return (pz._geo = out);
}
const TBW = TW + 140, TBH = TH + 90, TOX = 70, TOY = 45; // stół: kartka w środku, skrawki rozrzucone na niej i wokół
function tornScatter(pz) {
  const G = tornGeom(pz), r = rngOf(hashStr(pz.id + 's')), n = G.length, C = pz.torn.cols || 3, R = pz.torn.rows || 3;
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [order[i], order[k]] = [order[k], order[i]]; }
  for (let i = 0; i < n; i++) if (order[i] === i) { const k = (i + 1) % n; [order[i], order[k]] = [order[k], order[i]]; }
  const pos = {}; order.forEach((pi, slot) => { const b = G[pi].bb, cx = 8 + ((slot % C) + .5) * (TBW - 16) / C, cy = 8 + (Math.floor(slot / C) + .5) * (TBH - 16) / R;
    let dx = cx - TOX - (b[0] + b[2]) / 2 + (r() - .5) * 24, dy = cy - TOY - (b[1] + b[3]) / 2 + (r() - .5) * 24;
    dx = Math.max(6 - TOX - b[0], Math.min(TBW - 6 - TOX - b[2], dx)); dy = Math.max(6 - TOY - b[1], Math.min(TBH - 6 - TOY - b[3], dy)); pos[pi] = [dx, dy]; });
  return pos;
}
function tornPaperHTML(pz) { const T = pz.torn; return `<div class="torn-paper ${T.font === 'type' ? 'tp-type' : 'tp-hand'}${T.stain ? ' tp-wet' : ''}">${T.lines.map(l => l ? `<p>${esc(l)}</p>` : '<p class="gap"></p>').join('')}</div>`; }
function mountTorn(c, g, id) {
  const wrap = $('#torn'); if (!wrap) return; const pz = c.puzzle[id]; const G = tornGeom(pz);
  const sc = Math.min(1.2, wrap.clientWidth / TBW, Math.max(260, window.innerHeight * 0.74) / TBH);
  const m = tornMem[id] || (tornMem[id] = { pos: tornScatter(pz), z: 1 });
  const st = () => (g.puzzles[id] = g.puzzles[id] || { hints: 0, attempts: 0 }); const placed = () => st().placed || [];
  wrap.style.height = TBH * sc + 'px'; wrap.style.width = TBW * sc + 'px';
  const paper = tornPaperHTML(pz);
  wrap.innerHTML = `<div class="torn-board" style="width:${TBW}px;height:${TBH}px;transform:scale(${sc})"><div class="torn-frame" style="left:${TOX}px;top:${TOY}px;width:${TW}px;height:${TH}px"></div>${G.map((pc, i) => {
    const pl = placed().includes(i), [dx, dy] = pl ? [0, 0] : m.pos[i];
    return `<div class="torn-piece${pl ? ' placed' : ''}" data-i="${i}" style="left:${TOX}px;top:${TOY}px;width:${TW}px;height:${TH}px;clip-path:polygon(${pc.poly.map(q => q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px').join(',')});transform:translate(${dx}px,${dy}px)">${paper}</div>`; }).join('')}</div>`;
  wrap.querySelectorAll('.torn-piece:not(.placed)').forEach(el => {
    const i = +el.dataset.i; let sx, sy, ox, oy, on = false;
    el.addEventListener('pointerdown', e => { e.preventDefault(); on = true; el.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; [ox, oy] = m.pos[i]; el.style.zIndex = ++m.z; el.classList.add('drag'); });
    el.addEventListener('pointermove', e => { if (!on) return; const b = G[i].bb; m.pos[i] = [Math.max(-TOX - b[0], Math.min(TBW - TOX - b[2], ox + (e.clientX - sx) / sc)), Math.max(-TOY - b[1], Math.min(TBH - TOY - b[3], oy + (e.clientY - sy) / sc))]; el.style.transform = `translate(${m.pos[i][0]}px,${m.pos[i][1]}px)`; });
    const up = () => { if (!on) return; on = false; el.classList.remove('drag');
      const [dx, dy] = m.pos[i]; if (Math.abs(dx) < 26 && Math.abs(dy) < 26) tornPlace(c, g, id, i); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}
function tornPlace(c, g, id, i) {
  const pz = c.puzzle[id], s = (g.puzzles[id] = g.puzzles[id] || { hints: 0, attempts: 0 }); s.placed = s.placed || [];
  if (!s.placed.includes(i)) s.placed.push(i); sfx('paper'); save();
  if (s.placed.length === tornGeom(pz).length) { doSolve(c, g, id); rerender(); } else renderOv();
}
window.__tornTest = (id, all) => { const { c, g } = ctx(); const G = tornGeom(c.puzzle[id]); const wrap = $('#torn'); if (!wrap) return null;
  if (all) { for (let i = 0; i < G.length; i++) if (!((g.puzzles[id] || {}).placed || []).includes(i)) tornPlace(c, g, id, i); return true; }
  wrap.scrollIntoView({ block: 'center' }); const els = [...wrap.querySelectorAll('.torn-piece:not(.placed)')]; if (!els.length) return null;
  const el = els[els.length - 1], i = +el.dataset.i, m = tornMem[id], b = G[i].bb, R = wrap.getBoundingClientRect(), k = R.width / TBW;
  const cx = (b[0] + b[2]) / 2 + TOX, cy = (b[1] + b[3]) / 2 + TOY;
  return { i, from: [R.left + (cx + m.pos[i][0]) * k, R.top + (cy + m.pos[i][1]) * k], to: [R.left + cx * k, R.top + cy * k] }; };

/* tajne akta po dystrybucji */
function ovPrivate(c, g, i, opened) {
  const pl = g.players[i];
  if (!opened) return { title: 'Tajne akta', kicker: pl.name, body: `<div style="text-align:center;padding:20px 0"><p>Przekażcie urządzenie graczowi</p><div class="who" style="font-family:var(--f-display);font-size:2.6rem">${esc(pl.name)}</div><p class="muted">Tylko ${esc(pl.name)} powinien teraz patrzeć.</p><button class="seal" style="width:96px;height:96px;margin:18px auto;border:0;font-size:2.4rem" data-a="priv-open" data-i="${i}">Ś</button></div>` };
  return { title: 'Tajne akta', kicker: pl.name, full: true, body: (g.priv[i] || []).map(id => `${docHTML(c, c.ev[id], true)}<div class="row-actions" style="margin:10px 0 26px">${g.shared.includes(id) ? '<span class="chip">Ujawnione zespołowi</span>' : `<button class="btn small" data-a="share" data-id="${id}" data-i="${i}">Ujawnij zespołowi</button>`}</div>`).join('') };
}

/* --- TABLICA --- */
const BW = 2400, BH = 1700; // rozmiar tablicy w pikselach (przy zoomie 1)
const boardItem = (g, key) => g.board.items.find(x => x.key === key);
function boardLabel(c, g, key) {
  const ci = key.indexOf(':'); const t = key.slice(0, ci), id = key.slice(ci + 1); const it = boardItem(g, key) || {};
  if (t === 'ev') { const e = c.ev[id]; return { kind: 'ev', id, title: e ? e.title : '?', sub: e ? e.type : '', e: e && visibleEvidence(g, c).includes(id) ? e : null }; }
  if (t === 'p') { const p = c.person[id]; return { kind: 'person', title: p ? personName(g, p) : '?', p }; }
  if (t === 'f') { const e = c.ev[it.src]; return { kind: 'frag', text: it.text || '', fmt: it.fmt || 'p', by: it.by || '', src: it.src, srcTitle: e ? e.title : '' }; }
  return { kind: 'note', title: it.text || '' };
}
let boardSel = null, linkMode = false;
function viewBoard(c, g) {
  return `<div class="page-head"><div><div class="eyebrow">Tablica śledcza</div><h2>Tablica</h2><p>Przypinajcie dowody, osoby i pojedyncze fragmenty dokumentów (pinezka przy fragmencie). Dowód pokazuje treść, „Rozwiń” otwiera go w całości. Przeciągajcie karty i łączcie je nitką — dotknięcie nitki ją usuwa. Przybliżanie: dwa palce, + i − albo Ctrl + kółko.</p></div></div>
   <div class="board-tools"><button class="btn small ${linkMode ? 'red' : 'ghost'}" data-a="link-mode">${I.link} ${linkMode ? 'Wybierz dwie karty' : 'Połącz'}</button>
    <button class="btn small ghost" data-a="note-add">${I.plus} Notatka</button>
    <button class="btn small ghost" data-a="note-edit" ${boardSel && boardSel.startsWith('n:') ? '' : 'disabled'}>Edytuj</button>
    <button class="btn small ghost" data-a="board-del" ${boardSel ? '' : 'disabled'}>${I.trash} Usuń kartę</button>
    <button class="btn small ghost" data-a="board-arrange">Uporządkuj</button>
    ${g.board.items.some(x => x.key.startsWith('ev:')) ? `<button class="btn small ghost" data-a="board-fold">${g.board.items.some(x => x.key.startsWith('ev:') && !x.open) ? 'Rozwiń wszystko' : 'Zwiń wszystko'}</button>` : ''}
    <span style="flex:1"></span><button class="icon-btn" data-a="zoom" data-d="-1" aria-label="Pomniejsz">${I.minus}</button><button class="icon-btn" data-a="zoom" data-d="1" aria-label="Powiększ">${I.plus}</button></div>
   <div class="board-wrap" id="bwrap"><div style="position:relative;width:${BW * (g.board.zoom || 1)}px;height:${BH * (g.board.zoom || 1)}px"><div class="board" id="board" style="transform:scale(${g.board.zoom || 1})"></div></div></div>
   ${g.board.items.length ? '' : '<p class="muted" style="margin-top:10px">Tablica jest pusta. Otwórzcie dowód lub osobę i użyjcie przycisku „Na tablicę”. W dokumencie możecie też przypiąć pojedynczy fragment pinezką przy nim.</p>'}`;
}
let boardPinch = false;
function boardZoomTo(g, nz, fx, fy) { // fx, fy — punkt w oknie tablicy, który ma zostać pod palcami
  const w = $('#bwrap'), b = $('#board'); if (!w || !b) return; const z0 = g.board.zoom || 1; nz = Math.max(0.4, Math.min(1.6, nz)); if (Math.abs(nz - z0) < 0.001) return;
  const bx = (w.scrollLeft + fx) / z0, by = (w.scrollTop + fy) / z0; g.board.zoom = nz;
  b.style.transform = `scale(${nz})`; b.parentElement.style.width = BW * nz + 'px'; b.parentElement.style.height = BH * nz + 'px'; b.parentElement.style.setProperty('--z', nz);
  w.scrollLeft = bx * nz - fx; w.scrollTop = by * nz - fy;
}
function mountBoardGestures(g) {
  const w = $('#bwrap'); if (!w || w.dataset.g) return; w.dataset.g = '1';
  let d0 = 0, z0 = 1; const pts = e => [...e.touches].slice(0, 2); const rel = (t, r) => ({ x: (t[0].clientX + t[1].clientX) / 2 - r.left, y: (t[0].clientY + t[1].clientY) / 2 - r.top });
  w.addEventListener('touchstart', e => { if (e.touches.length === 2) { const t = pts(e); d0 = Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); z0 = g.board.zoom || 1; boardPinch = true; } }, { passive: true });
  w.addEventListener('touchmove', e => { if (e.touches.length !== 2 || !d0) return; e.preventDefault(); const t = pts(e); const d = Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); const c = rel(t, w.getBoundingClientRect()); boardZoomTo(g, z0 * d / d0, c.x, c.y); }, { passive: false });
  const end = e => { if (boardPinch && e.touches.length < 2) { boardPinch = false; d0 = 0; save(); } };
  w.addEventListener('touchend', end); w.addEventListener('touchcancel', end);
  w.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const r = w.getBoundingClientRect(); boardZoomTo(g, (g.board.zoom || 1) * Math.exp(-e.deltaY / 300), e.clientX - r.left, e.clientY - r.top); clearTimeout(w._t); w._t = setTimeout(save, 300); }, { passive: false });
}
function mountBoard(c, g) {
  const b = $('#board'); if (!b) return; mountBoardGestures(g);
  const z = g.board.zoom || 1;
  b.parentElement.style.setProperty('--z', z);
  const items = g.board.items.map(it => {
    const L = boardLabel(c, g, it.key); const R = `style="--rot:${rot(it.key)}"`;
    let cls = '', inner;
    if (L.kind === 'person') inner = `<div class="bcard person" ${R}><div class="ph" ${L.p.img ? `style="background-image:url('${esc(L.p.img)}')"` : ''}>${L.p.img ? '' : `<span>${esc(initials(L.title))}</span>`}</div>${esc(L.title)}</div>`;
    else if (L.kind === 'note') inner = `<div class="bcard note" ${R}>${esc(L.title)}</div>`;
    else if (L.kind === 'frag') { cls = 'frag'; inner = `<div class="bcard frag f-${esc(L.fmt)}" ${R}><small>Z: ${esc(L.srcTitle)} · ${esc(String(L.src || '').toUpperCase())}</small><div class="ft">${esc(L.text)}</div>${L.by ? `<cite>— ${esc(L.by)}</cite>` : ''}</div>`; }
    else {
      const open = !!it.open, e = L.e; cls = open ? 'open' : 'prev';
      const ph = e ? imgsOf(e) : [];
      inner = `<div class="bcard bdoc ${open ? 'open' : ''}" ${R}><small>${esc(L.sub)} · ${esc(evNo(L.id))}</small><b class="btitle">${esc(L.title)}</b>
       ${ph.length ? `<div class="bph">${(open ? ph : ph.slice(0, 1)).map(src => `<img src="${esc(src)}" alt="" loading="lazy" draggable="false">`).join('')}</div>` : ''}
       ${e ? `<div class="bbody doc">${blocksHTML(e.body)}</div>` : ''}
       <div class="btools"><button class="bbtn" data-bx="toggle" aria-label="${open ? 'Zwiń' : 'Rozwiń'} kartę">${open ? 'Zwiń' : 'Rozwiń'}</button><button class="bbtn" data-bx="open" aria-label="Otwórz w aktach">Akta</button></div></div>`;
    }
    return `<div class="bitem ${cls} ${boardSel === it.key ? 'sel' : ''}" data-key="${esc(it.key)}" style="left:${it.x}px;top:${it.y}px"><span class="pin"></span>${inner}</div>`;
  }).join('');
  b.innerHTML = `<svg id="strings"></svg>${items}`;
  drawStrings(g);
  b.querySelectorAll('.bitem').forEach(el => attachDrag(el, c, g));
  if (g.board.v !== 2) { g.board.v = 2; if (boardOverlaps(b)) { arrangeBoard(g); save(); setTimeout(render, 0); toast('Tablica uporządkowana', 'Karty są teraz większe, więc układ poprawiono jeden raz.', 'Tablica'); } else save(); }
}
function center(g, key) { const el = document.querySelector(`.bitem[data-key="${CSS.escape(key)}"]`); const it = boardItem(g, key); if (!it) return null; return { x: it.x + (el ? el.offsetWidth : 170) / 2, y: it.y + 1 }; }
function drawStrings(g) {
  const svg = $('#strings'); if (!svg) return;
  svg.innerHTML = g.board.links.map((l, i) => { const a = center(g, l.a), b = center(g, l.b); if (!a || !b) return ''; const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + Math.min(80, Math.hypot(a.x - b.x, a.y - b.y) * 0.12); return `<path d="M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}" data-link="${i}"/>`; }).join('');
  svg.querySelectorAll('path').forEach(p => p.addEventListener('click', e => { e.stopPropagation(); if (confirm('Usunąć to połączenie?')) { g.board.links.splice(+p.dataset.link, 1); save(); drawStrings(g); } }));
}
function attachDrag(el, c, g) {
  let sx, sy, ox, oy, moved = false, pid = null, dt = null;
  const it = () => g.board.items.find(x => x.key === el.dataset.key);
  el.addEventListener('pointerdown', e => { dt = e.target; pid = e.pointerId; el.setPointerCapture(pid); const i = it(); sx = e.clientX; sy = e.clientY; ox = i.x; oy = i.y; moved = false; el.classList.add('drag'); });
  el.addEventListener('pointermove', e => {
    if (pid !== e.pointerId) return; if (boardPinch) { moved = true; return; } const z = g.board.zoom || 1;
    const dx = (e.clientX - sx) / z, dy = (e.clientY - sy) / z; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    if (!moved) return; const i = it(); i.x = Math.max(0, Math.min(BW - el.offsetWidth, ox + dx)); i.y = Math.max(10, Math.min(BH - 80, oy + dy));
    el.style.left = i.x + 'px'; el.style.top = i.y + 'px'; drawStrings(g);
  });
  const end = e => {
    if (pid !== e.pointerId) return; pid = null; el.classList.remove('drag');
    if (moved) { save(); return; }
    if (e.type === 'pointercancel') return;
    const key = el.dataset.key;
    const bx = dt && dt.closest ? dt.closest('[data-bx]') : null;
    if (bx) { if (bx.dataset.bx === 'toggle') { const i = it(); i.open = !i.open; save(); render(); } else if (bx.dataset.bx === 'open') openOv({ type: 'ev', id: key.slice(key.indexOf(':') + 1) }); return; }
    if (linkMode && boardSel && boardSel !== key) {
      if (!g.board.links.some(l => (l.a === boardSel && l.b === key) || (l.b === boardSel && l.a === key))) g.board.links.push({ a: boardSel, b: key });
      boardSel = null; linkMode = false; save(); render(); return;
    }
    boardSel = boardSel === key ? null : key; render();
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
function itemDim(it) {
  const el = document.querySelector(`.bitem[data-key="${CSS.escape(it.key)}"]`); if (el && el.offsetWidth) return [el.offsetWidth, el.offsetHeight];
  const t = it.key.split(':')[0]; // wymiary szacunkowe, gdy tablica nie jest na ekranie
  return t === 'ev' ? (it.open ? [360, 520] : [220, 300]) : t === 'f' ? [240, 150] : t === 'p' ? [170, 220] : [170, 120];
}
function freeSpot(g, w, h) {
  const R = g.board.items.map(it => { const [iw, ih] = itemDim(it); return [it.x, it.y, iw, ih]; });
  for (let y = 40; y + h < BH - 40; y += 30) for (let x = 40; x + w < BW - 40; x += 30)
    if (!R.some(([rx, ry, rw, rh]) => x < rx + rw + 24 && x + w + 24 > rx && y < ry + rh + 24 && y + h + 24 > ry)) return [x, y];
  return [40 + Math.random() * 500, 40 + Math.random() * 400];
}
function boardOverlaps(b) {
  const r = [...b.querySelectorAll('.bitem')].map(el => [parseFloat(el.style.left), parseFloat(el.style.top), el.offsetWidth, el.offsetHeight]);
  return r.some((a, i) => r.some((c, j) => j > i && a[0] < c[0] + c[2] - 6 && a[0] + a[2] > c[0] + 6 && a[1] < c[1] + c[3] - 6 && a[1] + a[3] > c[1] + 6));
}
function arrangeBoard(g) { // układ półkami: kolejność przypinania, rzeczywiste wymiary kart
  const W = 1560; let x = 40, y = 40, rowH = 0;
  g.board.items.forEach(it => {
    const [w, h] = itemDim(it); if (x + w > W && x > 40) { x = 40; y += rowH + 40; rowH = 0; }
    it.x = x; it.y = y; x += w + 30; rowH = Math.max(rowH, h);
  });
}
function pinToBoard(g, key, text, extra) {
  if (g.board.items.some(x => x.key === key)) { toast('Już na tablicy', '', 'Tablica'); return; }
  const it = { key, ...(text != null ? { text } : {}), ...(extra || {}) };
  const t = key.split(':')[0]; const [w, h] = t === 'ev' ? [220, 300] : t === 'f' ? [240, 150] : t === 'p' ? [170, 220] : [170, 120];
  [it.x, it.y] = freeSpot(g, w, h); g.board.items.push(it);
  save(); toast(t === 'f' ? 'Fragment przypięty do tablicy' : 'Przypięto do tablicy', '', 'Tablica');
}
function fragOf(c, id, bi, si) {
  const b = ((c.ev[id] || {}).body || [])[bi]; if (b == null) return null;
  if (typeof b === 'string') return { fmt: 'p', text: b };
  if (b.kv && b.kv[si]) return { fmt: 'kv', text: b.kv[si][0] + ': ' + b.kv[si][1] };
  if (b.log && b.log[si] != null) return { fmt: 'log', text: b.log[si].trim().replace(/\s{2,}/g, ' · ') };
  if (b.quote) return { fmt: 'quote', text: b.quote, by: b.by || '' };
  if (b.note) return { fmt: 'note', text: b.note };
  return null;
}

/* --- RAPORT --- */
function renderReport(c, g) {
  const Q = c.report.questions; const d = g.draft; const step = Math.min(d.step, Q.length);
  const prog = `<div class="rep-progress">${Q.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}<i class="${step >= Q.length ? 'on' : ''}"></i></div>`;
  if (step >= Q.length) {
    const missing = Q.filter(q => q.type === 'order' ? !d.order : q.type === 'multi' ? !(d.answers[q.id] && d.answers[q.id].length) : q.type === 'charge' ? !((d.charge || {})[q.id] || []).length : !d.answers[q.id]).length;
    return `<div class="rep-step">${prog}<div class="eyebrow">Ostatni krok</div><h2 style="font-size:2.2rem;margin:.2em 0 .4em">Podpis i złożenie raportu</h2>
     <div class="panel">${Q.map(q => `<p style="margin:.6em 0"><span class="eyebrow">${esc(q.q)}</span><br>${q.type === 'charge' ? (((d.charge || {})[q.id] || []).length ? d.charge[q.id].map(id => esc(c.ev[id].title)).join(' · ') : '<i>— brak dowodów —</i>') : q.type === 'order' ? (d.order ? d.order.map(k => esc(q.items.find(x => x[0] === k)[1])).join(' → ') : '<i>brak</i>') : q.type === 'multi' ? ((d.answers[q.id] || []).length ? (d.answers[q.id] || []).map(k => esc((q.options.find(o => o[0] === k) || [, k])[1])).join(' · ') : '<i>— brak odpowiedzi —</i>') : esc((q.options.find(o => o[0] === d.answers[q.id]) || [, '— brak odpowiedzi —'])[1])}</p>`).join('')}
     ${Q.some(q => q.proof) ? `<p><span class="eyebrow">Wskazane dowody</span><br>${d.proofs.length ? d.proofs.map(id => esc(c.ev[id].title)).join(' · ') : '<i>brak</i>'}</p>` : ''}</div>
     ${missing ? `<div class="result-bad">Brakuje odpowiedzi na ${missing} pytań. Możecie złożyć raport, ale stracicie te punkty.</div>` : ''}
     <div class="row-actions"><button class="btn ghost" data-a="rstep" data-d="-1">Wstecz</button><button class="btn red" data-a="submit">Podpisz i złóż raport</button></div>
     <p class="muted" style="font-size:.85rem;margin-top:10px">Po złożeniu raportu poznacie rozwiązanie. Nie da się go już zmienić.</p></div>`;
  }
  const q = Q[step]; let body = '';
  if (q.type === 'single') {
    body = q.options.map(([k, l]) => `<button class="opt" aria-pressed="${d.answers[q.id] === k}" data-a="ropt" data-q="${q.id}" data-k="${k}">${esc(l)}</button>`).join('');
    if (q.proof) body += `<div class="eyebrow" style="margin-top:22px">${esc(q.proof.label)} (${d.proofs.length}/${q.proof.count})</div>
      <div class="pick">${visibleEvidence(g, c).map(id => `<button aria-pressed="${d.proofs.includes(id)}" data-a="rproof" data-id="${id}" data-max="${q.proof.count}"><small>${esc(c.ev[id].type)}</small>${esc(c.ev[id].title)}</button>`).join('')}</div>`;
  } else if (q.type === 'charge') {
    const cur = (d.charge || {})[q.id] || [];
    body = `<p class="muted">${esc(q.desc)}</p><div class="eyebrow" style="margin-top:14px">Dowody w tej rubryce (${cur.length}/${q.count})</div>
     <div class="pick">${visibleEvidence(g, c).filter(id => proofable(c, id)).map(id => `<button aria-pressed="${cur.includes(id)}" data-a="rcharge" data-q="${q.id}" data-id="${id}" data-max="${q.count}"><small>${esc(c.ev[id].type)}</small>${esc(c.ev[id].title)}</button>`).join('')}</div>`;
  } else if (q.type === 'multi') {
    const cur = d.answers[q.id] || [];
    body = `<p class="muted">${esc(q.hint || 'Zaznaczcie wszystkie właściwe osoby. Każda błędna odpowiedź odejmuje punkty za trafną.')}</p>` + q.options.map(([k, l]) => `<button class="opt multi" aria-pressed="${cur.includes(k)}" data-a="rmulti" data-q="${q.id}" data-k="${k}">${esc(l)}</button>`).join('');
  } else {
    if (!d.order) { d.order = shuffle(q.items.map(x => x[0]), g.created % 997 + 3); save(); }
    body = `<p class="muted">Przestawiajcie strzałkami. Pierwsze wydarzenie na górze.</p><ol class="order">${d.order.map((k, i) => `<li><span>${esc(q.items.find(x => x[0] === k)[1])}</span><button data-a="rord" data-i="${i}" data-d="-1" aria-label="W górę" ${i ? '' : 'disabled'}>▲</button><button data-a="rord" data-i="${i}" data-d="1" aria-label="W dół" ${i < d.order.length - 1 ? '' : 'disabled'}>▼</button></li>`).join('')}</ol>`;
  }
  return `<div class="rep-step">${prog}<div class="eyebrow">Akt oskarżenia · ${q.type === 'charge' ? 'rubryka' : 'pytanie'} ${step + 1} z ${Q.length} · ${q.points + (q.proof ? q.proof.count * q.proof.each : 0)} pkt</div>
   <h2 style="font-size:clamp(1.8rem,6vw,2.4rem);margin:.25em 0 .7em">${esc(q.q)}</h2>${body}
   <div class="row-actions"><button class="btn ghost" data-a="rstep" data-d="-1" ${step ? '' : 'disabled'}>Wstecz</button><button class="btn" data-a="rstep" data-d="1">Dalej</button></div></div>`;
}
function score(c, g) {
  const d = g.draft; const lines = []; let pts = 0; const charge = {};
  c.report.questions.forEach(q => {
    if (q.type === 'single') {
      const ok = d.answers[q.id] === q.correct; pts += ok ? q.points : 0; lines.push([q.q, ok ? q.points : 0, q.points, ok]);
      if (q.proof) { const v = d.proofs.filter(id => q.proof.valid.includes(id)).length; const p = Math.min(v, q.proof.count) * q.proof.each; pts += p; lines.push(['Dowody wskazujące sprawcę', p, q.proof.count * q.proof.each, v >= q.proof.count]); }
    } else if (q.type === 'charge') {
      const cur = (d.charge || {})[q.id] || []; const st = cur.filter(x => q.strong.includes(x)).length, wk = cur.filter(x => q.weak.includes(x)).length, bad = cur.length - st - wk;
      const v = Math.max(0, Math.min(1, st * 0.5 + wk * 0.25) - bad * 0.25); const p = Math.round(q.points * v); pts += p; lines.push([q.q, p, q.points, v >= 1]);
      charge[q.id] = { pass: v >= 0.5, strong: st, weak: wk, bad };
    } else if (q.type === 'multi') {
      const cur = d.answers[q.id] || []; const hit = cur.filter(k => q.correct.includes(k)).length, bad = cur.length - hit; const p = Math.round(q.points * Math.max(0, hit - bad) / q.correct.length);
      pts += p; lines.push([q.q, p, q.points, hit === q.correct.length && bad === 0]);
    } else {
      const ok = (d.order || []).filter((k, i) => q.correct[i] === k).length; const p = Math.round(q.points * ok / q.correct.length); pts += p; lines.push([q.q, p, q.points, ok === q.correct.length]);
    }
  });
  const D = diffOf(g); const par = effPar(c, g);
  const hintPen = Object.values(g.puzzles).reduce((s, p) => s + Math.max(0, (p.hints || 0) - (p.free || 0)) * D.hint, 0) + (g.listenHints || 0) * D.hint;
  const unit = c.clock ? (c.clock.unit || 10) : 1, pm = c.clock ? parMin(c, g) : par, used = c.clock ? (g.mins || 0) : g.actions;
  const timeLine = c.clock ? [`Czas ponad normę (raport o ${fmtHM(nowMin(c, g))}, norma ${fmtHM(clockStart(c) + pm)})`, Math.min(15, Math.ceil(Math.max(0, used - pm) / (2 * unit)))] : [`Ruchy ponad normę (${g.actions}/${par})`, Math.min(15, Math.ceil(Math.max(0, g.actions - par) / 2))];
  const pen = [['Podpowiedzi w zagadkach' + (c.clock ? ' i analizie nagrań' : ''), hintPen], ['Tropy', g.trops * (D.trop || 0)], ['Nietrafione konfrontacje', g.failed * D.wrong], timeLine];
  const total = Math.max(0, pts - pen.reduce((s, p) => s + p[1], 0));
  return { pts, lines, pen, total, rank: RANKS.find(r => total >= r[0])[1], answers: { ...d.answers }, proofs: d.proofs.slice(), order: (d.order || []).slice(), charge, chargePicks: JSON.parse(JSON.stringify(d.charge || {})), at: Date.now() };
}
function renderResult(c, g) {
  const R = g.report; const E = c.endings; const who = R.answers['r-who']; const CQ = c.report.questions.filter(q => q.type === 'charge');
  const failed = CQ.filter(q => !((R.charge || {})[q.id] || {}).pass);
  const correctWho = CQ.length ? !failed.length : who === c.report.questions.find(q => q.id === 'r-who').correct;
  const allCore = correctWho && R.lines.filter(l => l[2] >= 10).every(l => l[3]);
  let ending;
  if (correctWho) {
    const dec = E.correct.decision; const ch = R.decision && dec.options.find(o => o.id === R.decision);
    ending = `<article class="paper ending"><span class="stamp" style="position:absolute;right:16px;top:16px">Epilog</span><h3>${esc(E.correct.title)}</h3><p>${esc(E.correct.text)}</p>${allCore ? '' : `<p><i>${esc(E.partial)}</i></p>`}
     ${ch ? `<h5 style="font-family:var(--f-ui);font-size:.66rem;letter-spacing:.22em;color:var(--red);text-transform:uppercase">Wasza decyzja: ${esc(ch.label)}</h5><p>${esc(ch.text)}</p>` : ''}</article>
     ${ch ? '' : `<div class="panel"><div class="eyebrow">Decyzja zespołu</div><h3>${esc(dec.q)}</h3>${dec.options.map(o => `<button class="opt" data-a="decide" data-id="${o.id}">${esc(o.label)}</button>`).join('')}</div>`}`;
  } else {
    const w = CQ.length ? { title: E.wrong.charge.title, text: `${E.wrong.charge.text} Prokurator odesłał akt, bo bez dowodów zostały rubryki: ${failed.map(q => q.q.toLowerCase()).join(', ')}.` } : E.wrong[who] || { title: 'Sprawa przegrana', text: 'Nie wskazaliście sprawcy. Sprawa trafia do archiwum spraw niewyjaśnionych.' };
    ending = `<article class="paper ending"><span class="stamp" style="position:absolute;right:16px;top:16px">Epilog</span><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></article>`;
  }
  return `<div class="rep-step"><div class="score"><div class="eyebrow">Wynik zespołu</div><div class="n">${R.total}</div><div class="eyebrow">na 100 punktów</div><div class="rank stamp drop">${esc(R.rank)}</div></div>
   <div class="breakdown">${R.lines.map(l => `<div><span>${esc(l[0])}</span><b class="${l[3] ? 'ok' : 'no'}">${l[1]}/${l[2]}</b></div>`).join('')}${R.pen.filter(p => p[1]).map(p => `<div><span>${esc(p[0])}</span><b class="no">−${p[1]}</b></div>`).join('')}</div>
   ${ending}
   <details class="panel" style="margin-top:18px"><summary class="eyebrow" style="cursor:pointer;padding:6px 0">Pełne rozwiązanie — jak można było to wydedukować</summary>
    <p style="font-family:var(--f-display);font-size:1.4rem;color:var(--txt)">${esc(c.solution.summary)}</p>${c.solution.steps.map(s => `<div class="sol-step"><b>${esc(s.h)}</b><p>${esc(s.p)}</p></div>`).join('')}</details>
   <div class="row-actions"><button class="btn" data-a="home">Archiwum spraw</button><button class="btn ghost" data-a="print-report">Akt oskarżenia do druku / PDF</button><button class="btn ghost" data-a="chronicle">Kronika wydziału</button><button class="btn ghost" data-a="restart" data-id="${c.id}">Zagraj ponownie</button></div></div>`;
}

/* ---------- nakładki: render ---------- */
async function renderOv() {
  const root = $('#overlay-root'); const o = topOv();
  if (!o || o.type !== 'listen') laStop();
  if (!o) { root.innerHTML = ''; document.body.style.overflow = ''; checkClockQ(); return; }
  const r = route(); const c = r.id && caseFor(r.id); const g = r.id && G(r.id);
  let v;
  if (o.type === 'settings') v = ovSettings();
  else if (o.type === 'menu') v = ovMenu(c, g);
  else if (o.type === 'guide') v = ovGuide(o);
  else if (o.type === 'zoom') { root.innerHTML = `<div class="zoom" id="zoom"><img src="${esc(o.src)}" alt="" id="zoomimg" draggable="false"><div class="zoom-bar"><span><span class="zh-touch">Rozsuń dwa palce, by przybliżyć · przeciągnij, by przesunąć · dwa stuknięcia: przybliż lub wróć</span><span class="zh-mouse">Kółko myszy przybliża · przeciągnij, by przesunąć · dwuklik: przybliż lub wróć</span></span><button class="icon-btn" data-a="close" aria-label="Zamknij">${I.close}</button></div></div>`; document.body.style.overflow = 'hidden'; mountZoom(); return; }
  else if (o.type === 'look' && c && g) { const l = c.loc[o.id]; const n = lookCount(c, g, l);
    root.innerHTML = `<div class="zoom look" id="zoom"><div class="lookwrap" id="zoomimg"><img src="${esc(l.search.img || l.img)}" alt="" draggable="false">${Object.entries(l.search.spots).filter(([sid]) => g.spots.includes(sid)).map(([, [x, y, r]]) => `<span class="lookpin" style="left:${x * 100}%;top:${y * 100}%;width:${r * 200}%;"></span>`).join('')}</div>
     <div class="zoom-bar"><span><b>Ślady: ${n.found} z ${n.all}</b> · <span class="zh-touch">rozsuń palce, by przybliżyć, i stuknij ślad</span><span class="zh-mouse">kółkiem przybliż, kliknij ślad</span></span><button class="icon-btn" data-a="close" aria-label="Zamknij">${I.close}</button></div><div class="look-msg" id="lookmsg" hidden></div></div>`;
    document.body.style.overflow = 'hidden'; mountZoom(o); return; }
  else if (o.type === 'vote') v = ovVote(c, g, o);
  else if (o.type === 'msg') v = { title: o.title, kicker: o.kicker || '', body: o.body };
  else if (o.type === 'dbrec' && o.k && o.k[0] === 'f') v = ovDbRec(FOLDER.c, null, o.id, false);
  else if (!c || !g) { ovStack = []; root.innerHTML = ''; return; }
  else if (o.type === 'dbrec') v = ovDbRec(c, g, o.id, true);
  else if (o.type === 'ev') { v = { title: c.ev[o.id].title, kicker: 'Akta ' + c.id, body: docHTML(c, c.ev[o.id]) + `<div class="doc-actions">${o.from && c.stmt[o.from] ? `<button class="btn small" data-a="confront-with" data-s="${o.from}" data-id="${o.id}">Okaż ten dowód</button>` : ''}${o.fromP && c.person[o.fromP] ? `<button class="btn small" data-a="show" data-p="${o.fromP}" data-id="${o.id}">Pokaż: ${esc(personName(g, c.person[o.fromP]))}</button>` : ''}${c.ev[o.id].phone ? `<button class="btn small" data-a="phone" data-id="${o.id}">Otwórz telefon</button>` : ''}<button class="btn small ghost" data-a="pin" data-key="ev:${o.id}">${I.pin} Na tablicę</button></div>` }; if (!g.read.includes(o.id)) { g.read.push(o.id); save(); setTimeout(render, 0); } }
  else if (o.type === 'loc') v = ovLocation(c, g, o.id);
  else if (o.type === 'travel') v = ovTravel(c, g, o.id);
  else if (o.type === 'clock') v = ovClock(c, g);
  else if (o.type === 'events') v = ovEvents(c, g, o.ids);
  else if (o.type === 'listen') v = ovListen(c, g, o.id);
  else if (o.type === 'person') v = ovPerson(c, g, o.id, o.mode);
  else if (o.type === 'confront') v = ovConfront(c, g, o.id, o);
  else if (o.type === 'puzzle') v = ovPuzzle(c, g, o.id, o.msg);
  else if (o.type === 'warrant') v = ovWarrant(c, g, o);
  else if (o.type === 'phone') v = ovPhone(c, g, o);
  else if (o.type === 'priv') v = ovPrivate(c, g, o.i, o.opened);
  else if (o.type === 'qr') v = { title: 'Kod teczki', kicker: g.players[o.i].name, body: `<div class="qr-card big"><div class="qr">${qrSVG(folderURL(c, g, o.i))}</div><b>${esc(g.players[o.i].name)}</b><small>Zeskanuj aparatem telefonu</small></div>` };
  else if (o.type === 'reveal') v = { title: 'Ujawnij dokument', kicker: 'Tajne akta', body: `<p>Wpisz kod widoczny przy dokumencie w telefonie. Dokument trafi do wspólnych akt.</p><div class="field" style="margin:14px 0"><label for="revcode">Kod dokumentu</label><input class="input" id="revcode" maxlength="6" autocomplete="off" autocapitalize="characters" style="font-family:var(--f-mono);font-size:1.6rem;letter-spacing:.3em;text-transform:uppercase"></div>${o.msg ? `<div class="result-bad">${esc(o.msg)}</div>` : ''}<button class="btn" data-a="reveal-go">Ujawnij</button>` };
  else if (o.type === 'trop') v = o.text ? { title: 'Trop', kicker: 'Podpowiedź zespołu', body: `<div class="hint-box" style="font-size:1.05rem">${esc(o.text)}</div>` } : { title: 'Trop', kicker: 'Podpowiedź', body: diffOf(g).trop == null && g.armed !== 'trop' ? `<p>Na poziomie <b>Weteran</b> szef wydziału nie daje tropów. Radzicie sobie sami.</p>` : `<p>Utknęliście? Szef wydziału podsunie kierunek. ${g.armed === 'trop' ? '<b>Aktywna zdolność „Odprawa u szefa”: ten trop jest bez kary.</b>' : `Każdy trop kosztuje <b>${diffOf(g).trop} pkt</b> w raporcie końcowym.`} Wykorzystane tropy: ${g.trops + (g.freeTrops || 0)}.</p><div class="row-actions"><button class="btn" data-a="trop-go">Pokaż trop${g.armed === 'trop' ? '' : ` (−${diffOf(g).trop} pkt)`}</button><button class="btn ghost" data-a="close">Jeszcze nie</button></div>` };
  root.innerHTML = `<div class="ov" data-a="ov-bg"><div class="ov-panel ${v.full ? 'full' : ''}" role="dialog" aria-modal="true" aria-label="${esc(v.title)}">
   <div class="ov-head">${ovStack.length > 1 ? `<button class="icon-btn" data-a="close" aria-label="Wstecz">${I.back}</button>` : ''}<div class="t"><small>${esc(v.kicker)}</small><b>${esc(v.title)}</b></div><button class="icon-btn" data-a="close-all" aria-label="Zamknij">${I.close}</button></div>
   <div class="ov-body">${v.body}</div></div></div>`;
  document.body.style.overflow = 'hidden';
  if (o.type === 'confront') { const hd = root.querySelector('.ov-head'), st = root.querySelector('.cf-sticky'); if (hd && st) st.style.top = hd.offsetHeight + 'px'; cfFilter(); }
  if ((o.type === 'person' && o.mode === 'show') || o.type === 'warrant') cfFilter();
  const tr = $('#transcript'); if (tr && o.scrollEnd) { tr.lastElementChild && tr.lastElementChild.scrollIntoView({ block: 'center' }); o.scrollEnd = false; }
  if (o.type === 'puzzle' && c && c.puzzle[o.id] && c.puzzle[o.id].input === 'torn' && !(g.puzzles[o.id] || {}).solved) mountTorn(c, g, o.id);
  const inp = $('#pzin'); if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') handlers.solve({ dataset: { id: o.id } }); });
  const rc = $('#revcode'); if (rc) { rc.focus(); rc.addEventListener('keydown', e => { if (e.key === 'Enter') handlers['reveal-go'](); }); }
  if (o.type === 'listen' && c && c.ev[o.id] && c.ev[o.id].audio) mountListen(c, g, o.id);
  checkClockQ();
}
function ovSettings() {
  const s = S.settings;
  return { title: 'Ustawienia', kicker: 'ŚLAD ' + VERSION, body: `
   <div class="settings-row"><div><b>Wersja gry: ${VERSION}</b><small>Wydanie z ${BUILD}. Gra aktualizuje się sama przy każdym otwarciu z internetem.</small></div><button class="btn small ghost" data-a="check-update">Sprawdź</button></div>
   <div class="settings-row"><div><b>Tryb telewizora</b><small>Większy tekst, karty i przyciski — czytelne z kanapy. Włącz, gdy gra jest wyświetlana na telewizorze.</small></div><button class="switch" aria-pressed="${!!s.tv}" data-a="tv" aria-label="Tryb telewizora"></button></div>
   <div class="settings-row"><div><b>Dźwięk</b><small>Klimat sprawy (deszcz, burza, zegar) i efekty: dokumenty, pieczęcie, zamki, przełomy w przesłuchaniach.</small></div><button class="switch" aria-pressed="${s.sound}" data-a="sound" aria-label="Dźwięk"></button></div>
   <div class="settings-row ${s.sound ? '' : 'off'}"><div style="flex:1"><b>Głośność klimatu</b><input type="range" min="0" max="100" step="5" value="${Math.round(vol('music') * 100)}" data-vol="music" aria-label="Głośność klimatu" class="range"></div></div>
   <div class="settings-row ${s.sound ? '' : 'off'}"><div style="flex:1"><b>Głośność efektów</b><input type="range" min="0" max="100" step="5" value="${Math.round(vol('fx') * 100)}" data-vol="fx" aria-label="Głośność efektów" class="range"></div><button class="btn small ghost" data-a="test-fx">Test</button></div>
   <div class="settings-row"><div><b>Głosy świadków</b><small>Odpowiedzi w przesłuchaniach czyta lektor — każda postać ma własny głos. Działa niezależnie od dźwięku klimatu. Każdą kwestię możecie odsłuchać ponownie.</small></div><button class="switch" aria-pressed="${s.voices !== false}" data-a="voices-toggle" aria-label="Głosy świadków"></button></div>
   <div class="settings-row ${s.voices !== false ? '' : 'off'}"><div style="flex:1"><b>Głośność głosów</b><input type="range" min="0" max="100" step="5" value="${Math.round(vol('voice') * 100)}" data-vol="voice" aria-label="Głośność głosów" class="range"></div></div>
   <div class="settings-row"><div><b>Wielkość tekstu</b><small>Dla czytania przy stole</small></div><div class="seg">${[['m', 'A'], ['l', 'A+'], ['xl', 'A++']].map(([k, l]) => `<button aria-pressed="${s.text === k}" data-a="text" data-v="${k}">${l}</button>`).join('')}</div></div>
   <div class="settings-row"><div><b>Instruktaż przed sprawą</b><small>Krótki przewodnik po zasadach i ekranach gry, pokazywany po wybraniu trybu. W trakcie gry zawsze dostępny w menu.</small></div><button class="switch" aria-pressed="${s.guide !== false}" data-a="guide-toggle" aria-label="Instruktaż przed sprawą"></button></div>
   <div class="settings-row"><div><b>Animacje</b><small>Wyłącz, jeśli przeszkadzają</small></div><button class="switch" aria-pressed="${s.motion === 'on'}" data-a="motion" aria-label="Animacje"></button></div>
   <div class="settings-row"><div><b>Do wydruku</b><small>Nieobowiązkowe materiały pomocnicze do każdej sprawy: wprowadzenie, osoby, miejsca i puste arkusze na oś czasu, podejrzanych i notatki. Bez dowodów i bez zdradzania czegokolwiek. Gra nie wymaga drukowania. Na telefonie i tablecie otworzy się menu udostępniania — wybierzcie „Drukuj” albo „Zapisz w Plikach”.</small></div></div>
   <div class="print-list">${(CATALOG || []).filter(k => k.ready && k.print).map(k => `<button class="print-item" data-a="print-pdf" data-href="${esc(k.print)}?v=${VERSION}" data-name="SLAD-${esc(k.id)}-do-wydruku.pdf"><span class="mono">${esc(k.id)}</span><b>${esc(k.title)}</b><small>PDF</small></button>`).join('') || '<p class="muted">Lista spraw wczytuje się…</p>'}</div>
   <div class="settings-row"><div><b>Kopia zapasowa</b><small>Postęp jest zapisywany na tym urządzeniu. Eksportuj, by przenieść go gdzie indziej.</small></div></div>
   <div class="row-actions"><button class="btn small ghost" data-a="export">Eksportuj zapis</button><label class="btn small ghost" style="cursor:pointer">Importuj zapis<input type="file" accept="application/json,.json" data-import hidden></label></div>
   <hr class="sep"><button class="btn small ghost" data-a="wipe">Usuń wszystkie zapisy</button>` };
}
function ovMenu(c, g) {
  return { title: 'Menu sprawy', kicker: c ? 'Akta ' + c.id : '', body: `<div class="qlist">
   <button class="q" data-a="show-brief">Briefing i zadania sprawy</button>
   <button class="q" data-a="show-guide">Jak grać — instruktaż</button>
   <button class="q" data-a="sound">${S.settings.sound ? 'Wyłącz dźwięk' : 'Włącz dźwięk'}</button>
   <button class="q" data-a="settings">Ustawienia · wersja ${VERSION}</button>
   <button class="q" data-a="restart" data-id="${c ? c.id : ''}">Zacznij sprawę od nowa</button>
   <button class="q" data-a="home">Wróć do archiwum</button></div>` };
}

/* ---------- powiększanie zdjęć ---------- */
function mountZoom(o) {
  const box = $('#zoom'), img = $('#zoomimg'); if (!box || !img) return;
  let s = (o && o.zs) || 1, x = (o && o.zx) || 0, y = (o && o.zy) || 0; const pts = new Map(); let start = null; let down = null;
  const apply = () => { img.style.transform = `translate(${x}px,${y}px) scale(${s})`; if (o) { o.zs = s; o.zx = x; o.zy = y; } };
  apply();
  if (o && o.type === 'look') {
    box.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: Date.now(), n: pts.size }; });
    box.addEventListener('pointerup', e => { if (!down || e.target.closest('.zoom-bar') || down.n > 0) return; if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8 || Date.now() - down.t > 600) return;
      const im = img.querySelector('img').getBoundingClientRect(); const nx = (e.clientX - im.left) / im.width, ny = (e.clientY - im.top) / im.height; if (nx < 0 || ny < 0 || nx > 1 || ny > 1) return;
      lookResult(o, lookTap(ctx().c, ctx().g, ctx().c.loc[o.id], nx, ny, s), e.clientX, e.clientY); });
  }
  const clamp = () => { s = Math.min(6, Math.max(1, s)); if (s === 1) { x = 0; y = 0; } };
  box.addEventListener('wheel', e => { e.preventDefault(); const k = e.deltaY < 0 ? 1.15 : 1 / 1.15; s *= k; x *= k; y *= k; clamp(); apply(); }, { passive: false });
  box.addEventListener('dblclick', e => { if (e.target.closest('.zoom-bar')) return; s = s > 1 ? 1 : 2.5; x = 0; y = 0; apply(); });
  box.addEventListener('pointerdown', e => { if (e.target.closest('.zoom-bar')) return; box.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); start = { s, x, y, pts: new Map(pts) }; });
  box.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const a0 = [...start.pts.values()], a1 = [...pts.values()];
    if (a1.length >= 2 && a0.length >= 2) { const d0 = Math.hypot(a0[0].x - a0[1].x, a0[0].y - a0[1].y), d1 = Math.hypot(a1[0].x - a1[1].x, a1[0].y - a1[1].y); s = start.s * d1 / (d0 || 1); clamp(); }
    else if (a1.length === 1 && a0.length >= 1 && s > 1) { x = start.x + (a1[0].x - a0[0].x); y = start.y + (a1[0].y - a0[0].y); }
    apply(); });
  const end = e => { pts.delete(e.pointerId); start = { s, x, y, pts: new Map(pts) }; };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
}
function lookResult(o, r, cx, cy) {
  const m = $('#lookmsg');
  if (r.hit) { renderOv(); setTimeout(() => { const mm = $('#lookmsg'); if (mm) { mm.hidden = false; mm.textContent = 'Znaleziono ślad: ' + ctx().c.spot[r.hit].name; setTimeout(() => { mm.hidden = true; }, 2200); } }, 50); checkBreakthroughs(); return; }
  if (r.miss) { const d = document.createElement('span'); d.className = 'lookmiss'; d.style.left = cx + 'px'; d.style.top = cy + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); return; }
  if (m && r.msg) { m.hidden = false; m.textContent = r.msg; clearTimeout(m._t); m._t = setTimeout(() => { m.hidden = true; }, 2600); }
}
window.__lookTest = (lid, sid) => { const { c, g } = ctx(); const l = c.loc[lid]; const [x, y] = l.search.spots[sid]; return lookTap(c, g, l, x, y, 3); };
/* ---------- głosowanie zespołu (tryb z telefonami) ---------- */
function ovVote(c, g, o) {
  const st = o.st || 0;
  if (st === 0) return { title: 'Głosowanie zespołu', kicker: 'Przed aktem oskarżenia', body: `<p>Każdy otwiera swoją teczkę w telefonie i na samym dole wybiera w sekcji <b>„Mój typ”</b> sprawcę i motyw. Po cichu, bez podglądania.</p><p>Gdy wszyscy są gotowi, naciśnijcie start — po odliczaniu wszyscy jednocześnie pokazujecie telefony.</p><button class="btn" data-a="vote-go">Wszyscy gotowi — start</button>` };
  if (st === 1) return { title: 'Głosowanie zespołu', kicker: 'Uwaga…', body: `<div class="vote-count" id="votecount">3</div>` };
  return { title: 'Pokażcie telefony!', kicker: 'Głosowanie zespołu', body: `<div class="vote-show">Ekrany do góry!</div><p>Czy wszyscy wskazali tę samą osobę i ten sam motyw?</p><div class="row-actions"><button class="btn" data-a="vote-res" data-v="zgodni">Tak — jesteśmy zgodni</button><button class="btn ghost" data-a="vote-res" data-v="podzieleni">Nie — musimy porozmawiać</button></div>` };
}
/* ---------- kronika wydziału ---------- */
function badgesFor(c, g, R) {
  const b = [];
  if (!g.trops && !g.freeTrops) b.push('Bez tropów');
  if (!g.failed) b.push('Zero pomyłek');
  if (!Object.values(g.puzzles).some(p => p.hints)) b.push('Bez podpowiedzi');
  if (c.clock ? (g.mins || 0) <= parMin(c, g) : g.actions <= effPar(c, g)) b.push('Oszczędni');
  if (g.diff === 'weteran') b.push('Weterani');
  if (R.total >= 92) b.push('Legenda');
  return b;
}
function addChronicle(c, g) {
  const R = g.report; S.chronicle = S.chronicle || [];
  S.chronicle.push({ id: c.id, title: c.title, total: R.total, rank: R.rank, actions: g.actions, par: effPar(c, g), ...(c.clock ? { time: fmtHM(nowMin(c, g)), parTime: fmtHM(clockStart(c) + parMin(c, g)) } : {}), diff: g.diff || 'sledczy', mode: g.mode, team: g.players.map(p => p.name), at: R.at, badges: badgesFor(c, g, R) });
}
async function renderChronicle() {
  const cat = await getCatalog(); const L = (S.chronicle || []).slice().sort((x, y) => y.at - x.at); const M = S.marks || {};
  const slots = MARK_ORDER.map(id => `<span class="mslot ${M[id] ? 'on' : ''}">${M[id] ? esc(M[id]) : ''}</span>`).join('');
  app().innerHTML = `<div class="chron"><header class="chron-head"><button class="icon-btn" data-a="home" aria-label="Archiwum">${I.back}</button><div><div class="eyebrow">Wydział spraw niewyjaśnionych</div><h1>Kronika wydziału</h1></div></header>
   <section class="panel"><div class="eyebrow">Ślady Archiwisty</div><h3>Pieczęcie, które nie należały do żadnej sprawy</h3><p class="muted">W aktach niektórych spraw ktoś zostawił obcą pieczęć z kluczem. Zabezpieczajcie je — każda kryje jedną literę. Kiedy zbierzecie wszystkie, otworzą się akta, których nie ma w archiwum.</p><div class="mslots">${slots}</div><p class="muted" style="font-size:.85rem">${Object.keys(M).length} z ${MARK_ORDER.length}</p></section>
   ${L.length ? `<div class="chron-list">${L.map(e => `<article class="paper chron-item"><div class="eyebrow">Akta ${esc(e.id)} · ${new Date(e.at).toLocaleDateString('pl-PL')} · ${esc((DIFFS[e.diff] || DIFFS.sledczy).name)} · ${e.mode === 'phones' ? 'Telewizor + telefony' : 'Wspólny stół'}</div><h3>${esc(e.title)}</h3><div class="chron-score"><b>${e.total}</b><span>pkt</span><span class="stamp">${esc(e.rank)}</span></div><p>Zespół: ${e.team.map(esc).join(', ')} · ${e.time ? `raport o ${e.time} (norma ${e.parTime})` : `ruchy: ${e.actions}/${e.par}`}</p>${e.badges.length ? `<div class="badges">${e.badges.map(x => `<span class="badge-m">${esc(x)}</span>`).join('')}</div>` : ''}</article>`).join('')}</div>` : '<div class="empty">Kronika jest jeszcze pusta. Zamknijcie pierwszą sprawę.</div>'}
   <section class="panel"><div class="eyebrow">Uprawnienia wydziału</div>${(S.unlocked || []).length ? `<ul class="g-list">${S.unlocked.filter(k => FEATURES[k]).map(k => `<li><b>${esc(FEATURES[k].name)}</b> — <span class="muted">${esc(FEATURES[k].where)}</span></li>`).join('')}</ul>` : '<p class="muted">Kolejne sprawy odblokowują nowe narzędzia śledcze. Na razie pracujecie klasycznie: akta, miejsca, przesłuchania.</p>'}</section>
   <section class="panel"><div class="eyebrow">Odznaki</div><p class="muted">Bez tropów · Zero pomyłek (bez nietrafionych konfrontacji) · Bez podpowiedzi · Oszczędni (w normie ruchów albo czasu) · Weterani (poziom Weteran) · Legenda (92+ pkt)</p></section></div>`;
}
/* ---------- akt oskarżenia do druku ---------- */
function printReport(c, g) {
  const R = g.report; const Q = c.report.questions;
  const ans = q => q.type === 'charge' ? (((R.chargePicks || {})[q.id] || []).map(id => c.ev[id] ? c.ev[id].title : id).join('; ') || '—') : q.type === 'order' ? (R.order || []).map(k => (q.items.find(x => x[0] === k) || [, k])[1]).join(' → ') : q.type === 'multi' ? ((R.answers[q.id] || []).map(k => (q.options.find(o => o[0] === k) || [, k])[1]).join(', ') || '—') : ((q.options.find(o => o[0] === R.answers[q.id]) || [, '—'])[1]);
  const role = id => (ROLES.find(r => r.id === id) || { name: '' }).name;
  const el = document.createElement('div'); el.id = 'printable';
  el.innerHTML = `<div class="pr-doc"><div class="pr-top"><div>WYDZIAŁ SPRAW NIEWYJAŚNIONYCH<br><small>Archiwum ŚLAD · dokument fikcyjny</small></div><div>Sygn. akt: ${esc(c.id)}/${new Date(R.at).getFullYear()}<br>${new Date(R.at).toLocaleDateString('pl-PL')}</div></div>
   <h1>AKT OSKARŻENIA</h1><h2>w sprawie: ${esc(c.title)}</h2>
   <table class="pr-t">${Q.map(q => `<tr><th>${esc(q.type === 'order' ? 'Przebieg wydarzeń' : q.q)}</th><td>${esc(ans(q))}</td></tr>`).join('')}${Q.some(q => q.proof) ? `<tr><th>Dowody wskazane przeciwko sprawcy</th><td>${(R.proofs || []).map(id => esc(c.ev[id] ? c.ev[id].title : id)).join('; ') || '—'}</td></tr>` : ''}</table>
   <p class="pr-score">Ocena zespołu: <b>${R.total}/100</b> · ranga: <b>${esc(R.rank)}</b> · ${c.clock ? `raport o ${fmtHM(nowMin(c, g))} (norma ${fmtHM(clockStart(c) + parMin(c, g))})` : `ruchy: ${g.actions}/${effPar(c, g)}`} · poziom: ${esc(diffOf(g).name)}</p>
   <div class="pr-sign">${g.players.map(p => `<div><span></span>${esc(p.name)}<small>${esc(role(p.role))}</small></div>`).join('')}</div>
   <p class="pr-foot">Wszystkie osoby, miejsca i zdarzenia są fikcyjne. Dokument wygenerowany przez grę ŚLAD.</p></div>`;
  document.body.appendChild(el); document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); el.remove(); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done); setTimeout(() => window.print(), 50); setTimeout(() => { if (document.body.classList.contains('printing')) done(); }, 60000);
}

/* ---------- instruktaż przed sprawą ---------- */
const guideX = c => ({ warrants: !!(c && (c.warrants || []).length), phone: !!(c && c.evidence.some(e => e.phone)), charge: !!(c && c.report.questions.some(q => q.type === 'charge')) });
function guideCards(mode, diff, clock, x) {
  x = x || {};
  const phones = mode === 'phones'; const D = DIFFS[diff || 'sledczy'] || DIFFS.sledczy;
  const cards = [
   { k: 'Witajcie w wydziale', t: 'O co chodzi w tej grze', b: `<p>Jesteście zespołem śledczych. Dostajecie akta sprawy i macie ją rozwiązać: <b>kto, jak, kiedy i dlaczego</b>.</p><p>Na końcu składacie <b>akt oskarżenia</b> i każdy wniosek podpieracie dowodami. Nie ma limitu czasu ani losowości — wszystko, czego potrzebujecie, jest w aktach, miejscach i zeznaniach.</p><p class="g-tip">To planszówka do rozmowy. Ekran to tylko teczka z aktami — najważniejsze dzieje się między wami: czytajcie na głos, spierajcie się, notujcie, sprawdzajcie się nawzajem.</p>` },
   { k: 'Ekran gry', t: 'Pięć zakładek i górny pasek', b: `<ul class="g-list"><li><b>${I.files} Akta</b> — wszystkie zdobyte dokumenty. Nowe mają czerwony licznik. Każdy dokument można przypiąć na tablicę, a w otwartym dokumencie pinezką — także pojedynczy fragment.</li><li><b>${I.map} Miejsca</b> — szkic miejsca zdarzenia i karty miejsc do przeszukania.</li><li><b>${I.people} Osoby</b> — przesłuchania świadków i podejrzanych.</li><li><b>${I.brain} Analiza</b> — zagadki, oś czasu, tabela podejrzanych${phones ? ', tajne akta' : ''}, zespół i zdolności ról, notatki i akt oskarżenia.</li><li><b>${I.board} Tablica</b> — korkowa tablica z czerwoną nitką. Przypięty dowód pokazuje treść, „Rozwiń” otwiera go w całości.</li></ul><p>Na górze: <b>licznik ruchów</b>, <b>żarówka</b> (trop, gdy utkniecie), dźwięk i <b>menu</b> — tam jest briefing sprawy, ten instruktaż i ustawienia.</p>` },
   { k: 'Ruchy i punkty', t: 'Co kosztuje, a co jest za darmo', b: `<p><b>Jeden ruch</b> to: przeszukanie punktu w miejscu, jedno pytanie zadane świadkowi albo jedna konfrontacja. W sprawach, które to udostępniają, także okazanie dowodu i dołączenie wydruku z bazy danych do akt.</p><p><b>Za darmo:</b> czytanie akt, szkic, zagadki, oś czasu, notatki i tablica.</p><p>Wybrany poziom: <b>${esc(D.name)}</b>.</p><table class="g-table"><tr><td>Ruchy ponad normę sprawy</td><td>−1 pkt za każde 2 ruchy (najwyżej −15)</td></tr><tr><td>Podpowiedź w zagadce</td><td>−${D.hint} pkt (najwyżej ${D.hints} na zagadkę)</td></tr><tr><td>Trop (żarówka)</td><td>${D.trop == null ? 'niedostępny (wyjątek: zdolność Koordynatora)' : '−' + D.trop + ' pkt'}</td></tr><tr><td>Nietrafiona konfrontacja</td><td>−${D.wrong} pkt</td></tr></table><p>Rangi: Stażysta, Aspirant (40), Inspektor (60), Komisarz (78), <b>Legenda archiwum (92+)</b>. Zanim wydacie ruch — porozmawiajcie, czy warto.</p>` },
   { k: 'Miejsca', t: 'Przeszukiwanie i szkic miejsca zdarzenia', b: `<p>Każde miejsce ma kilka <b>punktów</b>. Przeszukanie punktu to jeden ruch i zwykle daje nowe dowody.</p><p>Niektóre punkty są <b>zablokowane</b> ${I.lock}. Otwiera je rozwiązana zagadka albo postęp w śledztwie — na przykład nakaz prokuratora po podważeniu czyjegoś zeznania. Opis blokady podpowiada, czego brakuje.</p><p>Nad kartami jest <b>szkic</b>: stuknijcie pomieszczenie, by do niego przejść. Na przeszukanych punktach pojawiają się żółte tabliczki z numerami, a obrys ciała — dopiero po oględzinach. Szkic pokazuje tylko to, co widzielibyście na miejscu.</p><p>Każde zdjęcie — w aktach i w miejscach — możecie <b>powiększyć</b> dotknięciem. Przybliżajcie palcami albo kółkiem myszy: szczegóły mają znaczenie.</p>` },
   { k: 'Przesłuchania', t: 'Pytania, protokół, konfrontacje', b: `<p>Wybierzcie osobę i zadawajcie pytania. <b>Nowe pytania pojawiają się</b>, gdy zdobędziecie dowody, które dają do nich podstawę.</p><p>Ważne zdania świadków trafiają do <b>protokołu</b>. Jeśli macie dowód, który przeczy zeznaniu — zróbcie <b>konfrontację</b>: wskażcie zdanie i dowód. Możecie też <b>zestawić dwa zeznania</b> — gdy jeden świadek mówi coś, co wyklucza wersję drugiego. Trafiona konfrontacja zmusza świadka do zmiany wersji i często daje nowe informacje. Nietrafiona kosztuje ${pkt(D.wrong)}.</p><p class="g-tip">Słuchajcie uważnie. Świadkowie odpowiadają dokładnie na to, o co pytacie. Jeśli ktoś powie za dużo albo wie coś, czego nie mógł wiedzieć — to nie przypadek. Na taką wpadkę nie ma przycisku: musicie ją wyłapać sami.</p><p><b>Każdy świadek ma swój głos</b> — odpowiedzi czyta lektor, a przycisk z głośnikiem przy wypowiedzi odtwarza ją ponownie. Głosy wyłączycie w oknie przesłuchania albo w ustawieniach.</p>` },
   { k: 'Okazywanie dowodów', t: 'Pokaż i zobacz reakcję', b: `<p>W sprawach, które to umożliwiają, osoba ma zakładkę <b>Okaż dowód</b>. Pokazujecie jej zdjęcie, dokument albo wydruk i słyszycie, co powie. To jeden ruch.</p><p>To nie konfrontacja: niczego nie podważacie i nie tracicie punktów. Ludzie reagują jednak różnie na różne rzeczy — czasem jedno zdjęcie otwiera nowy wątek.</p>` },
   { k: 'Bazy danych', t: 'Terminal śledczy', b: `<p>W sprawach z zakładką <b>${I.db} Bazy</b> macie dostęp do ogólnopolskich rejestrów: <b>PESEL</b> (osoby), <b>CEPiK</b> (pojazdy), <b>KRS</b> (firmy) i <b>EKW</b> (księgi wieczyste). Baza jest wspólna dla wszystkich spraw i obejmuje cały kraj.</p><p>Wyszukiwanie nic nie kosztuje, ale działa jak prawdziwy system: dane trzeba wpisać <b>dokładnie</b>. Samo nazwisko pokaże wszystkie osoby o tym nazwisku, nazwisko z imieniem — tylko pasujące. Literówka albo inna forma numeru oznacza brak wyników.</p><p>Żeby użyć danych w śledztwie (pytania, konfrontacje, raport), <b>dołączcie wydruk do akt</b> — to jeden ruch. W trybie z telefonami terminal jest też w każdej teczce, więc kilka osób może szukać naraz.</p>` },
   { k: 'Analiza', t: 'Zagadki, oś czasu, tablica', b: `<p><b>Zagadki</b> pojawiają się, gdy macie potrzebne materiały. Odpowiedzi nie ma w żadnym dokumencie wprost — trzeba połączyć kilka faktów. Na tym poziomie każda ma ${D.hints === 1 ? `jedną podpowiedź (−${D.hint} pkt)` : `${podp(D.hints)} (po −${D.hint} pkt)`}.</p><p><b>Oś czasu</b> zbiera godziny z dokumentów i zeznań. Wpisy oznaczone „ustalone” pochodzą z rozwiązanych zagadek. Pamiętajcie: zeznanie to wersja świadka, nie fakt.</p><p><b>Podejrzani</b> to wspólna tabela: motyw, okazja, alibi — wypełniacie ją sami. <b>Notatki</b> są wspólne, a na <b>tablicy</b> przypinacie dowody i osoby i łączycie je nitką.</p><p>Gdy odkryjecie coś kluczowego, ekran zatrzyma się na chwilę — to <b>przełom</b> w śledztwie.</p>` },
   { k: 'Zespół', t: 'Role i ich zdolności', b: `<p>Każdy gracz dostaje <b>rolę</b>. Rola podpowiada, czym się zająć, i daje <b>jedną zdolność na całą sprawę</b> (Analiza → Zespół):</p><table class="g-table">${ROLES.map(r => `<tr><td>${esc(r.name)}</td><td>${esc(POWERS[r.id].name)}: ${esc(POWERS[r.id].desc)}</td></tr>`).join('')}</table><p>Zdolność uruchamiacie przyciskiem — zadziała przy następnej pasującej akcji. Uzgodnijcie, kiedy jej użyć: to wasze asy w rękawie.</p>` },
   phones
   ? { k: 'Tryb: telewizor + telefony', t: 'Tajne akta w waszych telefonach', b: `<p>Każdy gracz skanuje <b>swój kod QR</b> i dostaje w telefonie teczkę z dokumentami, których <b>nie widzi reszta</b>. Niektóre z nich są niezbędne do rozwiązania zagadek.</p><p>Wy decydujecie, kiedy i czy się nimi dzielić. Możecie czytać na głos albo <b>ujawnić dokument</b> na wspólnym ekranie: Analiza → Tajne akta → wpiszcie 4-znakowy kod widoczny przy dokumencie w telefonie.</p><p>Gracz bez telefonu wybiera na ekranie kodów „Nie mam telefonu — pokaż tutaj”: teczka otworzy się na wspólnym ekranie pod pieczęcią — reszta niech wtedy odwróci wzrok.</p><p>Przed aktem oskarżenia zróbcie <b>głosowanie</b>: każdy w teczce w telefonie typuje sprawcę i motyw, a na sygnał wszyscy pokazujecie ekrany.</p><p class="g-tip">Najczęstszy błąd: ktoś siedzi na kluczowym dokumencie i o nim nie mówi. Co jakiś czas zróbcie rundę „co kto ma”.</p>` }
   : { k: 'Tryb: wspólny stół', t: 'Jeden ekran, wszystko razem', b: `<p>Wszyscy widzicie to samo. Nie ma tajnych akt — informacje, które w trybie z telefonami mają poszczególni gracze, zdobywacie sami.</p><p>Służy do tego <b>Centrala wydziału</b> — dodatkowe miejsce na liście. Jej punkty to zapytania: archiwa, laboratoria, urzędy, eksperci. <b>Każde zapytanie to ruch</b>, dlatego norma ruchów w tym trybie jest odpowiednio wyższa.</p><p class="g-tip">Zanim zapytacie centralę, ustalcie, czego właściwie szukacie. Dobre pytanie to połowa odpowiedzi.</p>` },
   { k: 'Gdy utkniecie', t: 'Trop i podpowiedzi', b: `<p><b>Żarówka</b> na górnym pasku daje <b>trop</b> od szefa wydziału — kierunek, w którym warto pójść teraz (${D.trop == null ? 'na poziomie Weteran tylko dzięki zdolności Koordynatora' : '−' + D.trop + ' pkt'}).</p><p>Przy zagadkach ${D.hints === 1 ? 'jest <b>jedna podpowiedź</b>' : `są <b>${podp(D.hints)}</b>, coraz bardziej konkretne`} (${D.hints === 1 ? '' : 'po '}−${D.hint} pkt).${D.hints >= 3 ? ' Trzecia praktycznie podaje rozwiązanie.' : ''}</p><p>Briefing i zadania sprawy znajdziecie zawsze w menu. Postęp zapisuje się sam — możecie przerwać i wrócić innego dnia.</p>` },
   { k: 'Finał', t: 'Akt oskarżenia', b: `<p>Gdy jesteście gotowi: <b>Analiza → Akt oskarżenia</b>. Odpowiadacie na pytania o sprawcę, sposób, czas, motyw i tło sprawy, układacie kolejność zdarzeń i wskazujecie <b>trzy dowody</b> przeciwko sprawcy.</p><p><b>Po podpisaniu raportu nie da się go zmienić.</b> Dostaniecie wynik 0–100, rangę, pełne rozwiązanie krok po kroku i epilog — a na końcu jedną decyzję, którą musicie podjąć jako zespół.</p><p>Wynik trafia do <b>Kroniki wydziału</b> razem z odznakami, a akt oskarżenia możecie wydrukować albo zapisać jako PDF.</p><p class="g-tip">Składajcie raport, gdy każdy wniosek umiecie podeprzeć dowodem — nie wtedy, gdy „pewnie tak było”.</p><p class="muted" style="font-size:.9em">I jeszcze jedno: w niektórych aktach ktoś zostawił obcą pieczęć z kluczem. Nie dotyczy sprawy. Zabezpieczajcie ją — Kronika podpowie, po co.</p>` },
  ];
  if (x.charge) cards[cards.length - 1] = { k: 'Finał', t: 'Akt oskarżenia z rubrykami', b: `<p>W tej sprawie wiecie od początku, kto i jak to zrobił. Sąd tego nie wie. <b>Akt oskarżenia</b> (Analiza) ma rubryki: <b>motyw</b>, <b>możliwość</b>, <b>sposób</b> i <b>obalenie alibi</b>. Do każdej dołączacie do trzech dowodów.</p><p>Twardy dowód daje więcej niż poszlaka. Dowód, który nie ma nic wspólnego z rubryką, odejmuje punkty. <b>Rubryka bez żadnego dowodu oznacza, że prokurator odeśle akt</b> — a sprawca wyjdzie na wolność.</p><p>Są też zwykłe pytania i kolejność zdarzeń. Po podpisaniu nie da się niczego zmienić. Dostaniecie wynik 0–100, rangę, rozwiązanie krok po kroku i epilog.</p><p class="g-tip">Do każdej rubryki szukajcie dowodu, którego sprawca nie zdoła wytłumaczyć.</p>` };
  if (x.warrants) cards.splice(cards.length - 3, 0, { k: 'Prokurator', t: 'Wnioski do prokuratora', b: `<p>Przeszukania domu, danych od operatora czy z banku nie zrobicie sami. Prosicie o nie prokuratora: <b>Analiza → Prokurator</b>.</p><p>Wybieracie wniosek i dołączacie <b>od jednego do trzech dowodów</b> jako uzasadnienie. Prokurator czyta tylko to, co mu dacie: zgodzi się albo odmówi i powie ogólnie, czego brakuje. Każdy wniosek to <b>jeden ruch</b>. Odrzucony możecie poprawić i złożyć jeszcze raz.</p><p class="g-tip">Nie każdy wniosek ma sens. Prokurator nie podpisze niczego tylko dlatego, że ktoś wydaje się wam podejrzany.</p>` });
  if (x.phone) cards.splice(cards.length - 3, 0, { k: 'Telefon', t: 'Zabezpieczony telefon', b: `<p>Gdy zabezpieczycie czyjś telefon, w aktach przy nim pojawi się przycisk <b>Otwórz telefon</b>. Najpierw trzeba go odblokować: wpiszcie kod, jeśli go ustalicie, albo przekażcie telefon <b>biegłemu</b> — to kosztuje kilka ruchów.</p><p>Odblokowany telefon przeglądacie za darmo: wiadomości, połączenia, aplikacje, kosz. Żeby znalezisko wykorzystać w śledztwie, <b>dołączcie je do akt</b> — jeden ruch.</p><p class="g-tip">Błędny kod nic nie kosztuje, ale na ślepo go nie zgadniecie. Ktoś może wiedzieć, jakie kody ustawia właściciel.</p>` });
  if (clock) cards.splice(3, 0, { k: 'Zegar i mapa', t: 'W tej sprawie liczy się czas', b: `<p>Zamiast licznika ruchów na górnym pasku jest <b>zegar</b>. Każda czynność trwa: pytanie kilka minut, przeszukanie punktu dłużej, przejście szlakiem — tyle, ile pokazuje mapa. Zegar stoi, kiedy nic nie robicie, więc przerwa na obiad niczego nie zmienia.</p><p>O ustalonych godzinach dzieją się rzeczy, na które nie macie wpływu: zmienia się pogoda, przychodzą wyniki badań. Stuknijcie zegar, żeby zobaczyć plan dnia. Niektórych śladów nie da się zbadać po czasie — ale sprawę zawsze da się rozwiązać.</p><p>Na <b>mapie</b> (zakładka Miejsca) widzicie, gdzie jesteście. Przeszukujecie tylko miejsca w tym punkcie mapy i rozmawiacie tylko z osobami, które są obok.</p><p class="g-tip">Wynik zależy od godziny złożenia raportu. Planujcie trasę, zanim ruszycie w drogę.</p>` });
  return cards;
}
function ovGuide(o) {
  const cards = guideCards(o.mode, o.diff, o.clock, o.x); const i = Math.max(0, Math.min(cards.length - 1, o.i || 0)); const cd = cards[i]; const last = i === cards.length - 1;
  return { title: 'Jak grać', kicker: `Instruktaż · ${o.mode === 'phones' ? 'Telewizor + telefony' : 'Wspólny stół'}`, body: `
   <div class="g-dots">${cards.map((_, k) => `<button class="${k === i ? 'on' : ''}" data-a="guide-go" data-i="${k}" aria-label="Karta ${k + 1}"></button>`).join('')}</div>
   <article class="paper g-card"><div class="eyebrow">${String(i + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')} · ${esc(cd.k)}</div><h2>${esc(cd.t)}</h2>${cd.b}</article>
   <div class="g-nav">${i > 0 ? `<button class="btn ghost" data-a="guide-go" data-i="${i - 1}">Wstecz</button>` : '<span></span>'}${last ? `<button class="btn" data-a="guide-end">Zaczynamy</button>` : `<button class="btn" data-a="guide-go" data-i="${i + 1}">Dalej</button>`}</div>
   ${o.after ? `<div class="g-skip"><button class="linkish" data-a="guide-end">Pomiń instruktaż</button><button class="linkish" data-a="guide-off">Nie pokazuj go przed kolejnymi sprawami</button></div>` : ''}` };
}

function startMsg(c, g) {
  const hasUnl = !!(c.unlocks && c.unlocks.length), nov = c.novelties || [];
  if ((hasUnl || nov.length) && !g.unlockSeen) {
    openOv({ type: 'msg', title: hasUnl ? 'Nowe uprawnienia wydziału' : 'W tej sprawie po raz pierwszy', kicker: 'Akta ' + c.id, body: `${c.unlockNote ? `<blockquote class="quote unlock-q">${esc(c.unlockNote.text)}<cite>— ${esc(c.unlockNote.by)}</cite></blockquote>` : ''}
      <div class="unlocks">${(c.unlocks || []).map(id => FEATURES[id]).filter(Boolean).map(f => `<article class="unlock"><span class="eyebrow">Odblokowane</span><h3>${esc(f.name)}</h3><p>${esc(f.text)}</p><p class="muted">${esc(f.where)}</p></article>`).join('')}${nov.map(f => `<article class="unlock nov"><span class="eyebrow">Nowość w tej sprawie</span><h3>${esc(f.name)}</h3><p>${esc(f.text)}</p><p class="muted">${esc(f.where)}</p></article>`).join('')}</div>
      <p class="muted" style="font-size:.85rem">${hasUnl ? 'Odblokowane uprawnienia zostają z wami w kolejnych sprawach. Spis jest w Kronice wydziału.' : 'Te mechaniki działają w tej sprawie. Uprawnienia z poprzednich spraw — bazy danych, okazywanie dowodów i oględziny na zdjęciu — działają jak dotąd.'}</p>
      <button class="btn block" data-a="unlock-ok">Rozumiem, zaczynamy</button>` });
    return;
  }
  const roles = g.players.map(p => `<li><b>${esc(p.name)}</b> — ${esc(ROLES.find(r => r.id === p.role).name)}: <span class="muted">${esc(ROLES.find(r => r.id === p.role).tip)}</span></li>`).join('');
  openOv({ type: 'msg', title: 'Śledztwo rozpoczęte', kicker: 'Akta ' + c.id, body: `<p>Macie przed sobą akta startowe — zacznijcie od nich. Potem przeszukujcie miejsca i przesłuchujcie świadków.</p>${c.mode === 'table' ? '<p class="muted">Gracie przy wspólnym stole: wszystko widzicie razem. Pamiętajcie o Centrali wydziału — niektóre informacje są tylko tam.</p>' : '<p class="muted">Pamiętajcie: każdy z was wie coś, czego nie wie reszta.</p>'}${(CATALOG || []).some(k => k.id === c.id && k.print) ? '<p class="muted" style="font-size:.85rem">Lubicie notować na papierze? W Ustawieniach, w części „Do wydruku”, jest nieobowiązkowy PDF tej sprawy: osoby, miejsca i puste arkusze na oś czasu i podejrzanych.</p>' : ''}<h4 class="eyebrow" style="margin-top:18px">Podział ról</h4><ul class="roles">${roles}</ul>` });
}
/* ---------- akcje ---------- */
const ctx = () => { const r = route(); return { c: caseFor(r.id), g: G(r.id), r }; };
let btTimer = null, btShow = null;
function renderBt() {
  let root = $('#bt-root'); if (!root) { root = document.createElement('div'); root.id = 'bt-root'; document.body.appendChild(root); }
  const r = route(); const c = btShow && r.id && CASES[r.id] && caseFor(r.id); const b = c && (String(btShow).startsWith('u:') ? unlockBt(c, btShow.slice(2)) : (c.breakthroughs || []).find(x => x.id === btShow));
  if (!b) { const ov = root.querySelector('video'); if (ov) { ov.pause(); duck(false); } root.innerHTML = ''; btShow = null; if (!ovStack.length) document.body.style.overflow = ''; return; }
  const vOK = b.video && mediaOK(b.video) && S.settings.motion !== 'off'; const pst = vOK ? b.video.replace(/\.mp4$/, '.webp') : (b.img || c.art || c.cover);
  const media = vOK ? `<div class="bt-media"><div class="bt-bg" style="background-image:url('${esc(pst)}')"></div><video class="bt-fg bt-vid" src="${esc(b.video)}" poster="${esc(pst)}" autoplay muted playsinline preload="auto"></video></div>` : `<div class="bt-media"><div class="bt-bg" style="background-image:url('${esc(b.img || c.art || c.cover)}')"></div><img class="bt-fg kb" src="${esc(b.img || c.art || c.cover)}" alt=""></div>`;
  root.innerHTML = `<div class="bt" data-a="bt-close" role="dialog" aria-modal="true" aria-label="Przełom: ${esc(b.title)}"><div class="bt-in">${media}<div class="bt-shade"></div><div class="bt-text"><span class="bt-stamp">${b.loc ? 'Przełom w śledztwie' : 'Przełom'}</span><h2>${esc(b.title)}</h2><p>${esc(b.text)}</p>${b.loc ? `<p class="bt-where">${I.lock} Odblokowane: ${b.spots.map(esc).join(', ')} — ${esc(b.locName)}</p><div class="bt-btns"><button class="btn" data-a="bt-loc" data-id="${esc(b.loc)}">Przejdź do miejsca</button><button class="btn ghost" data-a="bt-close">Później</button></div>` : '<button class="btn" data-a="bt-close">Dalej</button>'}</div></div></div>`;
  document.body.style.overflow = 'hidden'; const vid = root.querySelector('video');
  if (vid) { vid.volume = vol('fx'); vid.onended = () => { vid.currentTime = Math.max(0, vid.duration - 0.05); vid.pause(); }; const go = () => vid.play().catch(() => {}); if (S.settings.sound) { vid.muted = false; duck(true); vid.play().catch(() => { vid.muted = true; go(); }); } else go(); }
  const bt = root.querySelector('.btn'); if (bt) setTimeout(() => bt.focus({ preventScroll: true }), 900);
}
function unlockBt(c, sid) { // przełom „bez filmu”: odblokowane miejsce (nakaz, zgoda prokuratora…)
  for (const l of c.locations) { const sp = l.spots.find(x => x.id === sid); if (!sp) continue;
    const key = sp.unlockText || sp.id; const all = c.locations.flatMap(L => L.spots.filter(x => x.requires && x.requires.all && (x.unlockText || x.id) === key).map(x => ({ x, L })));
    const here = all.filter(o => o.L.id === l.id).map(o => o.x.name);
    return { id: 'u:' + sid, title: sp.unlockTitle || 'Nowe uprawnienia', text: sp.unlockText || `Możecie teraz przeszukać: ${sp.name} (${l.name}).`, img: l.img, loc: l.id, locName: l.name, spots: here }; }
  return null;
}
function gatedSpots(c) { return c.locations.flatMap(l => l.spots.filter(s => s.requires && s.requires.all)); }
function checkUnlocks(c, g) {
  const gs = gatedSpots(c); if (!gs.length) return null;
  if (!g.unl) { g.unl = gs.filter(s => spotState(c, g, s) !== 'locked').map(s => s.id); save(); return null; } // stare zapisy: bez zaległych komunikatów
  const n = gs.find(s => !g.unl.includes(s.id) && spotState(c, g, s) !== 'locked'); if (!n) return null;
  const key = n.unlockText || n.id; gs.filter(s => (s.unlockText || s.id) === key && spotState(c, g, s) !== 'locked').forEach(s => { if (!g.unl.includes(s.id)) g.unl.push(s.id); });
  save(); return 'u:' + n.id;
}
function checkLater(id) { if (String(id).startsWith('u:')) { const r = route(); const g = r.id && G(r.id); if (g && g.unl) { const c = caseFor(r.id); const sp = gatedSpots(c).find(s => s.id === id.slice(2)); const key = sp && (sp.unlockText || sp.id); g.unl = g.unl.filter(x => { const o = gatedSpots(c).find(s => s.id === x); return !o || (o.unlockText || o.id) !== key; }); save(); } return; } const r = route(); const g = r.id && G(r.id); if (g) { g.bt = (g.bt || []).filter(x => x !== id); save(); } }
function checkBreakthroughs() {
  const r = route(); if (r.name !== 'gra' || !r.id) return; const g = G(r.id); const c = r.id && CASES[r.id] && caseFor(r.id); if (!c || !g || g.report) return; if (!c.breakthroughs) c.breakthroughs = [];
  if (!g.bt) { g.bt = c.breakthroughs.filter(b => has(g, c, b.when)).map(b => b.id); save(); checkUnlocks(c, g); return; } // gra sprzed 2.9: bez zaległych przełomów
  const nb = c.breakthroughs.find(b => !g.bt.includes(b.id) && has(g, c, b.when));
  const id = nb ? (g.bt.push(nb.id), save(), nb.id) : checkUnlocks(c, g); if (!id) return;
  clearTimeout(btTimer); btTimer = setTimeout(() => { if (btShow) return checkLater(id); btShow = id; renderBt(); sfx('break'); }, 650);
}
const rerender = () => { render(); renderOv(); checkBreakthroughs(); };
const backToPrev = () => { ovStack.pop(); history.back(); setTimeout(rerender, 30); };
function dbRefresh(k) { const box = document.querySelector(`.term-form[data-k="${k}"]`); const term = box && box.closest('.term'); if (!term) return rerender();
  const c = k[0] === 'f' ? FOLDER.c : ctx().c; const g = k[0] === 'f' ? null : ctx().g; const tmp = document.createElement('div'); tmp.innerHTML = terminalHTML(c, k, k[0] !== 'f', g); term.replaceWith(tmp.firstElementChild);
  const f = document.querySelector(`.term-form[data-k="${k}"]`); if (f) f.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); handlers['db-search']({ dataset: { k } }); } }); }
const handlers = {
  home: () => { ovStack = []; renderOv(); go(''); },
  how: () => $('#how').scrollIntoView({ behavior: 'smooth' }),
  soon: () => openOv({ type: 'msg', title: 'W przygotowaniu', kicker: 'Archiwum', body: '<p>Te akta są w opracowaniu. Każda sprawa przechodzi pełny audyt logiki, zanim trafi do archiwum — pojawi się w jednej z najbliższych aktualizacji.</p>' }),
  'open-case': el => go('sprawa/' + el.dataset.id),
  continue: el => go(`gra/${el.dataset.id}/${G(el.dataset.id).report ? 'wynik' : 'akta'}`),
  count: el => { setupCount = +el.dataset.n; render(); },
  mode: el => { setupMode = el.dataset.m; if (setupMode !== 'table' && setupCount < 2) setupCount = 2; render(); setTimeout(() => { const st = document.querySelectorAll('.setup')[1]; st && st.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); },
  'qr-done': () => { const { g, c } = ctx(); g.phase = 'play'; save(); render(); startMsg(c, g); },
  qr: el => openOv({ type: 'qr', i: +el.dataset.i }),
  reveal: () => openOv({ type: 'reveal' }),
  'reveal-go': () => { const { c, g } = ctx(); const v = (($('#revcode') || {}).value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    let hit = null; Object.values(g.priv).flat().forEach(id => { if (codeFor(g, id) === v) hit = id; });
    const o = topOv();
    if (!hit) { o.msg = 'Nie ma dokumentu z takim kodem. Sprawdź kod w telefonie.'; renderOv(); return; }
    if (!g.shared.includes(hit)) { g.shared.push(hit); save(); toast(c.ev[hit].title, 'Ujawniono zespołowi', 'Tajne akta'); }
    ovStack.pop(); history.back(); setTimeout(() => { rerender(); openOv({ type: 'ev', id: hit }); }, 60); },
  begin: async el => {
    const c = await getCase(el.dataset.id);
    const names = Array.from({ length: setupCount }, (_, i) => (setupNames[i] || '').trim() || `Gracz ${i + 1}`);
    if (!setupMode) return;
    S.games[c.id] = newGame(c, names, setupMode, setupDiff); save(); distRevealed = false; go(`gra/${c.id}/akta`);
    const mode = setupMode;
    if (S.settings.guide !== false) setTimeout(() => openOv({ type: 'guide', mode, diff: setupDiff, i: 0, after: true, clock: !!c.clock, x: guideX(c) }), 250);
    else if (mode === 'table') setTimeout(() => startMsg(variant(c, 'table'), S.games[c.id]), 250);
  },
  restart: el => { const id = el.dataset.id; if (!confirm('Zacząć sprawę od nowa? Obecny postęp zostanie usunięty.')) return; delete S.games[id]; save(); ovStack = []; renderOv(); go('sprawa/' + id); },
  'dist-open': () => { distRevealed = true; sfx('stamp'); render(); },
  'dist-next': () => { const { g, c } = ctx(); distRevealed = false; g.distIdx++; if (g.distIdx >= g.players.length) { g.phase = 'play'; save(); render(); setTimeout(() => startMsg(c, g), 200); } else { save(); render(); } },
  tab: el => go(`gra/${route().id}/${el.dataset.tab}`),
  filter: el => { filesFilter = el.dataset.f; render(); },
  ana: el => { anaTab = el.dataset.t; render(); },
  ev: el => openOv({ type: 'ev', id: el.dataset.id }),
  loc: el => openOv({ type: 'loc', id: el.dataset.id }),
  'plan-view': el => { planView[route().id] = +el.dataset.i; render(); },
  person: el => openOv({ type: 'person', id: el.dataset.id, mode: 'talk' }),
  pmode: el => { const o = topOv(); o.mode = el.dataset.m; renderOv(); },
  search: el => { const { c, g } = ctx(); doSearch(c, g, el.dataset.id); rerender(); },
  ask: el => { const { c, g } = ctx(); if (g.asked.includes(el.dataset.id)) return; doAsk(c, g, el.dataset.id); topOv().scrollEnd = true; rerender(); if (voicesOn() && c.voiceDir) { const q = c.q[el.dataset.id]; const L = g.log[q.person]; speak(L[L.length - 1].v); } },
  confront: el => openOv({ type: 'confront', id: el.dataset.id }),
  'confront-with': el => { const { c, g } = ctx(); doConfront(c, g, el.dataset.s, el.dataset.id); if (voicesOn() && c.voiceDir) { const L = g.log[c.stmt[el.dataset.s].person]; speak(L[L.length - 1].v); } let idx = ovStack.length - 1; while (idx > 0 && ovStack[idx].type !== 'confront') idx--; const n = ovStack.length - idx; ovStack = ovStack.slice(0, idx); history.go(-n); const o = topOv(); if (o && o.type === 'person') { o.mode = 'talk'; o.scrollEnd = true; } setTimeout(rerender, 30); },
  'cf-tab': el => { const o = topOv(); if (!o || !(o.type === 'confront' || o.type === 'warrant' || (o.type === 'person' && o.mode === 'show'))) return; o.cat = el.dataset.k; document.querySelectorAll('.cf-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === o.cat)); cfFilter(); },
  'cf-preview': el => openOv({ type: 'ev', id: el.dataset.id, from: el.dataset.s, fromP: el.dataset.p }),
  show: el => { const { c, g } = ctx(); doShow(c, g, el.dataset.p, el.dataset.id); let idx = ovStack.length - 1; while (idx > 0 && ovStack[idx].type !== 'person') idx--; const n = ovStack.length - 1 - idx; const o = ovStack[idx]; o.mode = 'talk'; o.scrollEnd = true; if (n > 0) { ovStack = ovStack.slice(0, idx + 1); history.go(-n); } if (voicesOn() && c.voiceDir) { const L = g.log[el.dataset.p]; speak(L[L.length - 1].v); } setTimeout(rerender, 30); },
  'db-base': el => { const st = dbUI[el.dataset.k]; if (!st) return; st.base = el.dataset.b; st.res = null; st.err = null; dbRefresh(el.dataset.k); },
  'db-search': el => { const k = el.dataset.k; const st = dbUI[k]; const form = document.querySelector(`.term-form[data-k="${k}"]`); if (!st || !form) return;
    st.f = {}; form.querySelectorAll('input').forEach(i => { if (i.value.trim()) st.f[i.name] = i.value; });
    const x = k[0] === 'f' ? FOLDER.x : dbCtx(ctx().c); const r = dbSearch(st.base, st.f, x); st.res = r.res || null; st.err = r.err || null; dbRefresh(k); },
  'unlock-ok': () => { const { c, g } = ctx(); g.unlockSeen = true; S.unlocked = [...new Set([...(S.unlocked || []), ...(c.unlocks || [])])]; save(); ovStack = []; history.back(); setTimeout(() => startMsg(c, g), 200); },
  'look-open': el => openOv({ type: 'look', id: el.dataset.id }),
  'fold-tab': el => { folderTab = el.dataset.t; render(); },
  'db-rec': el => openOv({ type: 'dbrec', id: el.dataset.id, k: el.dataset.k }),
  'db-attach': el => { const { c, g } = ctx(); doAttach(c, g, el.dataset.id); rerender(); },
  puzzle: el => openOv({ type: 'puzzle', id: el.dataset.id }),
  warrant: el => openOv({ type: 'warrant', id: el.dataset.id, picks: [] }),
  wpick: el => { const o = topOv(); if (!o || o.type !== 'warrant') return; const id = el.dataset.id; const i = o.picks.indexOf(id); if (i >= 0) o.picks.splice(i, 1); else if (o.picks.length < 3) o.picks.push(id); else { toast('Najwyżej trzy dowody', 'Odznaczcie jeden, by wybrać inny', 'Wniosek'); return; } o.msg = null; const sc = $('.ov-body') ? $('.ov-body').scrollTop : 0; renderOv(); if ($('.ov-body')) $('.ov-body').scrollTop = sc; },
  'warrant-go': el => { const { c, g } = ctx(); const o = topOv(); if (!o || o.type !== 'warrant') return; const r = doWarrant(c, g, el.dataset.id, o.picks); if (!r) return;
    if (r.ok) { sfx('stamp'); toast(c.warrant[el.dataset.id].title, 'Zgoda prokuratora', 'Prokurator'); (c.warrant[el.dataset.id].gives || []).forEach((id, i) => setTimeout(() => toast(c.ev[id].title, c.ev[id].summary, 'Nowy dowód', id), 600 + i * 450)); o.msg = null; }
    else { sfx('wrong'); o.msg = r.reason; } rerender(); const b = $('.ov-body'); if (b) b.scrollTop = 0; },
  phone: el => openOv({ type: 'phone', id: el.dataset.id }),
  'ph-key': el => { const { c, g } = ctx(); const o = topOv(); if (!o || o.type !== 'phone') return; o.pin = ((o.pin || '') + el.dataset.k).slice(0, 4); o.msg = null;
    if (o.pin.length === 4) { const P = c.ev[o.id].phone; if (o.pin === P.pin) { o.pin = ''; phoneOpen(c, g, o.id, 'pin'); rerender(); return; } g.phones = g.phones || {}; const st = g.phones[o.id] = g.phones[o.id] || {}; st.tries = (st.tries || 0) + 1; save(); o.pin = ''; o.msg = 'Błędny kod'; sfx('wrong'); }
    renderOv(); },
  'ph-del': () => { const o = topOv(); if (!o || o.type !== 'phone') return; o.pin = (o.pin || '').slice(0, -1); renderOv(); },
  'ph-expert': el => { const { c, g } = ctx(); const P = c.ev[el.dataset.id].phone; if (!confirm(`Przekazać telefon biegłemu? To ${P.expert} ruchy.`)) return; g.actions += P.expert; if (c.clock) clockAdvance(c, g, P.expertMin || 120); phoneOpen(c, g, el.dataset.id, 'expert'); rerender(); },
  'ph-app': el => { const o = topOv(); o.app = el.dataset.id; o.item = null; renderOv(); },
  'ph-item': el => { const o = topOv(); o.item = el.dataset.id; renderOv(); },
  'ph-back': () => { const o = topOv(); if (o.item) o.item = null; else o.app = null; renderOv(); },
  'ph-attach': el => { const { c, g } = ctx(); const id = el.dataset.id; if (known(g, id) || !c.phoneItem[id] || !has(g, c, 'ph:' + c.phoneItem[id].phone)) return; spend(c, g, 'attach'); gain(g, c, [id]); save(); rerender(); },
  'puzzle-from-spot': el => { const { c, g } = ctx(); const pz = c.puzzle[el.dataset.id]; if (puzzleVisible(c, g, pz)) openOv({ type: 'puzzle', id: pz.id }); else openOv({ type: 'msg', title: pz.title, kicker: 'Za mało danych', body: '<p>Na razie nie macie materiałów, które pozwoliłyby się do tego zabrać. Szukajcie dalej.</p>' }); },
  dial: el => { const id = el.dataset.id, i = +el.dataset.i; const { c } = ctx(); const max = c.puzzle[id].input === 'time' && i === 0 ? 3 : c.puzzle[id].input === 'time' && i === 2 ? 6 : 10; dialVals[id][i] = (dialVals[id][i] + +el.dataset.d + max) % max; renderOv(); },
  solve: el => { const { c, g } = ctx(); const msg = doSolve(c, g, el.dataset.id); const o = topOv(); o.msg = msg; rerender(); },
  phint: el => { const { g } = ctx(); const st = (g.puzzles[el.dataset.id] = g.puzzles[el.dataset.id] || { hints: 0, attempts: 0 }); st.hints = (st.hints || 0) + 1; if (usePower(g, 'hint')) st.free = (st.free || 0) + 1; save(); renderOv(); },
  priv: el => openOv({ type: 'priv', i: +el.dataset.i, opened: false }),
  'priv-open': () => { topOv().opened = true; sfx('stamp'); renderOv(); },
  share: el => { const { c, g } = ctx(); if (!g.shared.includes(el.dataset.id)) { g.shared.push(el.dataset.id); save(); toast(c.ev[el.dataset.id].title, 'Ujawniono zespołowi', 'Tajne akta'); } rerender(); },
  pin: el => { const { g } = ctx(); pinToBoard(g, el.dataset.key); },
  'pin-frag': el => { const { c, g } = ctx(); const id = el.dataset.id, bi = +el.dataset.b, si = +el.dataset.s; if (!visibleEvidence(g, c).includes(id)) return; const f = fragOf(c, id, bi, si); if (!f) return; pinToBoard(g, `f:${id}:${bi}:${si}`, f.text.slice(0, 700), { src: id, fmt: f.fmt, by: f.by || '' }); },
  'note-edit': () => { const { g } = ctx(); const it = boardSel && boardItem(g, boardSel); if (!it || !boardSel.startsWith('n:')) return; const t = prompt('Treść notatki:', it.text || ''); if (t != null && t.trim()) { it.text = t.trim().slice(0, 300); save(); render(); } },
  'board-arrange': () => { const { g } = ctx(); arrangeBoard(g); save(); render(); toast('Tablica uporządkowana', '', 'Tablica'); },
  'board-fold': () => { const { g } = ctx(); const evs = g.board.items.filter(x => x.key.startsWith('ev:')); const openAll = evs.some(x => !x.open); evs.forEach(x => { x.open = openAll; }); save(); render(); },
  'link-mode': () => { linkMode = !linkMode; if (!linkMode) boardSel = null; render(); if (linkMode) toast('Łączenie', 'Dotknij pierwszej, potem drugiej karty', 'Tablica'); },
  'note-add': () => { const t = prompt('Treść notatki na tablicy:'); if (t && t.trim()) { const { g } = ctx(); pinToBoard(g, 'n:' + Date.now(), t.trim().slice(0, 300)); render(); } },
  'board-del': () => { const { g } = ctx(); if (!boardSel) return; g.board.items = g.board.items.filter(x => x.key !== boardSel); g.board.links = g.board.links.filter(l => l.a !== boardSel && l.b !== boardSel); boardSel = null; save(); render(); },
  zoom: el => { const { g } = ctx(); const w = $('#bwrap'); boardZoomTo(g, Math.round(((g.board.zoom || 1) + 0.2 * +el.dataset.d) * 10) / 10, w ? w.clientWidth / 2 : 0, w ? w.clientHeight / 2 : 0); save(); },
  trop: () => openOv({ type: 'trop' }),
  'trop-go': () => { const { c, g } = ctx(); const rule = c.hintTrail.find(h => (!h.when || h.when.every(t => has(g, c, t))) && !(h.unless && h.unless.every(t => has(g, c, t)))); if (usePower(g, 'trop')) g.freeTrops = (g.freeTrops || 0) + 1; else g.trops++; save(); topOv().text = rule ? rule.text : 'Macie wszystko, czego potrzeba.'; rerender(); },
  rstep: el => { const { g, c } = ctx(); g.draft.step = Math.max(0, Math.min(c.report.questions.length, g.draft.step + +el.dataset.d)); save(); render(); $('#main') && ($('#main').scrollTop = 0); },
  rmulti: el => { const { g } = ctx(); const a = g.draft.answers[el.dataset.q] = g.draft.answers[el.dataset.q] || []; const i = a.indexOf(el.dataset.k); if (i >= 0) a.splice(i, 1); else a.push(el.dataset.k); save(); render(); },
  ropt: el => { const { g } = ctx(); g.draft.answers[el.dataset.q] = el.dataset.k; save(); render(); },
  rproof: el => { const { g } = ctx(); const p = g.draft.proofs; const id = el.dataset.id; const i = p.indexOf(id); if (i >= 0) p.splice(i, 1); else if (p.length < +el.dataset.max) p.push(id); else toast('Limit dowodów', 'Odznacz jeden, by wybrać inny', 'Raport'); save(); render(); },
  rcharge: el => { const { g } = ctx(); const d = g.draft; d.charge = d.charge || {}; const a = d.charge[el.dataset.q] = d.charge[el.dataset.q] || []; const id = el.dataset.id; const i = a.indexOf(id); if (i >= 0) a.splice(i, 1); else if (a.length < +el.dataset.max) a.push(id); else { toast('Limit dowodów', 'Odznaczcie jeden, by wybrać inny', 'Akt oskarżenia'); return; } save(); render(); },
  rord: el => { const { g } = ctx(); const o = g.draft.order; const i = +el.dataset.i, j = i + +el.dataset.d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; save(); render(); },
  submit: () => { const { c, g } = ctx(); if (!confirm('Złożyć raport? Nie będzie można go zmienić.')) return; g.report = score(c, g); g.phase = 'done'; addChronicle(c, g); save(); sfx('stamp'); go(`gra/${c.id}/wynik`); },
  decide: el => { const { g } = ctx(); g.report.decision = el.dataset.id; save(); render(); },
  sound: () => { S.settings.sound = !S.settings.sound; save(); if (S.settings.sound) audioCtx(); syncAudio(); if (S.settings.sound) setTimeout(() => sfx('paper'), 150); rerender(); },
  text: el => { S.settings.text = el.dataset.v; save(); applySettings(); renderOv(); },
  'test-fx': () => sfx('stamp'),
  tv: () => { S.settings.tv = !S.settings.tv; save(); applySettings(); rerender(); },
  motion: () => { S.settings.motion = S.settings.motion === 'on' ? 'off' : 'on'; save(); applySettings(); renderOv(); },
  settings: () => openOv({ type: 'settings' }),
  'check-update': async () => {
    if (!swReg || !navigator.onLine) { toast('Brak połączenia', 'Sprawdzę, gdy wróci internet', 'Aktualizacja'); return; }
    toast('Sprawdzam aktualizację…', 'Wersja ' + VERSION, 'Aktualizacja');
    try { await swReg.update(); } catch (_) {}
    setTimeout(() => { if (swReg.installing || swReg.waiting) toast('Pobieram nową wersję', 'Gra za chwilę przeładuje się sama', 'Aktualizacja'); else toast('Masz najnowszą wersję', 'Wersja ' + VERSION, 'Aktualizacja'); }, 1200);
  },
  'case-menu': () => openOv({ type: 'menu' }),
  'guide-toggle': () => { S.settings.guide = S.settings.guide === false; save(); renderOv(); },
  chronicle: () => { ovStack = []; renderOv(); go('kronika'); },
  diff: el => { setupDiff = el.dataset.k; render(); },
  vplay: el => { if (el.classList.contains('on')) { stopVoice(); el.classList.remove('on'); return; } speak(el.dataset.src, el); },
  'voices-toggle': () => { S.settings.voices = !voicesOn(); save(); if (!voicesOn()) stopVoice(); renderOv(); },
  power: el => { const { g } = ctx(); const P = POWERS[el.dataset.role]; if (!P || (g.used || {})[el.dataset.role]) return; if (P.kind === 'par') { g.used[el.dataset.role] = true; g.parBonus = (g.parBonus || 0) + 3; toast(P.name, ctx().c.clock ? `Norma czasu +${fmtDur(3 * (ctx().c.clock.unit || 10))}` : 'Norma ruchów +3', 'Rola'); } else { g.armed = P.kind; toast(P.name, 'Zadziała przy następnej pasującej akcji', 'Rola'); } save(); render(); },
  'power-off': () => { const { g } = ctx(); g.armed = null; save(); render(); },
  'to-report': () => { const { c, g } = ctx(); if (g.mode === 'phones' && !g.vote && c.report.questions.some(q => q.id === 'r-who')) openOv({ type: 'msg', title: 'Najpierw głosowanie?', kicker: 'Przed aktem oskarżenia', body: `<p>Zanim podpiszecie raport, sprawdźcie, czy cały zespół myśli to samo. Głosowanie zajmie minutę.</p><div class="row-actions"><button class="btn" data-a="vote">Głosujemy</button><button class="btn ghost" data-a="report-go">Pomiń — prosto do raportu</button></div>` }); else go(`gra/${c.id}/raport`); },
  'report-go': () => { const { c } = ctx(); ovStack = []; renderOv(); go(`gra/${c.id}/raport`); },
  vote: () => { if (ovStack.length) { ovStack = [{ type: 'vote', st: 0 }]; renderOv(); } else openOv({ type: 'vote', st: 0 }); },
  'vote-go': () => { const o = topOv(); o.st = 1; renderOv(); let n = 3; const tick = () => { const el = $('#votecount'); if (!el) return; if (n > 1) { n--; el.textContent = n; sfx('paper'); setTimeout(tick, 900); } else { o.st = 2; renderOv(); sfx('stamp'); } }; setTimeout(tick, 900); },
  'vote-res': el => { const { c, g } = ctx(); g.vote = el.dataset.v; save(); ovStack.pop(); history.back(); setTimeout(() => { if (g.vote === 'zgodni') go(`gra/${c.id}/raport`); else { anaTab = 'podejrzani'; render(); toast('Dyskusja', 'Wróćcie do tabeli podejrzanych', 'Zespół'); } }, 60); },
  'vote-card': () => { const w = $('#v-who'), m = $('#v-mot'), card = $('#v-card'); if (!w || !w.value) { alert('Wybierz sprawcę.'); return; } card.hidden = false; card.innerHTML = `<div class="eyebrow">Mój typ</div><b>${esc(w.value)}</b>${m && m.value ? `<small>${esc(m.value)}</small>` : ''}<p class="muted">Schowaj telefon ekranem w dół do sygnału.</p>`; card.scrollIntoView({ behavior: 'smooth' }); },
  'bt-loc': el => { const id = el.dataset.id; btShow = null; renderBt(); openOv({ type: 'loc', id }); setTimeout(checkBreakthroughs, 60); },
  'bt-close': (el, e) => { if (e && e.target.closest('.bt-text') && !e.target.closest('[data-a="bt-close"].btn')) return; btShow = null; renderBt(); renderOv(); setTimeout(checkBreakthroughs, 60); },
  pzoom: el => openOv({ type: 'zoom', src: el.dataset.src }),
  amark: el => { S.marks = S.marks || {}; if (!S.marks[el.dataset.c]) { S.marks[el.dataset.c] = el.dataset.l; save(); toast('Zabezpieczono obcą pieczęć', `Ślady Archiwisty: ${Object.keys(S.marks).length} z ${MARK_ORDER.length}`, 'Archiwum'); sfx('stamp'); } else toast('Ta pieczęć jest już w kronice', '', 'Archiwum'); renderOv(); },
  'print-pdf': async el => {
    const href = el.dataset.href, name = el.dataset.name, lab = el.querySelector('small');
    const touch = matchMedia('(pointer:coarse)').matches || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const dl = u => { const a = document.createElement('a'); a.href = u; a.download = name; a.rel = 'noopener'; if (!touch) a.target = '_blank'; document.body.appendChild(a); a.click(); a.remove(); };
    if (!touch) return dl(href);
    try {
      let f = PDFS[href];
      if (!f) { lab.textContent = 'Pobieram…'; f = PDFS[href] = new File([await (await fetch(href)).blob()], name, { type: 'application/pdf' }); }
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        try { await navigator.share({ files: [f], title: name }); lab.textContent = 'PDF'; }
        catch (err) { lab.textContent = err && err.name === 'NotAllowedError' ? 'Gotowe — dotknij jeszcze raz' : 'PDF'; }
        return;
      }
      dl(URL.createObjectURL(f)); lab.textContent = 'PDF';
    } catch (err) { lab.textContent = 'PDF'; toast('Nie udało się pobrać PDF', 'Sprawdźcie połączenie z internetem i spróbujcie jeszcze raz.', 'Błąd'); }
  },
  'print-report': () => { const { c, g } = ctx(); if (g && g.report) printReport(c, g); },
  voice: el => { if (window.__voice && !window.__voice.paused && el.classList.contains('on')) { stopVoice(); return; } const L = el.querySelector('.vl'), T0 = L && (L.dataset.t || (L.dataset.t = L.textContent)); speak(el.dataset.src); const v = window.__voice; if (!v) return; el.classList.add('on'); if (L) L.textContent = 'Zatrzymaj briefing'; const off = () => { el.classList.remove('on'); if (L) L.textContent = T0; }; const t0 = voTok; const chk = setInterval(() => { if (voTok !== t0 || !window.__voice || window.__voice.paused) { clearInterval(chk); off(); } }, 300); },
  'show-guide': () => { const { c, g } = ctx(); ovStack.pop(); history.back(); setTimeout(() => openOv({ type: 'guide', mode: g.mode === 'table' ? 'table' : 'phones', diff: g.diff, i: 0, clock: !!(c && c.clock), x: guideX(c) }), 60); },
  'guide-go': el => { const o = topOv(); if (o && o.type === 'guide') { o.i = +el.dataset.i; renderOv(); const b = $('.ov-body'); if (b) b.scrollTop = 0; } },
  'guide-off': () => { S.settings.guide = false; save(); handlers['guide-end'](); },
  'guide-end': () => { const o = topOv(); ovStack.pop(); history.back(); setTimeout(renderOv, 0); if (o && o.after) { const { c, g } = ctx(); if (c && g && g.mode === 'table' && g.phase === 'play') setTimeout(() => startMsg(c, g), 120); } },
  'show-brief': () => { const { c } = ctx(); openOv({ type: 'msg', title: c.title, kicker: 'Briefing', body: `${prologueHTML(c)}<article class="paper brief"><p class="lead">${esc(c.intro.lead)}</p>${c.intro.brief.map(p => `<p>${esc(p)}</p>`).join('')}<h4>Zadanie zespołu</h4><ol>${c.intro.task.map(t => `<li>${esc(t)}</li>`).join('')}</ol><h4>Zasady</h4><ul>${c.intro.rules.map(t => `<li>${esc(t)}</li>`).join('')}</ul></article>` }); },
  export: async () => { const name = `slad-zapis-${new Date().toISOString().slice(0, 10)}.json`; const blob = new Blob([JSON.stringify({ app: 'slad', version: VERSION, exported: new Date().toISOString(), data: S }, null, 1)], { type: 'application/json' });
    try { const file = new File([blob], name, { type: 'application/json' }); if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Zapis ŚLAD' }); return; } } catch (err) { if (err && err.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `slad-zapis-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); },
  wipe: () => { if (!confirm('Usunąć wszystkie zapisy na tym urządzeniu?')) return; S = freshStore(); save(); ovStack = []; renderOv(); go(''); },
  close: () => closeOv(),
  clock: () => openOv({ type: 'clock' }),
  travel: el => openOv({ type: 'travel', id: el.dataset.id }),
  'travel-go': el => { const { c, g } = ctx(); const id = el.dataset.id; const P = doTravel(c, g, id); const n = ovStack.length; if (history.state && history.state.ov) history.go(-n); else ovStack = [];
    setTimeout(() => { rerender(); if (P) { toast(nodeName(c, id), `Na miejscu o ${fmtHM(nowMin(c, g))} · przejście ${fmtDur(P.total)}`, 'Mapa'); sfx('paper'); } }, 90); },
  wait: () => { const { c, g } = ctx(); clockAdvance(c, g, c.clock.costs.wait || 30); save(); rerender(); },
  'wait-until': el => { const { c, g } = ctx(); const ev = c.clock.events.find(e => e.id === el.dataset.id); const d = ev ? hm(ev.at) - nowMin(c, g) : 0; if (d > 0) clockAdvance(c, g, d); save(); rerender(); },
  listen: el => openOv({ type: 'listen', id: el.dataset.id }),
  lplay: () => { if (!LA) return; if (LA.a.paused) LA.a.play().catch(() => {}); else LA.a.pause(); },
  lback: () => { if (LA) LA.a.currentTime = Math.max(0, (LA.a.currentTime || 0) - 3); },
  lmark: () => { if (!LA) return; LA.a.pause(); laMark = LA.a.currentTime || 0; const box = $('#lopts'); if (box) { box.hidden = false; $('#lat').textContent = `Moment ${laMark.toFixed(1).replace('.', ',')} s — co słychać w tle?`; box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } },
  lpick: el => { const { c, g } = ctx(); if (laMark == null) return; const r = listenPick(c, g, el.dataset.id, el.dataset.l, laMark); laMark = null;
    if (r.hit) { sfx('unlock'); toast(r.hit.label, 'Rozpoznany dźwięk', 'Nagranie'); rerender(); return; }
    const box = $('#lopts'), m = $('#lmsg'); if (box) box.hidden = true; if (m) { m.hidden = false; m.textContent = r.msg || 'W tym miejscu nagrania tego nie słychać. Posłuchajcie jeszcze raz.'; clearTimeout(m._t); m._t = setTimeout(() => { m.hidden = true; }, 3200); } if (!r.msg) sfx('wrong'); },
  lhint: el => { const { c, g } = ctx(); const m = listenHint(c, g, el.dataset.id); if (m) toast(m.label, `Analiza technika · ${m.at[0][0].toFixed(1).replace('.', ',')} s`, 'Nagranie'); rerender(); },
  'close-all': () => { const n = ovStack.length; if (history.state && history.state.ov) history.go(-n); else { ovStack = []; renderOv(); } },
  'ov-bg': (el, e) => { if (e.target === el) handlers['close-all'](); }
};
const PDFS = {};
document.addEventListener('touchstart', e => {
  const el = e.target.closest && e.target.closest('[data-a="print-pdf"]'); if (!el || PDFS[el.dataset.href]) return;
  const href = el.dataset.href; fetch(href).then(r => r.blob()).then(b => { if (!PDFS[href]) PDFS[href] = new File([b], el.dataset.name, { type: 'application/pdf' }); }).catch(() => {});
}, { passive: true });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const h = handlers[el.dataset.a]; if (!h) return;
  if (el.dataset.a === 'ov-bg' && e.target !== el) return;
  e.preventDefault(); h(el, e);
});
document.addEventListener('input', e => {
  if (e.target.dataset.vol) { S.settings[e.target.dataset.vol] = +e.target.value / 100; clearTimeout(handlers._vt); handlers._vt = setTimeout(save, 300); if (e.target.dataset.vol === 'music' && AU.amb && AU.ctx) AU.amb.g.gain.setTargetAtTime(vol('music') * 0.9, AU.ctx.currentTime, 0.1); return; }
  if (e.target.dataset.name !== undefined) setupNames[+e.target.dataset.name] = e.target.value;
  if (e.target.dataset.mx) { const { g } = ctx(); const [pid, col] = e.target.dataset.mx.split('|'); g.matrix = g.matrix || {}; (g.matrix[pid] = g.matrix[pid] || {})[col] = e.target.value; clearTimeout(handlers._mt); handlers._mt = setTimeout(save, 400); }
  if (e.target.dataset.gc) { const [pid, r, cl] = e.target.dataset.gc.split('|'); gridVals[pid] = gridVals[pid] || {}; (gridVals[pid][r] = gridVals[pid][r] || {})[cl] = e.target.value; }
  if (e.target.dataset.notes !== undefined) { const { g } = ctx(); g.notes = e.target.value; clearTimeout(handlers._nt); handlers._nt = setTimeout(save, 400); }
});
document.addEventListener('change', async e => {
  if (e.target.dataset.import === undefined) return;
  const f = e.target.files[0]; if (!f) return;
  try { const j = JSON.parse(await f.text()); const d = j && j.app === 'slad' ? j.data : null; if (!d || d.v !== 2 || !d.games || !d.settings) throw new Error('To nie jest plik zapisu ŚLAD 2.'); if (!confirm('Zastąpić obecny postęp danymi z pliku?')) return; S = d; save(); ovStack = []; renderOv(); toast('Zapis wczytany', '', 'Kopia'); go(''); }
  catch (err) { toast('Nie wczytano pliku', err.message, 'Błąd'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && btShow) { handlers['bt-close'](); return; } if (e.key === 'Escape' && ovStack.length) closeOv(); const o = topOv(); if (o && o.type === 'guide' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const n = (o.i || 0) + (e.key === 'ArrowRight' ? 1 : -1); if (n >= 0 && n < guideCards(o.mode, o.diff).length) handlers['guide-go']({ dataset: { i: n } }); } });

/* ---------- PWA: automatyczna aktualizacja ---------- */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  // Nowa wersja przejęła kontrolę → przeładuj raz (postęp jest zapisany, wracamy w to samo miejsce).
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return; reloading = true;
    try { sessionStorage.setItem('slad.updated', '1'); } catch (_) {}
    location.reload();
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      swReg = reg;
      const check = () => { if (navigator.onLine !== false) reg.update().catch(() => {}); };
      check();
      document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
      window.addEventListener('focus', check);
      window.addEventListener('online', check);
      setInterval(check, 15 * 60 * 1000);
    }).catch(() => {});
  });
  try { if (sessionStorage.getItem('slad.updated')) { sessionStorage.removeItem('slad.updated'); setTimeout(() => toast('Gra zaktualizowana', 'Wersja ' + VERSION, 'Aktualizacja'), 600); } } catch (_) {}
}
applySettings();
render();

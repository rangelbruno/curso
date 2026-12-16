// Vila das Palavras — interface: desenha o mundo, lê toque/teclado, mostra diálogos e combate,
// fala as palavras (voz do navegador) e salva o progresso no próprio aparelho (localStorage).
import { PAL, SPRITES, RECOLOR, spriteCanvas, wordPicture } from './sprites.js';
import { playCue } from './sound.js';

const D = window.GAME_DATA;
const R = window.GAME_RULES;
const HX = R.helpers;
const kernel = window.GAKernel(R);
const G = kernel.api;
const S = () => kernel.S;
const $ = (s) => document.querySelector(s);
const WORD = HX.WORD;
const TILE = 16;
const SAVE_KEY = 'vila-das-palavras:v1';
const PREFS_KEY = 'vila-das-palavras:prefs';

// O jogo controla o próprio fluxo (título, pausa); o kernel não injeta menus.
document.documentElement.dataset.gaFlow = 'off';
window.__GA__ = G;
window.__GA_READY__ = false;

let name = 'Hero';
let prefs = { sound: true, slow: false };
try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREFS_KEY) || '{}')); } catch {}
const savePrefs = () => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch {} };

// ---------------------------------------------------------------- voz
const speech = window.speechSynthesis;
let voices = [];
const loadVoices = () => { voices = speech ? speech.getVoices() : []; };
if (speech) { loadVoices(); speech.onvoiceschanged = loadVoices; }
function pickVoice(lang) {
  const pref = lang === 'en' ? ['en-US', 'en-GB', 'en'] : ['pt-BR', 'pt'];
  for (const p of pref) {
    const list = voices.filter((v) => v.lang.replace('_', '-').startsWith(p));
    const nice = list.find((v) => /google|samantha|natural|luciana|francisca|daniel/i.test(v.name));
    if (nice || list[0]) return nice || list[0];
  }
  return null;
}
function speak(text, lang = 'en', opts = {}) {
  if (!prefs.sound || !speech || !text) return;
  speech.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\{name\}/g, name));
  const v = pickVoice(lang);
  if (v) u.voice = v;
  u.lang = lang === 'en' ? 'en-US' : 'pt-BR';
  u.rate = opts.slow || prefs.slow ? 0.6 : lang === 'en' ? 0.85 : 1;
  u.pitch = 1.05;
  speech.speak(u);
}
const cue = (k) => { if (prefs.sound) playCue(k, 'square'); };

// ---------------------------------------------------------------- salvar
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
let saveTimer = 0;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 1, snap: G.snapshot(), name, savedAt: Date.now() })); } catch {}
  }, 250);
}
function readSave() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); return s && s.v === 1 ? s : null; } catch { return null; }
}

// ---------------------------------------------------------------- utilidades de UI
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
};
const img = (canvas, alt = '') => { const i = new Image(); i.src = canvas.toDataURL(); i.alt = alt; return i; };
const picImg = (id) => img(wordPicture(id, 64), WORD[id]?.en || id);
const itemWord = (item) => D.items[item]?.word || item;
const itemImg = (item) => {
  if (D.items[item]?.flower) return img(spriteCanvas('flower', RECOLOR.flower(item.split('-')[1][0] === 'p' ? 'p' : item.split('-')[1][0])), item);
  return picImg(itemWord(item));
};
const sayBtn = (text, lang = 'en', label) => el('button', { type: 'button', class: 'say', 'aria-label': label || 'Ouvir', onclick: (e) => { e.stopPropagation(); speak(text, lang); } }, lang === 'en' ? '🔊' : '🔈');
const L = (en, pt) => ({ en, pt });
const fillName = (s) => s.replace(/\{name\}/g, name);
// Palavra com artigo, tirada da frase de contexto ("It's an egg." → "an egg"; "É um ovo." → "um ovo").
const article = (id) => {
  const w = WORD[id];
  const en = (w.say.match(/^(?:It's|They're) (.+)\.$/) || [])[1] || w.en;
  const pt = (w.sayPt.match(/^(?:É|São) (.+)\.$/) || [])[1] || w.pt;
  return { en, pt };
};

// ---------------------------------------------------------------- aparência
function lookSwap(look) {
  const [s, S2] = D.looks.skin[look.skin];
  const [h, H2] = D.looks.hair[look.hair];
  const [u, U2] = D.looks.shirt[look.shirt];
  return { s, S: S2, h, H: H2, u, U: U2 };
}
const NPC_LOOK = {
  grandma: { s: '#f6d2b0', S: '#d9a882', h: '#d8d0d8', H: '#a89aa2', u: '#9a62b8', U: '#5e3a7a', hat: null },
  farmer: { s: '#e0aa7e', S: '#b98059', h: '#6e4127', H: '#4a2a18', u: '#4f9a45', U: '#2f6a3a', hat: 'hat-straw' },
  baker: { s: '#f6d2b0', S: '#d9a882', h: '#3a2418', H: '#24150d', u: '#fff4e0', U: '#e6d6c0', hat: 'hat-baker' },
  lia: { s: '#b9774c', S: '#8e5534', h: '#2e2a3a', H: '#1a1724', u: '#f4a6ae', U: '#d9707e', hat: 'hat-flowers' },
};
const NPC_NAME = { grandma: 'Grandma Rosa · Vovó Rosa', ana: 'Ana · fazendeira', ben: 'Ben · padeiro', lia: 'Lia', messy: 'Messy · Bagunça' };
const NPC_ART = { grandma: 'grandma', ana: 'farmer', ben: 'baker', lia: 'lia' };
function drawPerson(ctx, x, y, swap, hat, frame = 'hero', flip = false) {
  const body = spriteCanvas(frame, swap);
  ctx.save();
  if (flip) { ctx.translate(x + TILE, y); ctx.scale(-1, 1); ctx.drawImage(body, 0, 0); }
  else ctx.drawImage(body, x, y);
  ctx.restore();
  if (hat && hat !== 'none') ctx.drawImage(spriteCanvas(hat), x, y - 3);
}
function personCanvas(swap, hat, size = 16) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  x.scale(size / 20, size / 20);
  x.translate(2, 3);
  drawPerson(x, 0, 0, swap, hat);
  return c;
}

// ---------------------------------------------------------------- terreno (pré-desenhado)
const W = HX.W, H = HX.H;
const world = document.createElement('canvas');
world.width = W * TILE; world.height = H * TILE;
const wctx = world.getContext('2d');
const terrain = document.createElement('canvas');
terrain.width = W * TILE; terrain.height = H * TILE;
function hash(x, y) { let h = x * 374761393 + y * 668265263; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967296; }
function drawTerrain() {
  const t = terrain.getContext('2d');
  const at = (x, y) => D.map[y]?.[x];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = at(x, y), px = x * TILE, py = y * TILE, r = hash(x, y);
    // grama de base
    t.fillStyle = r < .5 ? '#7cbf5a' : '#76b955';
    t.fillRect(px, py, TILE, TILE);
    t.fillStyle = '#8fd065';
    for (let i = 0; i < 3; i++) { const a = hash(x + i * 7, y + i * 3); t.fillRect(px + Math.floor(a * 14), py + Math.floor(hash(y, x + i) * 14), 1, 2); }
    if (c === ',') {
      t.fillStyle = ['#fff4e0', '#f7d046', '#f4a6ae'][Math.floor(r * 3)];
      t.fillRect(px + 5, py + 6, 2, 2); t.fillRect(px + 10, py + 10, 2, 2);
      t.fillStyle = '#4f9a45'; t.fillRect(px + 5, py + 8, 1, 2); t.fillRect(px + 10, py + 12, 1, 2);
    } else if (c === '=') {
      t.fillStyle = '#e3b77e'; t.fillRect(px, py, TILE, TILE);
      t.fillStyle = '#c99a62';
      for (let i = 0; i < 4; i++) t.fillRect(px + Math.floor(hash(x * 3 + i, y) * 14), py + Math.floor(hash(x, y * 5 + i) * 14), 2, 1);
      t.fillStyle = '#d4a46c';
      if (at(x, y - 1) !== '=') t.fillRect(px, py, TILE, 1);
      if (at(x, y + 1) !== '=') t.fillRect(px, py + 15, TILE, 1);
    } else if (c === 's') {
      t.fillStyle = '#f0d49a'; t.fillRect(px, py, TILE, TILE);
      t.fillStyle = '#e0bd7a'; t.fillRect(px + Math.floor(r * 12), py + 4, 2, 1); t.fillRect(px + 3, py + 11, 2, 1);
    } else if (c === '~') {
      t.fillStyle = '#4f97d8'; t.fillRect(px, py, TILE, TILE);
      t.fillStyle = '#7cc0f0'; t.fillRect(px + 2 + Math.floor(r * 6), py + 4, 4, 1); t.fillRect(px + 8, py + 11, 5, 1);
      if (at(x, y - 1) !== '~') { t.fillStyle = '#9ad6f6'; t.fillRect(px, py, TILE, 2); }
    } else if (c === 'f' || c === 'c') {
      t.fillStyle = '#9a6a44'; t.fillRect(px, py, TILE, TILE);
      t.fillStyle = '#7e5434'; for (let i = 2; i < 16; i += 5) t.fillRect(px, py + i, TILE, 1);
      if (c === 'c') { t.fillStyle = '#4f9a45'; for (const [a, b] of [[3, 3], [10, 8], [5, 12]]) { t.fillRect(px + a, py + b, 1, 3); t.fillRect(px + a + 1, py + b, 1, 2); } }
    } else if (c === '#') {
      t.fillStyle = '#8a5a34';
      const h = at(x - 1, y) === '#' || at(x + 1, y) === '#';
      const v = at(x, y - 1) === '#' || at(x, y + 1) === '#';
      t.fillRect(px + 6, py + 2, 4, 13);
      t.fillStyle = '#6e4127'; t.fillRect(px + 6, py + 14, 4, 1);
      t.fillStyle = '#b07a4a';
      if (h) { t.fillRect(px, py + 5, TILE, 2); t.fillRect(px, py + 10, TILE, 2); }
      if (v) { t.fillRect(px + 7, py, 2, TILE); }
    }
    if (c === 'T') {
      t.fillStyle = 'rgba(30,20,32,.25)'; t.fillRect(px + 3, py + 13, 10, 3);
      t.drawImage(spriteCanvas('tree'), px, py);
    }
  }
  for (const b of D.buildings) drawBuilding(t, b);
}
function drawBuilding(t, b) {
  const px = b.x * TILE, py = b.y * TILE, w = b.w * TILE, h = b.h * TILE;
  const roof = PAL[b.roof];
  const roofDark = { r: '#9b2c32', o: '#b85a1e', R: '#6e1f26' }[b.roof] || '#6e1f26';
  // sombra
  t.fillStyle = 'rgba(30,20,32,.3)'; t.fillRect(px + 4, py + h - 2, w, 5);
  // parede
  const wallTop = py + 22;
  t.fillStyle = b.id === 'barn' ? '#c0443c' : '#fbe9bf'; t.fillRect(px + 2, wallTop, w - 4, h - 22);
  t.fillStyle = b.id === 'barn' ? '#9b2c32' : '#e3c98f';
  for (let yy = wallTop + 6; yy < py + h; yy += 7) t.fillRect(px + 2, yy, w - 4, 1);
  t.strokeStyle = PAL.k; t.lineWidth = 2; t.strokeRect(px + 2, wallTop, w - 4, h - 22);
  // telhado
  t.fillStyle = PAL.k; t.fillRect(px - 1, py + 1, w + 2, 24);
  for (let i = 0; i < 22; i++) {
    t.fillStyle = i % 4 === 3 ? roofDark : roof;
    t.fillRect(px + 1, py + 2 + i, w - 2, 1);
  }
  t.fillStyle = 'rgba(255,255,255,.25)'; t.fillRect(px + 1, py + 2, w - 2, 2);
  // porta
  const [dx, dy] = b.door;
  const doorX = dx * TILE + 3, doorY = dy * TILE - 6;
  t.fillStyle = PAL.k; t.fillRect(doorX - 1, doorY - 1, 12, 23);
  t.fillStyle = b.id === 'barn' ? '#fff4e0' : '#8a5a34'; t.fillRect(doorX, doorY, 10, 22);
  if (b.id === 'barn') { t.strokeStyle = '#c0443c'; t.lineWidth = 2; t.beginPath(); t.moveTo(doorX, doorY); t.lineTo(doorX + 10, doorY + 22); t.moveTo(doorX + 10, doorY); t.lineTo(doorX, doorY + 22); t.stroke(); }
  else { t.fillStyle = PAL.y; t.fillRect(doorX + 7, doorY + 11, 2, 2); }
  // janelas
  t.fillStyle = PAL.k;
  for (const wx of [px + 8, px + w - 20]) {
    if (Math.abs(wx + 6 - (doorX + 5)) < 14) continue;
    t.fillRect(wx - 1, wallTop + 7, 14, 12);
    t.fillStyle = '#9ad6f6'; t.fillRect(wx, wallTop + 8, 12, 10);
    t.fillStyle = PAL.k; t.fillRect(wx + 5, wallTop + 8, 2, 10); t.fillRect(wx, wallTop + 12, 12, 2);
  }
  // placa da padaria
  if (b.id === 'bakery') {
    t.fillStyle = PAL.k; t.fillRect(px + w / 2 - 13, py + 5, 26, 14);
    t.fillStyle = PAL.c; t.fillRect(px + w / 2 - 12, py + 6, 24, 12);
    t.drawImage(spriteCanvas('bread'), px + w / 2 - 8, py + 4);
  }
}

// ---------------------------------------------------------------- render
const canvas = $('#world');
const ctx = canvas.getContext('2d');
let view = { z: 3, cw: 0, ch: 0, camX: 0, camY: 0, vw: 0, vh: 0 };
const pos = { x: 0, y: 0, fx: 0, fy: 0, t: 1, moving: false };
const mpos = new Map();
let frameNo = 0;
function resize() {
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  view.cw = canvas.width; view.ch = canvas.height;
  view.z = Math.max(1, Math.floor(Math.min(view.cw / (9 * TILE), view.ch / (9 * TILE))));
  view.vw = view.cw / view.z; view.vh = view.ch / view.z;
}
addEventListener('resize', resize);

function npcWants(id) {
  const s = S();
  const has = (i) => (s.inv[i] || 0) > 0;
  if (id === 'grandma') return (s.quests.q1 === 'active' && Object.keys(s.words).length >= 3) || (s.quests.q5 === 'active' && !s.met.q5);
  if (id === 'ana') return s.quests.q2 === 'active' && (!s.met.ana || (s.inv.egg || 0) >= 3);
  const qid = id === 'ben' ? 'q3' : 'q4';
  if (s.quests[qid] !== 'active') return false;
  return !s.met[id] || HX.QUEST[qid].needs.some((n) => has(n) && !(s.delivered[qid] || []).includes(n));
}

function draw(now) {
  frameNo++;
  const s = S();
  // anima o passo do jogador (lerp entre casas)
  if (pos.t < 1) {
    pos.t = Math.min(1, pos.t + (now - (pos.last || now)) / 140);
  }
  pos.last = now;
  const ease = pos.t;
  const rx = pos.fx + (s.x - pos.fx) * ease;
  const ry = pos.fy + (s.y - pos.fy) * ease;
  pos.moving = pos.t < 1;

  wctx.drawImage(terrain, 0, 0);
  // água cintilando
  if (Math.floor(now / 600) % 2) {
    wctx.fillStyle = 'rgba(255,255,255,.35)';
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (D.map[y][x] === '~' && hash(x, y) > .6) wctx.fillRect(x * TILE + 4, y * TILE + 7, 3, 1);
  }
  const bob = (k) => (Math.floor(now / 500 + k) % 2);
  const items = [];
  for (const e of D.entities) {
    if (e.kind === 'pickup' && s.taken[e.id]) continue;
    items.push({ y: e.y, draw: () => drawEntity(e, now, bob) });
  }
  for (const m of s.messies) {
    if (m.away) { mpos.delete(m.id); continue; }
    let p = mpos.get(m.id);
    if (!p) { p = { x: m.x, y: m.y }; mpos.set(m.id, p); }
    p.x += (m.x - p.x) * 0.2; p.y += (m.y - p.y) * 0.2;
    items.push({ y: p.y, draw: () => drawMessy(p.x, p.y, now, false) });
  }
  if (s.bossOn) items.push({ y: D.boss.y, draw: () => drawMessy(D.boss.x, D.boss.y, now, true) });
  items.push({ y: ry, draw: () => drawHero(rx, ry, now) });
  items.sort((a, b) => a.y - b.y).forEach((i) => i.draw());

  // destaque na casa à frente do jogador
  if (s.mode === 'explore' && !pos.moving) {
    const [dx, dy] = HX.DIRS[s.face];
    const tx = s.x + dx, ty = s.y + dy;
    if (interactive(tx, ty)) {
      wctx.strokeStyle = Math.floor(now / 300) % 2 ? '#fff4e0' : '#f7d046';
      wctx.lineWidth = 1;
      wctx.strokeRect(tx * TILE + .5, ty * TILE + .5, TILE - 1, TILE - 1);
    }
  }
  // alvo do toque
  if (tapMark && now - tapMark.t < 500) {
    wctx.strokeStyle = '#fff4e0'; wctx.strokeRect(tapMark.x * TILE + 2.5, tapMark.y * TILE + 2.5, TILE - 5, TILE - 5);
  }

  // câmera
  const cx = rx * TILE + TILE / 2, cy = ry * TILE + TILE / 2;
  const clamp = (v, max, size) => (size >= max ? (max - size) / 2 : Math.max(0, Math.min(max - size, v)));
  view.camX = clamp(cx - view.vw / 2, W * TILE, view.vw);
  view.camY = clamp(cy - view.vh / 2, H * TILE, view.vh);
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#2f6a3a';
  ctx.fillRect(0, 0, view.cw, view.ch);
  const z = view.z;
  ctx.setTransform(z, 0, 0, z, Math.round(-view.camX * z), Math.round(-view.camY * z));
  ctx.drawImage(world, 0, 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
function drawEntity(e, now, bob) {
  const px = e.x * TILE, py = e.y * TILE;
  const shadow = () => { wctx.fillStyle = 'rgba(30,20,32,.25)'; wctx.fillRect(px + 3, py + 13, 10, 3); };
  if (e.kind === 'npc') {
    shadow();
    const look = NPC_LOOK[e.art];
    drawPerson(wctx, px, py - 2 + bob(e.x) * 0, look, look.hat);
    if (npcWants(e.id)) {
      const yy = py - 14 - bob(1);
      wctx.fillStyle = PAL.k; wctx.fillRect(px + 5, yy, 7, 10);
      wctx.fillStyle = PAL.y; wctx.fillRect(px + 6, yy + 1, 5, 8);
      wctx.fillStyle = PAL.k; wctx.fillRect(px + 8, yy + 2, 1, 4); wctx.fillRect(px + 8, yy + 7, 1, 1);
    }
  } else if (e.kind === 'animal') {
    if (!e.swims) shadow();
    wctx.drawImage(spriteCanvas(e.word), px, py - bob(e.y + e.x));
  } else if (e.kind === 'pickup') {
    wctx.drawImage(spriteCanvas(e.item), px + 2, py + 2, 12, 12);
    if (Math.floor(now / 400 + e.x) % 3 === 0) { wctx.fillStyle = '#fff'; wctx.fillRect(px + 12, py + 2, 2, 2); }
  } else if (e.kind === 'tree') {
    shadow();
    if (e.crop) {
      for (const [ox, oy] of [[0, 2], [6, 0], [3, 7]]) wctx.drawImage(spriteCanvas('carrot'), px + ox, py + oy, 9, 9);
    } else if (e.item === 'grapes') {
      wctx.fillStyle = '#8a5a34'; wctx.fillRect(px + 2, py + 3, 2, 13); wctx.fillRect(px + 12, py + 3, 2, 13); wctx.fillRect(px + 1, py + 3, 14, 2);
      wctx.drawImage(spriteCanvas('tree'), px, py - 6, 16, 10);
      wctx.drawImage(spriteCanvas('grapes'), px + 1, py + 4, 8, 8); wctx.drawImage(spriteCanvas('grapes'), px + 7, py + 6, 8, 8);
    } else {
      wctx.drawImage(spriteCanvas('tree'), px, py);
      const f = spriteCanvas(e.item);
      for (const [ox, oy] of [[3, 3], [9, 5], [5, 8]]) wctx.drawImage(f, px + ox, py + oy, 5, 5);
    }
  } else if (e.kind === 'flower') {
    wctx.drawImage(spriteCanvas('flower', RECOLOR.flower(e.color)), px, py - bob(e.x) * 0);
  } else if (e.kind === 'stall') {
    shadow();
    wctx.fillStyle = PAL.k; wctx.fillRect(px + 1, py + 7, 14, 8);
    wctx.fillStyle = '#b07a4a'; wctx.fillRect(px + 2, py + 8, 12, 6);
    wctx.fillStyle = '#e0483f'; wctx.fillRect(px + 1, py + 1, 14, 3);
    wctx.fillStyle = '#fff4e0'; for (let i = 1; i < 15; i += 4) wctx.fillRect(px + i, py + 1, 2, 3);
    wctx.drawImage(spriteCanvas(e.item), px + 2, py + 1, 12, 12);
  }
}
function dueCount() {
  const s = S();
  return Object.values(s.words).filter((r) => r.box > 0 && r.due <= s.day).length + Object.values(s.words).filter((r) => r.box === 0).length;
}
function drawMessy(x, y, now, big) {
  const px = x * TILE, py = y * TILE;
  const b = Math.floor(now / 350 + x) % 2;
  if (big) {
    wctx.fillStyle = 'rgba(30,20,32,.35)'; wctx.fillRect(px - 6, py + 12, 28, 5);
    wctx.drawImage(spriteCanvas('messy', { v: '#7a3f8f', V: '#4a2258' }), px - 8, py - 16 - b, 32, 32);
  } else {
    wctx.fillStyle = 'rgba(30,20,32,.25)'; wctx.fillRect(px + 3, py + 13, 10, 3);
    wctx.drawImage(spriteCanvas('messy'), px, py - b);
    if (dueCount() > 0 && Math.floor(now / 250) % 4 === 0) { wctx.fillStyle = '#f7d046'; wctx.fillRect(px + 13, py, 2, 2); wctx.fillRect(px + 1, py + 3, 1, 1); }
  }
}
function drawHero(x, y, now) {
  const s = S();
  const px = x * TILE, py = y * TILE;
  wctx.fillStyle = 'rgba(30,20,32,.25)'; wctx.fillRect(px + 3, py + 13, 10, 3);
  const walking = pos.moving && Math.floor(now / 90) % 2;
  const frame = s.face === 'n' ? 'heroBack' : s.face === 'e' || s.face === 'w' ? 'heroSide' : walking ? 'heroStep' : 'hero';
  drawPerson(wctx, px, py - 2 - (walking ? 1 : 0), lookSwap(s.look), s.look.hat, frame, s.face === 'w');
}
function interactive(x, y) {
  const s = S();
  if (HX.entityAt(s, x, y)) return true;
  if (HX.building(x, y)) return true;
  return 'T~f'.includes(D.map[y]?.[x] || '.');
}

// ---------------------------------------------------------------- ações
let busy = false; // trava durante animação de feedback no combate
function act(id) {
  const before = S().mode;
  const fx = S().x, fy = S().y;
  if (!G.step(id)) return false;
  const s = S();
  if (s.x !== fx || s.y !== fy) { pos.fx = fx; pos.fy = fy; pos.t = 0; }
  handleEvents(s.events);
  sync(before);
  save();
  return true;
}

// ---------------------------------------------------------------- eventos → avisos, voz e som
const toastsEl = $('#toasts');
function toast(content, { big = false, ms = 2600 } = {}) {
  const t = el('div', { class: 'toast' + (big ? ' big' : '') }, content);
  toastsEl.append(t);
  while (toastsEl.children.length > 3) toastsEl.firstChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, ms);
}
function handleEvents(events) {
  const s = S();
  for (const e of events) {
    switch (e.t) {
      case 'word': {
        if (s.mode === 'battle') break;
        const w = WORD[e.id];
        if (!e.say && !e.first) break;
        toast([picImg(e.id), el('div', {}, e.first ? el('span', { class: 'badge' }, 'NOVA PALAVRA!') : null,
          el('span', { class: 'en' }, w.say), el('span', { class: 'pt' }, w.sayPt)), sayBtn(w.say)], { big: e.first, ms: e.first ? 3600 : 2600 });
        if (e.say) speak(w.say);
        if (e.first) cue('good');
        break;
      }
      case 'item': {
        const w = WORD[itemWord(e.id)];
        toast([itemImg(e.id), el('div', {}, el('span', { class: 'en' }, '+1 ' + (D.phrase[e.id]?.en || w.en).replace(/^(a|an) /, '')), el('span', { class: 'pt' }, 'na mochila'))], { ms: 1800 });
        break;
      }
      case 'full': toast(el('div', {}, el('span', { class: 'en' }, 'Your bag is full!'), el('span', { class: 'pt' }, 'Sua mochila já tem bastante disso.')), { ms: 2000 }); break;
      case 'level':
        cue('won');
        toast(el('div', {}, el('span', { class: 'badge' }, 'LEVEL UP!'), el('span', { class: 'en' }, `Level ${e.level}!`), el('span', { class: 'pt' }, `Você chegou ao nível ${e.level}! Corações cheios.`)), { big: true, ms: 3500 });
        break;
      case 'quest-new': {
        const q = HX.QUEST[e.id];
        if (e.id !== 'q1') toast(el('div', {}, el('span', { class: 'badge' }, 'NOVA MISSÃO'), el('span', { class: 'en' }, q.title.en), el('span', { class: 'pt' }, q.goal.pt)), { big: true, ms: 3500 });
        break;
      }
      case 'quest-done': {
        const q = HX.QUEST[e.id];
        cue('won');
        toast(el('div', {}, el('span', { class: 'badge' }, 'MISSÃO CUMPRIDA!'), el('span', { class: 'en' }, q.title.en), el('span', { class: 'pt' }, `${q.title.pt} · +${q.xp} XP`)), { big: true, ms: 3500 });
        break;
      }
      case 'hat': {
        const h = D.hats.find((x) => x.id === e.id);
        toast([img(spriteCanvas(e.id), ''), el('div', {}, el('span', { class: 'badge' }, 'PRÊMIO'), el('span', { class: 'en' }, h.name.en), el('span', { class: 'pt' }, `${h.name.pt} — troque na sua casa`))], { big: true, ms: 4000 });
        break;
      }
      case 'skill':
        toast(el('div', {}, el('span', { class: 'en' }, e.dir > 0 ? 'Great! The Messies are smarter now.' : "Let's take it easy."),
          el('span', { class: 'pt' }, e.dir > 0 ? 'Muito bem! Agora as Bagunças ficaram mais espertas.' : 'Vamos com calma: menos figuras agora.')), { ms: 3200 });
        break;
      case 'heal': toast(el('div', {}, el('span', { class: 'en' }, 'Your hearts are full!'), el('span', { class: 'pt' }, 'Seus corações estão cheios!')), { ms: 2000 }); break;
      case 'ran': toast(el('div', {}, el('span', { class: 'en' }, 'You ran away.'), el('span', { class: 'pt' }, 'Você fugiu. A Bagunça continua por aí!')), { ms: 2200 }); break;
      case 'bump': break;
    }
  }
}

// ---------------------------------------------------------------- telas por modo
const ui = {
  hud: $('#hud'), tools: $('#tools'), pad: $('#pad'), dialog: $('#dialog'), battle: $('#battle'),
  panel: $('#panel'), creator: $('#creator'), title: $('#title'),
};
let panelOpen = null;
function sync(before) {
  const s = S();
  const playing = !ui.title.hidden ? false : true;
  ui.hud.hidden = !playing || s.mode === 'create';
  ui.tools.hidden = ui.hud.hidden || s.mode === 'battle';
  ui.pad.hidden = !(playing && s.mode === 'explore' && matchMedia('(pointer: coarse)').matches);
  ui.creator.hidden = !(playing && s.mode === 'create');
  ui.dialog.hidden = !(playing && ['dialog', 'choice', 'give'].includes(s.mode));
  if (s.mode !== 'battle' && !ui.battle.hidden && !busy) ui.battle.hidden = true;
  renderHud();
  if (!playing) return;
  if (s.mode === 'create') renderCreator();
  if (s.mode === 'dialog') renderDialog();
  if (s.mode === 'choice') renderChoice();
  if (s.mode === 'give') renderGive();
  if (s.mode === 'battle' && !busy) renderBattle(before !== 'battle');
}
const heartImg = (empty, foe = false) => {
  const i = img(spriteCanvas('heart', foe ? { r: '#9a62b8', R: '#5e3a7a' } : {}), '');
  if (empty) i.classList.add('empty');
  return i;
};
function renderHud() {
  const s = S();
  $('#hero-name').textContent = name;
  $('#lvl').textContent = `Nível ${s.level}`;
  const lo = D.levels[s.level - 1] || 0, hi = D.levels[s.level] || lo + 1;
  $('#xpfill').style.width = Math.min(100, ((s.xp - lo) / (hi - lo)) * 100) + '%';
  const max = HX.maxHp(s);
  $('#hearts').replaceChildren(...Array.from({ length: max }, (_, i) => heartImg(i >= s.hp)));
  $('#hearts').setAttribute('aria-label', `${s.hp} de ${max} corações`);
  const av = $('#avatar'); av.width = av.height = 20;
  const a = av.getContext('2d'); a.clearRect(0, 0, 20, 20); a.imageSmoothingEnabled = false;
  a.save(); a.translate(2, 3); drawPerson(a, 0, 0, lookSwap(s.look), s.look.hat); a.restore();
  const q = D.quests.find((q) => s.quests[q.id] === 'active');
  const goal = $('#goal');
  if (s.chapter) goal.replaceChildren('Chapter 1 complete!', el('small', {}, 'Capítulo 1 completo! Continue revisando com as Bagunças.'));
  else if (q) goal.replaceChildren(q.goal.en, el('small', {}, q.goal.pt + (q.id === 'q1' ? ` (${Math.min(3, Object.keys(s.words).length)}/3)` : q.id === 'q2' ? ` (${Math.min(3, s.inv.egg || 0)}/3)` : '')));
  const due = dueCount();
  const badge = $('#due-badge');
  badge.hidden = due === 0; badge.textContent = due;
}

// diálogo
let lastLineKey = '';
function setPortrait(who) {
  const p = $('#portrait'); const c = p.getContext('2d');
  p.width = p.height = 20; c.clearRect(0, 0, 20, 20); c.imageSmoothingEnabled = false;
  c.save(); c.translate(2, 3);
  if (who === 'messy') c.drawImage(spriteCanvas('messy'), 0, 0);
  else { const look = NPC_LOOK[NPC_ART[who]]; drawPerson(c, 0, 0, look, look.hat); }
  c.restore();
  $('#speaker').textContent = NPC_NAME[who] || '';
}
function showLine(line, key) {
  $('#line-en').textContent = fillName(line.en);
  $('#line-pt').textContent = fillName(line.pt);
  $('#say-en').onclick = () => speak(line.en, 'en');
  $('#say-pt').onclick = () => speak(line.pt, 'pt');
  if (key !== lastLineKey) { lastLineKey = key; speak(line.en, 'en'); }
}
function renderDialog() {
  const d = S().dialog;
  setPortrait(d.who);
  showLine(d.lines[d.i], d.who + d.i + d.lines[d.i].en);
  $('#choices').replaceChildren();
  $('#next').hidden = false;
  $('#next').textContent = d.i < d.lines.length - 1 || (d.then && d.then.mode !== 'explore') ? '▶' : 'OK';
  $('#next').focus({ preventScroll: true });
}
function renderChoice() {
  const c = S().choice;
  setPortrait('ana');
  showLine(D.talk.ana.ask[0], 'choice' + c.options.join());
  $('#next').hidden = true;
  $('#choices').replaceChildren(...c.options.map((o) => el('button', {
    type: 'button', class: 'ga-button pick', 'data-ga-action': 'answer-' + o,
    onclick: () => { speak(WORD[o].en); act('answer-' + o); },
  }, picImg(o), WORD[o].en, el('small', {}, WORD[o].pt))));
}
function renderGive() {
  const g = S().give;
  setPortrait(g.who);
  showLine(L('What will you give?', 'O que você vai entregar?'), 'give' + g.who + Object.keys(S().inv).join());
  $('#next').hidden = true;
  const inv = Object.keys(S().inv);
  $('#choices').replaceChildren(
    ...(inv.length ? [] : [el('p', { class: 'muted' }, 'Sua mochila está vazia. / Your bag is empty.')]),
    ...inv.map((item) => {
      const ph = D.phrase[item] || L(WORD[itemWord(item)].en, WORD[itemWord(item)].pt);
      return el('button', { type: 'button', class: 'ga-button pick', 'data-ga-action': 'give-' + item,
        onclick: () => { speak(ph.en); act('give-' + item); } }, itemImg(item), ph.en.replace(/^(a|an) /, ''), el('small', {}, ph.pt.replace(/^(um|uma) /, '')));
    }),
    el('button', { type: 'button', class: 'ga-button pick cancel', onclick: () => act('cancel') }, '✕', el('small', {}, 'Sair')),
  );
}

// combate
const battle = { shownAsk: null };
function renderBattle(fresh) {
  const s = S(), B = s.battle;
  ui.battle.hidden = false;
  const boss = B.foe === 'boss';
  const fa = $('#foe-art'); const fc = fa.getContext('2d');
  fc.clearRect(0, 0, 16, 16); fc.drawImage(spriteCanvas('messy', boss ? { v: '#7a3f8f', V: '#4a2258' } : {}), 0, 0);
  $('#foe-name').textContent = boss ? 'Big Messy · Bagunçona' : 'Messy · Bagunça';
  $('#foe-hearts').replaceChildren(...Array.from({ length: B.hpMax }, (_, i) => heartImg(i >= B.hp, true)));
  const max = HX.maxHp(s);
  $('#my-hearts').replaceChildren(...Array.from({ length: max }, (_, i) => heartImg(i >= s.hp)));
  const edible = Object.keys(s.inv).filter((i) => D.items[i].heal);
  $('#eat').hidden = !!B.result || !edible.length || s.hp >= max;
  $('#run').hidden = !!B.result || boss;
  $('#leave').hidden = !B.result;
  $('#eat-menu').hidden = true;
  if (B.result) {
    const won = B.result === 'won';
    $('#cards').replaceChildren();
    const fb = $('#feedback');
    fb.className = won ? 'good' : 'bad';
    fb.textContent = won ? (boss ? 'You did it! The village is clean! · Você conseguiu! A vila está limpa!' : 'You win! · Você venceu! +XP') : 'Oh no! · Ah, não! Vamos descansar em casa.';
    $('#listen').hidden = true;
    speak(won ? (boss ? 'You did it! Hooray!' : 'You win!') : 'Oh no!');
    $('#leave').focus({ preventScroll: true });
    return;
  }
  $('#listen').hidden = false;
  if (fresh) { $('#feedback').textContent = boss ? 'The Big Messy! · A Bagunçona!' : 'A Messy! · Uma Bagunça!'; $('#feedback').className = ''; }
  const showLabel = false;
  $('#cards').replaceChildren(...B.options.map((o, i) => el('button', {
    type: 'button', class: 'ga-button card', 'data-word': o, 'data-ga-action': 'pick-' + o, 'aria-label': `Figura ${i + 1}`,
    onclick: () => pick(o),
  }, el('span', { class: 'key' }, String(i + 1)), picImg(o), showLabel ? el('span', { class: 'label' }, WORD[o].en) : null)));
  if (battle.shownAsk !== B.ask + B.n) {
    battle.shownAsk = B.ask + B.n;
    setTimeout(() => speak(WORD[B.ask].en), fresh ? 500 : 150);
  }
}
function pick(o) {
  if (busy) return;
  const B = S().battle;
  if (!B || B.result) return;
  const ask = B.ask;
  const cards = [...document.querySelectorAll('#cards .card')];
  busy = true;
  act('pick-' + o);
  const last = S().battle.last;
  const w = WORD[ask];
  const fb = $('#feedback');
  cards.forEach((c) => { c.disabled = true; c.append(el('span', { class: 'label' }, WORD[c.dataset.word].en)); });
  cards.find((c) => c.dataset.word === ask)?.classList.add('right');
  if (last.ok) {
    fb.className = 'good';
    fb.textContent = `Yes! ${w.en} — ${w.pt}` + (last.dmg > 1 ? ' · Golpe forte! 💥' : '');
    cue('good');
    speak(`Yes! ${w.en}!`);
    $('#foe-art').classList.remove('hit'); void $('#foe-art').offsetWidth; $('#foe-art').classList.add('hit');
    cards.filter((c) => c.dataset.word !== ask).forEach((c) => c.classList.add('dim'));
  } else {
    fb.className = 'bad';
    const pa = article(o), wa = article(ask);
    fb.textContent = `Oops! That's ${pa.en} (${pa.pt}). This is ${wa.en} — ${wa.pt}.`;
    cue('miss');
    speak(`This is ${wa.en}. ${w.en}.`, 'en', { slow: true });
    cards.find((c) => c.dataset.word === o)?.classList.add('wrong');
  }
  const s = S();
  $('#foe-hearts').replaceChildren(...Array.from({ length: s.battle.hpMax }, (_, i) => heartImg(i >= s.battle.hp, true)));
  $('#my-hearts').replaceChildren(...Array.from({ length: HX.maxHp(s) }, (_, i) => heartImg(i >= s.hp)));
  setTimeout(() => { busy = false; sync('battle'); }, last.ok ? 1300 : 2600);
}
$('#listen').onclick = () => { const B = S().battle; if (B && !B.result) speak(WORD[B.ask].en, 'en', { slow: listenSlow = !listenSlow }); };
let listenSlow = true;
$('#leave').onclick = () => act('leave');
$('#run').onclick = () => act('run');
$('#eat').onclick = () => {
  const s = S(); const menu = $('#eat-menu');
  if (!menu.hidden) { menu.hidden = true; return; }
  menu.replaceChildren(...Object.keys(s.inv).filter((i) => D.items[i].heal).map((item) => {
    const w = WORD[itemWord(item)];
    return el('button', { type: 'button', class: 'ga-button pick', onclick: () => { speak(`Yum! ${w.en}!`); act('eat-' + item); } }, itemImg(item), w.en, el('small', {}, `${w.pt} · ×${s.inv[item]}`));
  }));
  menu.hidden = false;
};

// criação / guarda-roupa
function renderCreator() {
  const s = S();
  $('#creator-title').textContent = s.started ? 'Guarda-roupa · Wardrobe' : 'Crie seu personagem';
  $('#begin').textContent = s.started ? 'Pronto! ✔' : 'Começar! ▶';
  const pv = $('#preview'); pv.width = pv.height = 20;
  const c = pv.getContext('2d'); c.clearRect(0, 0, 20, 20); c.imageSmoothingEnabled = false;
  c.save(); c.translate(2, 3); drawPerson(c, 0, 0, lookSwap(s.look), s.look.hat); c.restore();
  const row = (label, part, colors) => el('div', { class: 'crow' }, el('span', {}, label), ...colors.map((col, i) => el('button', {
    type: 'button', class: 'swatch', 'data-ga-action': `look-${part}-${i}`, style: `background:${col[0]}`, 'aria-label': `${label} ${i + 1}`, 'aria-pressed': String(s.look[part] === i),
    onclick: () => act(`look-${part}-${i}`),
  })));
  $('#creator-rows').replaceChildren(
    row('Pele', 'skin', D.looks.skin), row('Cabelo', 'hair', D.looks.hair), row('Camisa', 'shirt', D.looks.shirt),
    el('div', { class: 'crow' }, el('span', {}, 'Chapéu'), ...s.hats.map((h) => {
      const hat = D.hats.find((x) => x.id === h);
      return el('button', { type: 'button', class: 'ga-button hatbtn', 'data-ga-action': 'look-hat-' + h, 'aria-pressed': String(s.look.hat === h), onclick: () => act('look-hat-' + h) }, hat.name.pt);
    })),
  );
  const nick = $('#nick');
  if (document.activeElement !== nick) nick.value = name === 'Hero' ? '' : name;
}
$('#nick').addEventListener('input', (e) => { name = e.target.value.trim().slice(0, 12) || 'Hero'; renderHud(); save(); });
$('#nick').addEventListener('keydown', (e) => e.stopPropagation());
$('#begin').onclick = () => act('begin');
$('#next').onclick = () => act('next');

// painéis
const TITLES = { quests: 'Missões · Quests', bag: 'Mochila · Bag', words: 'Palavras · Words', menu: 'Menu' };
function openPanel(kind) {
  panelOpen = kind;
  ui.panel.hidden = false;
  $('#panel-title').textContent = TITLES[kind];
  const s = S();
  const body = $('#panel-body');
  if (kind === 'quests') {
    body.replaceChildren(el('ul', { class: 'list' }, ...D.quests.map((q) => {
      const st = s.quests[q.id];
      return el('li', { class: 'row ' + (st === 'done' ? 'done' : st ? '' : 'locked') },
        el('div', { class: 'txt' }, el('b', {}, q.title.en), el('small', {}, q.title.pt + ' — ' + (st ? q.goal.pt : 'bloqueada'))),
        st === 'active' ? sayBtn(q.goal.en) : null);
    })));
  } else if (kind === 'bag') {
    const inv = Object.entries(s.inv);
    body.replaceChildren(inv.length ? el('ul', { class: 'list' }, ...inv.map(([item, n]) => {
      const ph = D.phrase[item] || L(WORD[itemWord(item)].en, WORD[itemWord(item)].pt);
      return el('li', { class: 'row' }, itemImg(item), el('div', { class: 'txt' }, el('b', {}, `${ph.en.replace(/^(a|an) /, '')} ×${n}`), el('small', {}, ph.pt.replace(/^(um|uma) /, '') + (D.items[item].heal ? ' · cura no combate' : ''))), sayBtn(ph.en));
    })) : el('p', { class: 'muted' }, 'Mochila vazia. Toque em árvores, animais e flores. · Your bag is empty.'));
  } else if (kind === 'words') {
    const list = Object.entries(s.words);
    const mastered = list.filter(([, r]) => r.box >= 4).length;
    const right = s.stats.right, total = s.stats.answers;
    const lvl = ['Fácil', 'Médio', 'Difícil', 'Desafio'][s.skill];
    body.replaceChildren(
      el('div', { class: 'summary' },
        el('div', {}, el('b', {}, `${list.length}/${D.words.length}`), el('small', {}, 'palavras descobertas')),
        el('div', {}, el('b', {}, String(mastered)), el('small', {}, 'dominadas (★4+)')),
        el('div', {}, el('b', {}, String(dueCount())), el('small', {}, 'para revisar hoje')),
        el('div', {}, el('b', {}, total ? Math.round((right / total) * 100) + '%' : '—'), el('small', {}, `acertos · nível ${lvl}`)),
      ),
      el('p', { class: 'muted' }, 'As estrelas sobem quando você acerta a palavra em dias diferentes. Palavras para revisar aparecem mais nas Bagunças.'),
      el('div', { class: 'grid-words' }, ...D.words.filter((w) => s.words[w.id]).map((w) => {
        const r = s.words[w.id];
        return el('div', { class: 'row' }, picImg(w.id), el('div', { class: 'txt' }, el('b', {}, w.en), el('small', {}, w.pt), el('span', { class: 'stars', 'aria-label': `${r.box} de 5 estrelas` }, '★'.repeat(r.box) + '☆'.repeat(5 - r.box))), sayBtn(w.en));
      })),
      list.length < D.words.length ? el('p', { class: 'muted' }, `Ainda faltam ${D.words.length - list.length} palavras escondidas pela vila.`) : null,
    );
  } else if (kind === 'menu') {
    const sound = el('button', { type: 'button', class: 'ga-button', onclick: () => { prefs.sound = !prefs.sound; savePrefs(); openPanel('menu'); } }, prefs.sound ? '🔊 Som e voz: ligados' : '🔇 Som e voz: desligados');
    const slow = el('button', { type: 'button', class: 'ga-button', onclick: () => { prefs.slow = !prefs.slow; savePrefs(); openPanel('menu'); speak('Hello! I am slow now.'); } }, prefs.slow ? '🐢 Voz lenta: ligada' : '🐇 Voz lenta: desligada');
    const test = el('button', { type: 'button', class: 'ga-button', onclick: () => speak('Hello! Welcome to Word Village.') }, '🗣️ Testar a voz em inglês');
    const reset = el('button', { type: 'button', class: 'ga-button', onclick: () => { if (confirm('Apagar o progresso e começar de novo?')) newGame(); } }, '🗑️ Começar de novo');
    const voiceInfo = pickVoice('en') ? `Voz em inglês: ${pickVoice('en').name}` : 'Nenhuma voz em inglês encontrada neste navegador. O texto continua aparecendo.';
    const back = location.pathname.startsWith('/jogos/') ? el('a', { class: 'ga-button', href: '/#jogos' }, '⬅️ Voltar ao curso') : null;
    body.replaceChildren(el('div', { class: 'menu-actions' }, sound, slow, test, reset, back),
      el('p', { class: 'muted' }, voiceInfo),
      el('p', { class: 'muted' }, 'O progresso fica salvo só neste aparelho (nada é enviado pela internet).'),
      el('p', { class: 'muted' }, 'Vocabulário de nível Pre A1 (Cambridge Young Learners). Feito com Game-Anything (HKUDS, MIT) e estilo Cozy Pixel; fonte Silkscreen (OFL).'));
  }
  $('#panel-close').focus({ preventScroll: true });
}
function closePanel() { panelOpen = null; ui.panel.hidden = true; }
$('#panel-close').onclick = closePanel;
document.querySelectorAll('#tools .tool').forEach((b) => { b.onclick = () => (panelOpen === b.dataset.panel ? closePanel() : openPanel(b.dataset.panel)); });

// ---------------------------------------------------------------- entrada: teclado
const held = new Set();
let buffered = null; // tecla apertada durante a animação do passo
const KEYMAP = { ArrowUp: 'n', KeyW: 'n', ArrowDown: 's', KeyS: 's', ArrowLeft: 'w', KeyA: 'w', ArrowRight: 'e', KeyD: 'e' };
addEventListener('keydown', (e) => {
  if (!ui.title.hidden) return;
  if (e.target.matches?.('input')) return;
  const s = S();
  if (e.key === 'Escape') { if (panelOpen) closePanel(); else if (s.mode === 'give') act('cancel'); return; }
  if (panelOpen) return;
  if (s.mode === 'explore' && KEYMAP[e.code]) {
    e.preventDefault(); held.add(KEYMAP[e.code]); path = [];
    if (!e.repeat) { if (pos.t >= 1) act('move-' + KEYMAP[e.code]); else buffered = 'move-' + KEYMAP[e.code]; } // toque rápido também anda
    return;
  }
  if (e.code === 'Space' || e.code === 'Enter') {
    if (s.mode === 'explore') { e.preventDefault(); path = []; if (pos.t >= 1) act('interact'); else buffered = 'interact'; }
    else if (s.mode === 'dialog' && document.activeElement?.id !== 'next') { e.preventDefault(); act('next'); }
    else if (s.mode === 'battle' && s.battle && !s.battle.result && e.code === 'Space') { e.preventDefault(); $('#listen').click(); }
    return;
  }
  if (s.mode === 'battle' && /^Digit[1-4]$/.test(e.code)) {
    const o = s.battle?.options?.[Number(e.code.slice(5)) - 1];
    if (o) pick(o);
  }
});
addEventListener('keyup', (e) => { if (KEYMAP[e.code]) held.delete(KEYMAP[e.code]); });
addEventListener('blur', () => held.clear());

// ---------------------------------------------------------------- entrada: toque no mapa
let path = [];
let pendingInteract = null;
let tapMark = null;
function bfs(tx, ty, adjacent) {
  const s = S();
  const key = (x, y) => x + ',' + y;
  const prev = new Map([[key(s.x, s.y), null]]);
  const q = [[s.x, s.y]];
  let end = null;
  while (q.length) {
    const [x, y] = q.shift();
    if (adjacent ? Math.abs(x - tx) + Math.abs(y - ty) === 1 : x === tx && y === ty) { end = [x, y]; break; }
    for (const [d, [dx, dy]] of Object.entries(HX.DIRS)) {
      const nx = x + dx, ny = y + dy;
      if (prev.has(key(nx, ny)) || HX.blocked(s, nx, ny)) continue;
      prev.set(key(nx, ny), [x, y, d]); q.push([nx, ny]);
      if (q.length > 2000) return null;
    }
  }
  if (!end) return null;
  const out = []; let k = key(...end);
  while (prev.get(k)) { const [px, py, d] = prev.get(k); out.unshift(d); k = key(px, py); }
  return out;
}
canvas.addEventListener('pointerdown', (e) => {
  const s = S();
  if (s.mode !== 'explore' || panelOpen) return;
  const r = canvas.getBoundingClientRect();
  const dpr = canvas.width / r.width;
  const wx = ((e.clientX - r.left) * dpr) / view.z + view.camX;
  const wy = ((e.clientY - r.top) * dpr) / view.z + view.camY;
  const tx = Math.floor(wx / TILE), ty = Math.floor(wy / TILE);
  tapMark = { x: tx, y: ty, t: performance.now() };
  if (tx === s.x && ty === s.y) return;
  if (interactive(tx, ty) && HX.blocked(s, tx, ty)) {
    const near = Math.abs(tx - s.x) + Math.abs(ty - s.y) === 1;
    path = near ? [] : bfs(tx, ty, true) || [];
    const ent = HX.entityAt(s, tx, ty);
    pendingInteract = { x: tx, y: ty, mid: ent && ent.kind === 'messy' ? ent.id : null };
    if (near) faceAndInteract();
  } else {
    path = bfs(tx, ty, false) || [];
    pendingInteract = null;
  }
});
function faceAndInteract() {
  const s = S(); const t = pendingInteract; pendingInteract = null;
  if (t?.mid) { const m = s.messies.find((mm) => mm.id === t.mid && !mm.away); if (m) { t.x = m.x; t.y = m.y; } }
  if (!t || Math.abs(t.x - s.x) + Math.abs(t.y - s.y) !== 1) return;
  const dir = Object.entries(HX.DIRS).find(([, [dx, dy]]) => s.x + dx === t.x && s.y + dy === t.y)[0];
  if (s.face !== dir) act('move-' + dir); // vira sem andar (a casa está ocupada)
  if (S().mode === 'explore') act('interact');
}
// controle de toque (d-pad)
document.querySelectorAll('.dpad button').forEach((b) => {
  const d = b.dataset.dir;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); held.add(d); path = []; if (pos.t >= 1 && S().mode === 'explore') act('move-' + d); });
  for (const t of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(t, () => held.delete(d));
});
$('#pad-act').addEventListener('click', () => { if (S().mode !== 'explore') return; if (pos.t >= 1) act('interact'); else buffered = 'interact'; });

// ---------------------------------------------------------------- laço principal
function tick(now) {
  const s = S();
  if (ui.title.hidden && s.mode === 'explore' && !panelOpen && pos.t >= 1) {
    const dir = [...held].pop();
    if (buffered) { const b = buffered; buffered = null; act(b); }
    else if (dir) { path = []; act('move-' + dir); }
    else if (path.length) {
      // Bagunças andam: o alvo do toque acompanha a Bagunça.
      if (pendingInteract?.mid) {
        const m = s.messies.find((mm) => mm.id === pendingInteract.mid && !mm.away);
        if (m && (m.x !== pendingInteract.x || m.y !== pendingInteract.y)) {
          pendingInteract.x = m.x; pendingInteract.y = m.y;
          path = Math.abs(m.x - s.x) + Math.abs(m.y - s.y) === 1 ? [] : bfs(m.x, m.y, true) || [];
          if (!path.length) { faceAndInteract(); draw(now); requestAnimationFrame(tick); return; }
        }
      }
      const d = path.shift();
      const before = { x: s.x, y: s.y };
      act('move-' + d);
      const s2 = S();
      if (s2.x === before.x && s2.y === before.y && s2.mode === 'explore') path = bfs(...(pendingInteract ? [pendingInteract.x, pendingInteract.y, true] : [before.x, before.y, false])) || [];
      if (!path.length && pendingInteract && S().mode === 'explore') faceAndInteract();
    }
  }
  draw(now);
  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------- título, novo jogo e continuar
function drawTitleArt() {
  const c = $('#title-art'); c.width = c.height = 20;
  const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.save(); x.translate(2, 3); drawPerson(x, 0, 0, lookSwap({ skin: 1, hair: 3, shirt: 1 }), 'hat-straw'); x.restore();
}
function startPlaying() {
  ui.title.hidden = true;
  const s = S();
  pos.fx = s.x; pos.fy = s.y; pos.t = 1;
  sync(null);
  speak(s.started ? `Welcome back, ${name}!` : 'Hello! Welcome to Word Village.');
}
function newGame() {
  try { localStorage.removeItem(SAVE_KEY); } catch {}
  name = 'Hero';
  G.reset(Math.floor(Math.random() * 1e9) + 1);
  const snap = G.snapshot(); snap.day = today(); G.restore(snap);
  closePanel();
  ui.battle.hidden = true;
  startPlaying();
  save();
}
function init() {
  drawTerrain();
  resize();
  drawTitleArt();
  const saved = readSave();
  G.reset(1);
  if (saved) {
    name = saved.name || 'Hero';
    const snap = saved.snap;
    snap.day = Math.max(snap.day || 0, today());
    G.restore(snap);
    $('#continue').hidden = false;
    $('#continue').textContent = `Continuar como ${name} ▶`;
  }
  const s = S();
  pos.fx = s.x; pos.fy = s.y;
  $('#continue').onclick = startPlaying;
  $('#new-game').onclick = () => { if (!saved || confirm('Começar um jogo novo? O progresso salvo será apagado.')) newGame(); };
  addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  // Para testes automáticos (ga shots / validate): ?autostart pula o título.
  if (new URLSearchParams(location.search).has('autostart')) (saved ? startPlaying : newGame)();
  window.__GA_READY__ = true;
  requestAnimationFrame(tick);
}
init();

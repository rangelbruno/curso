// Joga o capítulo 1 inteiro só com as regras (sem navegador) e confere o resultado.
// Uso: node jogos/vila-das-palavras/test/playthrough.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const dir = new URL('../game/', import.meta.url);
const ctx = { console };
ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ['ga-kernel.js', 'data.js', 'rules.js']) vm.runInContext(readFileSync(new URL(f, dir), 'utf8'), ctx, { filename: f });
const R = ctx.GAME_RULES, D = ctx.GAME_DATA, Hh = R.helpers;
const K = ctx.GAKernel(R); const G = K.api;
G.reset(7);
const S = () => K.S;
let steps = 0;
const step = (id) => { steps++; if (!G.step(id)) throw new Error(`ilegal: ${id} em modo ${S().mode} legal=${G.legalActions().map(a=>a.id).join(',')}`); };
const flush = () => { let n = 0; while (S().mode === 'dialog') { step('next'); if (++n > 50) throw new Error('dialog loop'); } };
// BFS até uma casa vizinha do alvo e vira para ele.
function goTo(tx, ty) {
  const s = S(); const key = (x, y) => x + ',' + y;
  const prev = new Map([[key(s.x, s.y), null]]); const q = [[s.x, s.y]]; let end = null;
  while (q.length) { const [x, y] = q.shift();
    if (Math.abs(x - tx) + Math.abs(y - ty) === 1) { end = [x, y]; break; }
    for (const [d, [dx, dy]] of Object.entries(Hh.DIRS)) { const nx = x + dx, ny = y + dy;
      if (prev.has(key(nx, ny)) || Hh.blocked(s, nx, ny)) continue; prev.set(key(nx, ny), [x, y, d]); q.push([nx, ny]); } }
  if (!end) throw new Error(`sem caminho até ${tx},${ty}`);
  const path = []; let k = key(...end);
  while (prev.get(k)) { const [px, py, d] = prev.get(k); path.unshift(d); k = key(px, py); }
  for (const d of path) { step('move-' + d); if (S().mode === 'battle') fight(); if (S().mode === 'dialog') flush(); }
  const s2 = S(); if (Math.abs(s2.x - tx) + Math.abs(s2.y - ty) !== 1) return goTo(tx, ty);
  const dir = Object.entries(Hh.DIRS).find(([, [dx, dy]]) => s2.x + dx === tx && s2.y + dy === ty)[0];
  if (s2.face !== dir) { step('move-' + dir); if (S().mode === 'battle') fight(); }
}
function interact(tx, ty) { goTo(tx, ty); step('interact'); flush(); if (S().mode === 'create') step('begin'); }
let answers = 0, wrongOnPurpose = 0;
function fight() { // erra de vez em quando para exercitar revisão e adaptação
  while (S().mode === 'battle') {
    const b = S().battle;
    if (b.result) { step('leave'); flush(); return; }
    answers++;
    const wrong = answers % 7 === 0;
    if (wrong) wrongOnPurpose++;
    step('pick-' + (wrong ? b.options.find((o) => o !== b.ask) : b.ask));
  }
}
const E = (id) => D.entities.find((e) => e.id === id);
// Criar personagem
step('look-skin-2'); step('look-hair-3'); step('look-shirt-1'); step('begin'); flush();
console.log('q1', S().quests.q1, 'modo', S().mode);
// Q1: aprender 3 palavras
interact(E('dog').x, E('dog').y); interact(E('grandma').x - 1, E('grandma').y - 1 + 0); // casa? (6,4)
interact(E('cat').x, E('cat').y);
interact(E('grandma').x, E('grandma').y);
console.log('palavras', Object.keys(S().words), 'q1', S().quests.q1, 'q2', S().quests.q2);
// Q2: ovos
for (const id of ['egg1', 'egg2', 'egg3']) { const e = E(id); goTo(e.x, e.y); if (S().taken[id]) continue; const s = S(); const d = Object.entries(Hh.DIRS).find(([, [dx, dy]]) => s.x + dx === e.x && s.y + dy === e.y)[0]; step('move-' + d); if (S().mode === 'battle') fight(); }
console.log('ovos', S().inv.egg, 'números', ['one','two','three'].filter(n=>S().words[n]));
interact(E('ana').x, E('ana').y);
console.log('modo após Ana', S().mode, S().choice?.options);
step('answer-two'); flush(); console.log('errou → modo', S().mode);
step('answer-three'); flush();
console.log('q2', S().quests.q2, 'chapéus', S().hats, 'q3', S().quests.q3, 'q4', S().quests.q4);
// Q3: leite e maçã
interact(E('cow').x, E('cow').y); interact(E('cow').x, E('cow').y);
interact(E('tree-apple').x, E('tree-apple').y); interact(E('tree-orange').x, E('tree-orange').y);
interact(E('ben').x, E('ben').y);
console.log('modo Ben', S().mode, Object.keys(S().inv));
step('give-orange'); flush(); console.log('laranja recusada? modo', S().mode, 'tem laranja', S().inv.orange);
step('give-milk'); flush(); step('give-apple'); flush();
console.log('q3', S().quests.q3, 'bolo', S().inv.cake);
// Q4: flores
interact(E('flower-red').x, E('flower-red').y); interact(E('flower-yellow').x, E('flower-yellow').y); interact(E('flower-blue').x, E('flower-blue').y);
interact(E('lia').x, E('lia').y); step('give-flower-blue'); flush(); step('give-flower-red'); flush(); step('give-flower-yellow'); flush();
console.log('q4', S().quests.q4, 'q5', S().quests.q5, 'boss', S().bossOn);
// Bagunças comuns para treinar
for (const m of ['m1', 'm2', 'm3']) { const mm = S().messies.find((x) => x.id === m); if (!mm.away) interact(mm.x, mm.y); fight(); }
interact(E('grandma').x, E('grandma').y);
interact(D.boss.x, D.boss.y); fight();
const s = S();
console.log('capítulo', s.chapter, 'q5', s.quests.q5, 'nível', s.level, 'xp', s.xp, 'skill', s.skill, 'chapéus', s.hats.join(','));
console.log('palavras', Object.keys(s.words).length, 'caixas', JSON.stringify(Object.fromEntries(Object.entries(s.words).map(([k, v]) => [k, v.box]))));
console.log('stats', JSON.stringify(s.stats), 'passos', steps, 'erros de propósito', wrongOnPurpose);
// Revisão espaçada: no dia seguinte, palavras da caixa 2 voltam.
const snap = G.snapshot(); snap.day += 1; G.restore(snap);
const due = Object.entries(S().words).filter(([, r]) => r.box > 0 && r.due <= S().day).length;
console.log('vencidas no dia seguinte', due);
if (!s.chapter) process.exit(1);

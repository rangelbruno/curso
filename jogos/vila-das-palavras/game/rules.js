// Vila das Palavras — regras puras (sem DOM). O kernel do Game-Anything transforma esta
// definição em window.__GA__ (reset/step/snapshot/restore), o que permite testes automáticos.
(function (root) {
  const D = root.GAME_DATA;
  const W = D.map[0].length;
  const H = D.map.length;
  const WORD = Object.fromEntries(D.words.map((w) => [w.id, w]));
  const QUEST = Object.fromEntries(D.quests.map((q) => [q.id, q]));
  const DIRS = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };
  const L = (en, pt) => ({ en, pt });
  const fill = (line, vars) => ({
    en: line.en.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k].en ?? vars[k] : m)),
    pt: line.pt.replace(/\{(\w+)\}/g, (m, k) => (k + 'Pt' in vars ? vars[k + 'Pt'] : k in vars ? vars[k].pt ?? vars[k] : m)),
  });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const join = (list, and) => list.length < 2 ? (list[0] || '') : list.slice(0, -1).join(', ') + ' ' + and + ' ' + list[list.length - 1];

  // ---------- consultas ----------
  const maxHp = (S) => Math.min(6, 3 + Math.floor((S.level - 1) / 2));
  const known = (S) => Object.keys(S.words);
  const count = (S, item) => S.inv[item] || 0;
  function building(x, y) {
    return D.buildings.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
  }
  function entityAt(S, x, y) {
    if (S.bossOn && x === D.boss.x && y === D.boss.y) return { id: 'boss', kind: 'boss' };
    const m = S.messies.find((m) => !m.away && m.x === x && m.y === y);
    if (m) return { id: m.id, kind: 'messy' };
    return D.entities.find((e) => e.x === x && e.y === y && !(e.kind === 'pickup' && S.taken[e.id]));
  }
  function blocked(S, x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return true;
    if ('T#~f'.includes(D.map[y][x])) return true;
    if (building(x, y)) return true;
    const e = entityAt(S, x, y);
    return Boolean(e && e.kind !== 'pickup');
  }

  // ---------- eventos para a interface ----------
  const ev = (S, e) => S.events.push(e);

  function discover(S, id, say = true) {
    const first = !S.words[id];
    if (first) S.words[id] = { box: 0, due: S.day, right: 0, wrong: 0 };
    ev(S, { t: 'word', id, first, say });
    return first;
  }
  function addXp(S, n) {
    S.xp += n;
    ev(S, { t: 'xp', n });
    while (S.level < D.levels.length && S.xp >= D.levels[S.level]) {
      S.level += 1;
      S.hp = maxHp(S);
      ev(S, { t: 'level', level: S.level });
    }
  }
  function give(S, item, n = 1) {
    S.inv[item] = count(S, item) + n;
    ev(S, { t: 'item', id: item, n });
  }
  function take(S, item, n = 1) {
    S.inv[item] = count(S, item) - n;
    if (S.inv[item] <= 0) delete S.inv[item];
  }

  // ---------- missões ----------
  function activateReady(S) {
    for (const q of D.quests) {
      if (S.quests[q.id] || !q.after) continue;
      if (q.after.every((id) => S.quests[id] === 'done')) {
        S.quests[q.id] = 'active';
        if (q.id === 'q5') S.bossOn = true;
        ev(S, { t: 'quest-new', id: q.id });
      }
    }
  }
  function complete(S, id) {
    if (S.quests[id] === 'done') return;
    S.quests[id] = 'done';
    const q = QUEST[id];
    ev(S, { t: 'quest-done', id });
    if (q.reward && !S.hats.includes(q.reward)) {
      S.hats.push(q.reward);
      ev(S, { t: 'hat', id: q.reward });
    }
    addXp(S, q.xp);
    activateReady(S);
  }

  // ---------- diálogo ----------
  function say(S, who, lines, then = { mode: 'explore' }) {
    S.mode = 'dialog';
    S.dialog = { who, lines, i: 0, then };
  }
  function needList(S, qid) {
    const left = QUEST[qid].needs.filter((n) => !(S.delivered[qid] || []).includes(n));
    return {
      list: join(left.map((n) => D.phrase[n].en), 'and'),
      listPt: join(left.map((n) => D.phrase[n].pt), 'e'),
      left,
    };
  }
  function openGive(S, who, qid) {
    S.mode = 'give';
    S.give = { who, qid };
  }
  function talk(S, who) {
    const T = D.talk[who];
    const rest = () => {
      if (S.hp < maxHp(S)) { S.hp = maxHp(S); ev(S, { t: 'heal' }); return T.rest || []; }
      return [];
    };
    if (who === 'grandma') {
      const q = S.quests;
      if (q.q1 === 'active') {
        if (known(S).length >= 3) {
          say(S, who, T.q1done);
          complete(S, 'q1');
        } else say(S, who, [...T.q1wait, ...rest()]);
      } else if (q.q2 === 'active') say(S, who, [...T.q2wait, ...rest()]);
      else if (q.q5 === 'active') {
        if (!S.met.q5) { S.met.q5 = true; say(S, who, [...T.q5start, ...rest()]); }
        else say(S, who, [...T.q5wait, ...rest()]);
      } else if (q.q5 === 'done') say(S, who, [...T.done, ...rest()]);
      else say(S, who, [...T.q34wait, ...rest()]);
      return;
    }
    if (who === 'ana') {
      const st = S.quests.q2;
      if (!st) return say(S, who, T.locked);
      if (st === 'done') return say(S, who, T.done);
      if (!S.met.ana) { S.met.ana = true; return say(S, who, count(S, 'egg') >= 3 ? [...T.start, ...T.ask] : T.start, count(S, 'egg') >= 3 ? { mode: 'choice' } : undefined); }
      if (count(S, 'egg') >= 3) return say(S, who, T.ask, { mode: 'choice' });
      return say(S, who, T.wait);
    }
    // Ben e Lia: entrega de itens.
    const qid = who === 'ben' ? 'q3' : 'q4';
    const st = S.quests[qid];
    if (!st) return say(S, who, T.locked);
    if (st === 'done') return say(S, who, T.done);
    const { list, listPt } = needList(S, qid);
    if (!S.met[who]) { S.met[who] = true; return say(S, who, T.start, { mode: 'give', who, qid }); }
    return say(S, who, [...T.ask, fill(T.need, { list, listPt })], { mode: 'give', who, qid });
  }
  function eggChoice(S) {
    S.mode = 'choice';
    S.choice = { who: 'ana', answer: 'three', options: shuffle(S, ['one', 'two', 'three']) };
  }
  function shuffle(S, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(S.__rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- exploração ----------
  function examine(S, tx, ty) {
    const e = entityAt(S, tx, ty);
    if (e) {
      if (e.kind === 'npc') return talk(S, e.id);
      if (e.kind === 'messy' || e.kind === 'boss') return startBattle(S, e.kind, e.id);
      if (e.kind === 'animal') {
        const first = discover(S, e.word);
        if (e.gives && !first) {
          if (count(S, e.gives) < 2) { give(S, e.gives); discover(S, e.gives, false); }
          else ev(S, { t: 'full', id: e.gives });
        }
        return;
      }
      if (e.kind === 'tree' || e.kind === 'stall') {
        discover(S, e.word);
        if (count(S, e.item) < 3) give(S, e.item); else ev(S, { t: 'full', id: e.item });
        return;
      }
      if (e.kind === 'flower') {
        discover(S, e.word);
        if (count(S, e.item) < 1) give(S, e.item); else ev(S, { t: 'full', id: e.item });
        return;
      }
    }
    const b = building(tx, ty);
    if (b) {
      discover(S, b.word);
      if (b.id === 'home') { S.mode = 'create'; S.wardrobe = true; }
      return;
    }
    const c = D.map[ty]?.[tx];
    if (c === '~') return discover(S, 'water');
    if (c === 'T') return discover(S, 'tree');
    if (c === 'f') return discover(S, 'flower');
    ev(S, { t: 'nothing' });
  }
  function collect(S) {
    const e = D.entities.find((p) => p.kind === 'pickup' && !S.taken[p.id] && p.x === S.x && p.y === S.y);
    if (!e) return;
    S.taken[e.id] = true;
    give(S, e.item);
    discover(S, e.item, !S.words[e.item]);
    if (e.item === 'egg') {
      S.eggsFound += 1;
      const n = ['one', 'two', 'three'][S.eggsFound - 1];
      if (n) discover(S, n);
    }
  }
  function moveMessies(S) {
    for (const m of S.messies) {
      if (m.away > 0) {
        m.away -= 1;
        if (m.away === 0) {
          const spawn = D.messies.find((s) => s.id === m.id);
          if ((S.x !== spawn.x || S.y !== spawn.y) && !blocked(S, spawn.x, spawn.y)) { m.x = spawn.x; m.y = spawn.y; }
          else m.away = 1;
        }
        continue;
      }
      if (S.__rand() > 0.35) continue;
      const spawn = D.messies.find((s) => s.id === m.id);
      const [dx, dy] = Object.values(DIRS)[Math.floor(S.__rand() * 4)];
      const nx = m.x + dx, ny = m.y + dy;
      if (Math.abs(nx - spawn.x) > 2 || Math.abs(ny - spawn.y) > 2) continue;
      if (nx === S.x && ny === S.y) continue;
      if (blocked(S, nx, ny)) continue;
      if (D.entities.some((p) => p.kind === 'pickup' && !S.taken[p.id] && p.x === nx && p.y === ny)) continue;
      m.x = nx; m.y = ny;
    }
  }

  // ---------- combate (feitiço por áudio) ----------
  function startBattle(S, kind, id) {
    if (known(S).length === 0) {
      return say(S, 'messy', [L('The Messy laughs! Learn some words first.', 'A Bagunça dá risada! Aprenda algumas palavras primeiro.')]);
    }
    const boss = kind === 'boss';
    const hpMax = boss ? 6 + S.skill : [3, 3, 4, 4][S.skill];
    S.mode = 'battle';
    S.battle = { foe: kind, id, hp: hpMax, hpMax, ask: null, options: [], retry: null, retryIn: 0, prev: null, last: null, result: null, n: 0 };
    S.stats.battles += 1;
    ev(S, { t: 'battle', foe: kind });
    nextQuestion(S);
  }
  // Escolhe a próxima palavra: primeiro a que errou há pouco, depois palavras novas e vencidas
  // na revisão espaçada; evita repetir a mesma palavra duas vezes seguidas.
  function nextQuestion(S) {
    const B = S.battle;
    const pool = known(S);
    let target = null;
    if (B.retry && (B.retryIn <= 0 || pool.length < 2)) { target = B.retry; B.retry = null; }
    else if (B.retry) B.retryIn -= 1;
    if (!target) {
      const weighted = pool.filter((id) => pool.length < 2 || id !== B.prev).map((id) => {
        const r = S.words[id];
        const w = r.box === 0 ? 5 : r.due <= S.day ? 4 : r.box === 1 ? 3 : r.box === 2 ? 2 : 1;
        return [id, w];
      });
      let total = weighted.reduce((a, [, w]) => a + w, 0);
      let roll = S.__rand() * total;
      for (const [id, w] of weighted) { roll -= w; if (roll <= 0) { target = id; break; } }
      target ??= weighted[weighted.length - 1][0];
    }
    const n = B.foe === 'boss' ? Math.max(3, [2, 3, 3, 4][S.skill]) : [2, 3, 3, 4][S.skill];
    const cat = WORD[target].cat;
    const others = shuffle(S, D.words.map((w) => w.id).filter((id) => id !== target));
    // Fácil: distratores de outra categoria (vaca × maçã). Difícil: mesma categoria (vaca × porco).
    const sameCat = S.skill >= 2;
    others.sort((a, b) => Number((WORD[b].cat === cat) === sameCat) - Number((WORD[a].cat === cat) === sameCat));
    B.ask = target;
    B.prev = target;
    B.options = shuffle(S, [target, ...others.slice(0, n - 1)]);
    B.n += 1;
  }
  function adapt(S, ok) {
    S.recent.push(ok);
    if (S.recent.length > 8) S.recent.shift();
    const acc = S.recent.filter(Boolean).length / S.recent.length;
    if (S.recent.length >= 6 && acc >= 0.85 && S.skill < 3) { S.skill += 1; S.recent = []; ev(S, { t: 'skill', dir: 1 }); }
    else if (S.recent.length >= 4 && acc <= 0.5 && S.skill > 0) { S.skill -= 1; S.recent = []; ev(S, { t: 'skill', dir: -1 }); }
  }
  function answer(S, picked) {
    const B = S.battle;
    const r = S.words[B.ask];
    const ok = picked === B.ask;
    S.stats.answers += 1;
    if (ok) {
      S.stats.right += 1;
      r.right += 1;
      // Leitner: só sobe de caixa quando a palavra estava "vencida" (evita dominar tudo num dia).
      if (r.due <= S.day) { r.box = Math.min(5, r.box + 1); r.due = S.day + D.leitnerDays[r.box]; }
      const dmg = WORD[B.ask].tier;
      B.hp = Math.max(0, B.hp - dmg);
      B.last = { ok, word: B.ask, picked, dmg };
      addXp(S, 5);
    } else {
      r.wrong += 1;
      r.box = 1;
      r.due = S.day;
      S.hp = Math.max(0, S.hp - 1);
      B.last = { ok, word: B.ask, picked };
      B.retry = B.ask;
      B.retryIn = 1;
    }
    ev(S, { t: 'answer', ok, word: B.ask, picked });
    adapt(S, ok);
    if (B.hp <= 0) {
      B.result = 'won';
      S.stats.wins += 1;
      if (B.foe === 'boss') {
        S.bossOn = false;
        S.chapter = true;
        complete(S, 'q5');
        ev(S, { t: 'chapter' });
      } else {
        const m = S.messies.find((m) => m.id === B.id);
        if (m) m.away = 25;
        addXp(S, 15);
      }
      S.hp = Math.min(maxHp(S), S.hp + 1);
      ev(S, { t: 'win' });
    } else if (S.hp <= 0) {
      B.result = 'lost';
      ev(S, { t: 'lose' });
    } else nextQuestion(S);
  }
  function leaveBattle(S) {
    const lost = S.battle.result === 'lost';
    S.mode = 'explore';
    S.battle = null;
    if (lost) {
      S.x = D.home.x; S.y = D.home.y; S.face = 's';
      S.hp = maxHp(S);
      say(S, 'grandma', [L('You are home. Rest and try again!', 'Você está em casa. Descanse e tente de novo!')]);
    }
  }

  // ---------- estado inicial ----------
  function init() {
    return {
      mode: 'create', wardrobe: false, started: false, chapter: false,
      x: D.home.x, y: D.home.y, face: 's',
      look: { skin: 0, hair: 0, shirt: 0, hat: 'none' }, hats: ['none'],
      level: 1, xp: 0, hp: 3,
      inv: {}, words: {}, taken: {}, eggsFound: 0,
      quests: {}, delivered: {}, met: {},
      messies: D.messies.map((m) => ({ id: m.id, x: m.x, y: m.y, away: 0 })), bossOn: false,
      dialog: null, choice: null, give: null, battle: null,
      skill: 0, recent: [], day: 0, steps: 0,
      stats: { battles: 0, wins: 0, answers: 0, right: 0 },
      events: [],
    };
  }

  // ---------- ações legais ----------
  function actions(S) {
    const list = [];
    if (S.mode === 'create') {
      D.looks.skin.forEach((_, i) => list.push({ id: 'look-skin-' + i, type: 'look', part: 'skin', value: i }));
      D.looks.hair.forEach((_, i) => list.push({ id: 'look-hair-' + i, type: 'look', part: 'hair', value: i }));
      D.looks.shirt.forEach((_, i) => list.push({ id: 'look-shirt-' + i, type: 'look', part: 'shirt', value: i }));
      S.hats.forEach((h) => list.push({ id: 'look-hat-' + h, type: 'look', part: 'hat', value: h }));
      list.push({ id: 'begin', type: 'begin' });
    } else if (S.mode === 'explore') {
      for (const d of Object.keys(DIRS)) list.push({ id: 'move-' + d, type: 'move', dir: d });
      list.push({ id: 'interact', type: 'interact' });
    } else if (S.mode === 'dialog') {
      list.push({ id: 'next', type: 'next' });
    } else if (S.mode === 'choice') {
      S.choice.options.forEach((o) => list.push({ id: 'answer-' + o, type: 'answer', value: o }));
    } else if (S.mode === 'give') {
      Object.keys(S.inv).forEach((item) => list.push({ id: 'give-' + item, type: 'give', item }));
      list.push({ id: 'cancel', type: 'cancel' });
    } else if (S.mode === 'battle') {
      if (S.battle.result) list.push({ id: 'leave', type: 'leave' });
      else {
        S.battle.options.forEach((o) => list.push({ id: 'pick-' + o, type: 'pick', value: o }));
        if (S.hp < maxHp(S)) Object.keys(S.inv).filter((i) => D.items[i].heal).forEach((item) => list.push({ id: 'eat-' + item, type: 'eat', item }));
        if (S.battle.foe !== 'boss') list.push({ id: 'run', type: 'run' });
      }
    }
    return list;
  }

  // ---------- aplicar ação ----------
  function apply(S, a, tools) {
    S.events = [];
    Object.defineProperty(S, '__rand', { value: tools.rand, enumerable: false, configurable: true });
    switch (a.type) {
      case 'look':
        S.look[a.part] = a.value;
        break;
      case 'begin':
        if (!S.started) {
          S.started = true;
          S.quests.q1 = 'active';
          ev(S, { t: 'quest-new', id: 'q1' });
          say(S, 'grandma', D.talk.grandma.intro);
        } else { S.mode = 'explore'; S.wardrobe = false; }
        break;
      case 'move': {
        const [dx, dy] = DIRS[a.dir];
        S.face = a.dir;
        const nx = S.x + dx, ny = S.y + dy;
        const e = entityAt(S, nx, ny);
        if (e && (e.kind === 'messy' || e.kind === 'boss')) { startBattle(S, e.kind, e.id); break; }
        if (blocked(S, nx, ny)) { ev(S, { t: 'bump' }); break; }
        S.x = nx; S.y = ny; S.steps += 1;
        collect(S);
        moveMessies(S);
        break;
      }
      case 'interact': {
        const [dx, dy] = DIRS[S.face];
        examine(S, S.x + dx, S.y + dy);
        break;
      }
      case 'next': {
        const d = S.dialog;
        d.i += 1;
        if (d.i < d.lines.length) break;
        S.dialog = null;
        const then = d.then || { mode: 'explore' };
        if (then.mode === 'choice') eggChoice(S);
        else if (then.mode === 'give') openGive(S, then.who, then.qid);
        else S.mode = 'explore';
        break;
      }
      case 'answer': {
        const T = D.talk.ana;
        discover(S, a.value, false);
        if (a.value === S.choice.answer) {
          S.choice = null;
          take(S, 'egg', 3);
          say(S, 'ana', T.right);
          complete(S, 'q2');
        } else {
          S.choice = null;
          say(S, 'ana', T.wrong, { mode: 'choice' });
        }
        break;
      }
      case 'give': {
        const { who, qid } = S.give;
        const T = D.talk[who];
        const need = needList(S, qid);
        const item = a.item;
        const ph = D.phrase[item] || L(item, item);
        discover(S, D.items[item].word, false);
        S.give = null;
        if (need.left.includes(item)) {
          take(S, item);
          (S.delivered[qid] ||= []).push(item);
          const after = needList(S, qid);
          const thanks = fill(T.thanks, { word: cap(ph.en), wordPt: cap(ph.pt) });
          if (after.left.length === 0) {
            say(S, who, [thanks, ...T.reward]);
            if (qid === 'q3') give(S, 'cake');
            complete(S, qid);
          } else say(S, who, [thanks, fill(T.need, after)], { mode: 'give', who, qid });
        } else {
          say(S, who, [fill(T.wrong, { word: ph.en, wordPt: ph.pt, list: need.list, listPt: need.listPt })], { mode: 'give', who, qid });
        }
        break;
      }
      case 'cancel':
        S.give = null;
        S.mode = 'explore';
        break;
      case 'pick':
        answer(S, a.value);
        break;
      case 'eat': {
        const heal = D.items[a.item].heal;
        take(S, a.item);
        S.hp = Math.min(maxHp(S), S.hp + heal);
        ev(S, { t: 'eat', id: a.item });
        discover(S, D.items[a.item].word, false);
        break;
      }
      case 'run':
        S.mode = 'explore';
        S.battle = null;
        ev(S, { t: 'ran' });
        break;
      case 'leave':
        leaveBattle(S);
        break;
    }
  }

  const status = () => 'playing';
  const progress = (S) => D.quests.filter((q) => S.quests[q.id] === 'done').length / D.quests.length;

  root.GAME_RULES = {
    config: { family: 'action-rpg', version: 1 },
    init, actions, apply, status, progress,
    phase: (S) => S.mode,
    tags: (S, a) => [a.type],
    helpers: { blocked, entityAt, building, maxHp, W, H, WORD, QUEST, DIRS },
    env: {
      observe: (S) => ({
        mode: S.mode, x: S.x, y: S.y, face: S.face, hp: S.hp, level: S.level, xp: S.xp,
        words: Object.keys(S.words).length, quests: S.quests, inv: S.inv, skill: S.skill,
        battle: S.battle && { hp: S.battle.hp, options: S.battle.options, result: S.battle.result },
      }),
      task: ({ difficulty, split }) => ({ difficulty, split }),
      setup() {},
      reward: (S) => progress(S),
      verify: (S) => ({ success: S.chapter, outcome: S.chapter ? 'won' : 'playing', score: progress(S),
        metrics: { words: Object.keys(S.words).length, accuracy: S.stats.answers ? S.stats.right / S.stats.answers : 0 } }),
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);

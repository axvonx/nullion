// The animatic editor: preview, the current shot's details, and a timeline. It knows nothing about any one film;
// a board (art/animatic/README.md) supplies the shots, the picks and the function that draws a frame.
import { cuesBetween, locate, roundSec, startOf, timeOf, total } from './film.js';
import { SOUNDS, kit, wake } from './sound.js';
import { makeStore } from './store.js';

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const s1 = (n) => `${n.toFixed(1)} s`;
const THUMB_H = 88; // drawn at twice the size shown

/** A mistake in a board stops the page with its reason, rather than showing half a film. */
function validate({ id, title, shapes, shots, picks, frame, load, sounds }) {
  const need = (ok, why) => { if (!ok) throw new Error(`board: ${why}`); };
  need(id && title && Object.keys(shapes).length && shots.length, 'needs an id, a title, shapes and shots');
  need(typeof frame === 'function' && typeof load === 'function', 'needs load() and frame()');
  const ids = new Set(shots.map((s) => s.id));
  need(ids.size === shots.length, 'two shots share an id');
  for (const s of shots) {
    need(s.sec > 0 && s.name && s.words, `shot ${s.id} needs a name, words and a length`);
    for (const [u, name] of s.cues ?? []) need(u >= 0 && u <= 1 && name && (sounds || name in SOUNDS), `shot ${s.id} has a bad cue ${u} ${name}`);
  }
  for (const p of picks) need((!p.shot || ids.has(p.shot)) && p.rec in p.choices, `pick ${p.id} names an unknown shot or choice`);
  const usual = Object.fromEntries(picks.map((p) => [p.id, p.rec])), names = new Set(shots.flatMap((s) => (s.cues ?? []).map(([, name]) => name)));
  if (sounds) for (const p of picks) for (const v of Object.keys(p.choices)) { const set = sounds({ ...usual, [p.id]: v }); for (const n of names) need(set[n] ?? SOUNDS[n], `no sound called ${n} when ${p.id} is ${v}`); }
}

export async function mount(board) {
  const { shots, picks, shapes } = board, shapeIds = Object.keys(shapes), order = shots.map((s) => s.id).join(), FPS = board.fps ?? 30;
  validate(board);
  const defaults = () => ({ shots: order, secs: shots.map((s) => s.sec), started: shots.map((s) => s.sec), picks: Object.fromEntries(picks.map((p) => [p.id, p.rec])), notes: [] });

  /* ---- state: `doc` is the reviewer's work (saved, undone, sent); the rest is this window's ---- */
  let doc = defaults(), t = 0, playing = false, shown = shapeIds, past = [];
  const store = makeStore(`animatic.${board.id}`, (saved) => { if (adopt(saved)) refresh(); });
  /** Takes saved work, matching shots by id, so adding or removing one keeps the rest. Choices that no longer exist fall back to the recommendation. */
  function adopt(saved) {
    const s = saved && (board.migrate?.(saved) ?? saved);
    if (!s) return false;
    const base = defaults(), was = s.shots.split(',');
    for (const p of picks) if (s.picks[p.id] in p.choices) base.picks[p.id] = s.picks[p.id];
    // A length the reviewer never changed follows the board's new starting length.
    base.secs = base.secs.map((sec, i) => { const k = was.indexOf(shots[i].id); return k < 0 || s.secs[k] === s.started?.[k] ? sec : s.secs[k]; });
    doc = { ...base, notes: (s.notes ?? []).filter((n) => shots.some((x) => x.id === n.shot)) };
    return true;
  }
  const remember = () => { past.push(JSON.stringify(doc)); if (past.length > 100) past.shift(); };
  function undo() { if (past.length) { const at = here(); doc = JSON.parse(past.pop()); t = timeOf(doc.secs, at); refresh(); store.save(doc); } }
  /** Every edit goes through here, so all of them can be undone and are saved. The playhead keeps its place in its shot. */
  function edit(change) { const at = here(); remember(); change(doc); t = timeOf(doc.secs, at); refresh(); store.save(doc); }

  const here = () => locate(doc.secs, Math.min(t, total(doc.secs) - 1e-4));

  /* ---- preview ---- */
  const screens = Object.fromEntries(shapeIds.map((a) => [a, el('canvas', { width: shapes[a].W, height: shapes[a].H, ariaLabel: `Preview, ${shapes[a].label}` })]));
  $('stage').append(...Object.values(screens));
  function fit() { // all shapes at one height, as large as the stage allows
    const box = $('stage').getBoundingClientRect(), wide = shown.reduce((n, a) => n + shapes[a].W / shapes[a].H, 0);
    const h = Math.floor(Math.min(box.height - 2, (box.width - 10 * (shown.length - 1) - 4) / wide));
    for (const a of shapeIds) { screens[a].hidden = !shown.includes(a); screens[a].style.height = `${h}px`; screens[a].style.width = `${(h * shapes[a].W) / shapes[a].H}px`; }
  }
  const paint = (canvas, a, i, u) => { const c = canvas.getContext('2d'); c.save(); board.frame(c, a, i, u, doc.secs[i], doc.picks); c.restore(); };

  let lastFrame = -1, lastShot = -1;
  /** Shows the moment `t`. Playback redraws only when a new 1/30 s frame is due. */
  function show(force = true) {
    const at = here(), n = Math.floor(t * FPS + 1e-6);
    if (force || n !== lastFrame) { for (const a of shown) paint(screens[a], a, at.i, at.u); lastFrame = n; show.count = (show.count ?? 0) + 1; }
    if (at.i !== lastShot) { lastShot = at.i; inspect(); }
    $('head').style.left = `${(t / total(doc.secs)) * 100}%`;
    $('clock').textContent = `${t.toFixed(1)} of ${s1(total(doc.secs))}`; $('ruler').ariaValueNow = t.toFixed(1);
    $('noteat').textContent = `Note at ${s1(t)}`;
  }

  /* ---- playback ---- */
  let clock = 0, heard = null;
  const sound = (name) => { const f = board.sounds?.(doc.picks)[name] ?? SOUNDS[name]; if (!f) throw new Error(`no sound called ${name}`); return f; };
  function setPlaying(on) { playing = on; $('play').textContent = on ? 'Pause' : 'Play'; }
  function play() {
    if (playing) return setPlaying(false);
    wake(); if (t >= total(doc.secs) - 0.01) t = 0;
    setPlaying(true); clock = performance.now(); heard = null; requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!playing) return;
    const from = here(), end = total(doc.secs);
    t += (Math.max(0, now - clock) / 1000) * ($('slow').checked ? 0.5 : 1); clock = now;
    if ($('loop').checked && (t >= end || here().i !== from.i)) { t = startOf(doc.secs, from.i) + 1e-4; heard = null; }
    if (t >= end) { t = end; setPlaying(false); }
    const at = here();
    if ($('sound').checked) cuesBetween(shots, heard, at).forEach(({ name, i }) => sound(name)(kit, i));
    heard = at; show(false);
    if (playing) requestAnimationFrame(tick);
  }
  const seek = (to) => { t = Math.max(0, Math.min(total(doc.secs) - 1e-3, to)); heard = null; show(); };
  const goShot = (i) => seek(startOf(doc.secs, Math.max(0, Math.min(shots.length - 1, i))) + 1e-4);

  /* ---- the current shot's details ---- */
  function inspect() {
    const { i } = here(), s = shots[i];
    $('name').replaceChildren(el('b', { textContent: `${i + 1} ` }), s.name);
    $('sec').textContent = s1(doc.secs[i]); $('words').textContent = s.words; $('prev').disabled = i === 0; $('next').disabled = i === shots.length - 1;
    $('picks').replaceChildren(...picks.filter((p) => !p.shot || p.shot === s.id).map((p) => el('fieldset', {}, el('legend', { textContent: p.ask }),
      ...Object.entries(p.choices).map(([v, label]) => el('label', {}, el('input', { type: 'radio', name: p.id, value: v, checked: doc.picks[p.id] === v, onchange: () => edit((d) => { d.picks[p.id] = v; }) }), el('span', { textContent: label + (v === p.rec ? ' (recommended)' : '') }))),
      ...(p.pictures ? [el('img', { src: p.pictures[doc.picks[p.id]][0], alt: '' }), el('p', { textContent: p.pictures[doc.picks[p.id]][1] })] : []), el('p', { textContent: p.why }))));
    const mine = doc.notes.filter((n) => n.shot === s.id).sort((a, b) => a.u - b.u);
    $('notes').replaceChildren(...mine.map((n) => el('li', {}, el('button', { className: 'to', textContent: `${s1(noteTime(n))}  ${n.text}`, onclick: () => seek(noteTime(n)) }), el('button', { textContent: '×', ariaLabel: `Delete note: ${n.text}`, onclick: () => edit((d) => { d.notes = d.notes.filter((x) => x.id !== n.id); }) }))));
    document.querySelectorAll('.clip').forEach((c, k) => c.classList.toggle('on', k === i));
  }
  const noteTime = (n) => timeOf(doc.secs, { i: shots.findIndex((s) => s.id === n.shot), u: n.u });
  function addNote() {
    const text = $('note').value.trim(); if (!text) return;
    const { i, u } = here();
    edit((d) => d.notes.push({ id: Math.max(0, ...d.notes.map((n) => n.id)) + 1, shot: shots[i].id, u, text }));
    $('note').value = ''; $('ruler').focus({ preventScroll: true });
  }

  /* ---- timeline: fits the window, except while an edge is dragged, when its scale holds still under the pointer ---- */
  let perSec = 0;
  const trimTo = (i, sec) => { const at = here(); doc.secs[i] = roundSec(sec); t = timeOf(doc.secs, at); };
  shots.forEach((s, i) => {
    const grip = el('i', { className: 'grip', title: 'Drag to change this shot’s length' });
    const clip = el('div', { className: 'clip', title: s.name }, el('canvas'), el('div', {}, el('b'), ` ${s.name}`), grip);
    if (picks.some((p) => p.shot === s.id)) clip.append(el('u', { title: 'Has a pick to make' }));
    $('clips').append(clip);
    grip.onpointerdown = (ev) => {
      if (ev.button) return; ev.preventDefault(); ev.stopPropagation(); setPlaying(false); remember();
      const x0 = ev.clientX, from = doc.secs[i], scale = perSec;
      drag(grip, ev, (m) => { trimTo(i, from + (m.clientX - x0) / scale); layout(scale); show(); inspect(); }, () => { if (doc.secs[i] === from) past.pop(); refresh(); store.save(doc); });
    };
  });
  function drag(target, ev, move, done) {
    target.setPointerCapture(ev.pointerId); target.onpointermove = move;
    target.onpointerup = target.onpointercancel = () => { target.onpointermove = target.onpointerup = target.onpointercancel = null; done(); };
  }
  for (const strip of [$('ruler'), $('clips')]) strip.onpointerdown = (ev) => {
    if (ev.button || ev.target.tagName === 'BUTTON') return; ev.preventDefault(); $('ruler').focus({ preventScroll: true });
    const resume = playing, go = (m) => seek((m.clientX - $('track').getBoundingClientRect().left) / perSec);
    setPlaying(false); go(ev); drag(strip, ev, go, () => { if (resume) play(); });
  };
  function layout(scale) {
    const len = total(doc.secs); perSec = scale ?? $('timeline').clientWidth / len; $('track').style.width = scale ? `${len * scale}px` : '';
    document.querySelectorAll('.clip').forEach((c, i) => { c.style.width = `${doc.secs[i] * perSec}px`; c.querySelector('b').textContent = doc.secs[i].toFixed(1); });
    const ticks = Array.from({ length: Math.ceil(len * 2) }, (_, n) => el('i', { className: n % 2 ? '' : 'whole', textContent: n % 2 ? '' : n / 2, style: `left:${(n / 2) * perSec}px` }));
    const marks = doc.notes.map((n) => el('button', { title: n.text, ariaLabel: `Note: ${n.text}`, style: `left:${noteTime(n) * perSec}px`, onclick: () => seek(noteTime(n)) }));
    $('ruler').replaceChildren(...ticks, ...marks); $('ruler').ariaValueMax = len.toFixed(1);
    const was = total(shots.map((s) => s.sec)); $('length').textContent = Math.abs(len - was) < 0.05 ? s1(len) : `${s1(len)} (started at ${s1(was)})`;
  }
  const scratch = el('canvas', { width: shapes[shapeIds[0]].W, height: shapes[shapeIds[0]].H });
  /** Each clip's strip of frames, in the first shape. */
  function thumbs() {
    const a = shapeIds[0], w = (THUMB_H * shapes[a].W) / shapes[a].H;
    document.querySelectorAll('.clip canvas').forEach((c, i) => {
      c.width = Math.max(1, Math.round(doc.secs[i] * perSec * 2)); c.height = THUMB_H; const n = Math.max(1, Math.round(c.width / w)), step = c.width / n, x = c.getContext('2d');
      for (let k = 0; k < n; k++) { paint(scratch, a, i, n === 1 ? (shots[i].poster ?? 0.8) : (k + 0.5) / n); x.drawImage(scratch, k * step + (step - w) / 2, 0, w, THUMB_H); }
    });
  }
  function refresh() { layout(); thumbs(); lastShot = -1; show(); $('undo').disabled = !past.length; }

  /* ---- sending it to the agent ---- */
  function queue() {
    if (!window.lavish?.queuePrompt) { $('said').textContent = 'Open this page from its Lavish link to send.'; return; }
    const lines = shots.map((s, i) => `${i + 1} ${s.name}: ${s1(doc.secs[i])}${doc.secs[i] === s.sec ? '' : ` (was ${s1(s.sec)})`}`);
    const chosen = picks.map((p) => `${p.ask}: ${p.choices[doc.picks[p.id]]}${doc.picks[p.id] === p.rec ? '' : ' (not the recommendation)'}`);
    const notes = [...doc.notes].sort((a, b) => noteTime(a) - noteTime(b)).map((n) => `${s1(noteTime(n))}, ${shots.find((s) => s.id === n.shot).name}: ${n.text}`);
    const part = (h, xs) => (xs.length ? `\n\n${h}\n${xs.join('\n')}` : '');
    window.lavish.queuePrompt(`${board.title}, ${s1(total(doc.secs))} in all${part('Timings', lines)}${part('Picks', chosen)}${part('Notes', notes)}`, { tag: 'storyboard', text: `${board.title}: timings, picks and ${notes.length} notes`, queueKey: board.id, data: doc });
    $('said').textContent = 'Queued. Press Send in Lavish.';
  }

  /* ---- controls ---- */
  const nudge = (by) => { const { i } = here(); edit((d) => { d.secs[i] = roundSec(d.secs[i] + by); }); };
  const on = { play, undo, queue, prev: () => goShot(here().i - 1), next: () => goShot(here().i + 1), less: () => nudge(-0.1), more: () => nudge(0.1), reset: () => edit((d) => { d.secs = defaults().secs; }) };
  for (const [id, f] of Object.entries(on)) $(id).onclick = f;
  const picky = shots.flatMap((s, i) => (picks.some((p) => p.shot === s.id) ? [i] : []));
  $('nextpick').hidden = !picky.length; $('nextpick').textContent = `Next pick (${picks.length})`; $('nextpick').onclick = () => { setPlaying(false); const i = picky.find((k) => k > here().i) ?? picky[0]; seek(startOf(doc.secs, i) + doc.secs[i] * (shots[i].poster ?? 0.8)); };
  if (shapeIds.length > 1) $('shapes').append(...[['Both', shapeIds], ...shapeIds.map((a) => [shapes[a].label, [a]])].map(([label, set]) => el('button', { textContent: label, ariaPressed: String(set === shapeIds), onclick(ev) { shown = set; for (const b of $('shapes').children) b.ariaPressed = String(b === ev.currentTarget); fit(); show(); } })));
  $('noteform').onsubmit = (ev) => ev.preventDefault();
  $('note').onfocus = () => setPlaying(false);
  $('note').onkeydown = (ev) => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); addNote(); } else if (ev.key === 'Escape') $('note').blur(); };
  const step = (n) => { setPlaying(false); seek((Math.floor(t * FPS + 1e-6) + n) / FPS + 1e-4); };
  const keys = { ' ': play, ArrowLeft: (e) => step(e.shiftKey ? -10 : -1), ArrowRight: (e) => step(e.shiftKey ? 10 : 1), ArrowUp: on.prev, ArrowDown: on.next, '[': on.less, ']': on.more, n: () => $('note').focus(), z: undo };
  addEventListener('keydown', (ev) => {
    const f = keys[ev.key], typing = ev.target.closest?.('textarea'), onControl = ev.target.closest?.('button, input');
    if (!f || typing || ((ev.metaKey || ev.ctrlKey || ev.altKey) && ev.key !== 'z') || (onControl && (ev.key === ' ' || (ev.key.startsWith('Arrow') && ev.target.type === 'radio')))) return;
    ev.preventDefault(); f(ev);
  });
  addEventListener('resize', () => { fit(); refresh(); });

  await board.load(); await document.fonts.ready;
  adopt(store.load()); setPlaying(false); fit(); refresh(); store.listen();
  window.animatic = { fps: FPS, seek, play, pick: (id, v) => edit((d) => { d.picks[id] = v; }), get state() { return { ...doc, t, playing, frames: show.count }; } }; // for check.mjs and the console
}

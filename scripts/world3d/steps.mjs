// A room is built by a few long functions: its world, and the way down into it. In the game they held up the first question for a third of a second (2026-12-26), so pack.mjs
// packs them as generators that stop between their statements; T3.inParts (three/kit.js) runs them a few milliseconds at a time. The workshop's sources stay as they are.
import { parseSync } from 'vite';

/** A loop's body shorter than this (in characters) is not worth stopping in. */
const SHORT = 120;
/** A function shorter than this is called as it is. */
const SMALL = 400;
const LOOPS = new Set(['ForStatement', 'ForOfStatement', 'ForInStatement', 'WhileStatement', 'DoWhileStatement']);
const isFunction = (n) => /Function/.test(n.type);

const parse = (name, text) => {
  const r = parseSync(name, text, { sourceType: 'module' });
  if (r.errors.length) throw new Error(`steps: ${name}: ${r.errors.map((e) => e.message).join('; ')}`);
  return r.program;
};
const kids = (n) => Object.values(n).flat().filter((c) => c && typeof c === 'object' && typeof c.type === 'string');

/** Whether this code uses its function's own `this` or `arguments`, which a generator called by another name would not have. */
const ownThis = (n) => n.type === 'ThisExpression' || (n.type === 'Identifier' && n.name === 'arguments') || kids(n).some((c) => (!isFunction(c) || c.type === 'ArrowFunctionExpression') && ownThis(c));

/** Text changes, put in from the back. */
class Edits {
  list = [];
  put(at, text, to = at) { this.list.push({ at, to, text, n: this.list.length }); }
  in(text) {
    for (const e of this.list.sort((a, b) => b.at - a.at || b.n - a.n)) text = text.slice(0, e.at) + e.text + text.slice(e.to);
    return text;
  }
}

/** Let the generator with this body stop between its statements, and in its loops (not in a loop inside a loop: too many stops cost more than they give); `call(node)` sees every call it makes itself. */
function stops(body, edits, call) {
  let deep = 0;
  const walk = (n) => {
    if (isFunction(n) || n.type === 'ClassBody') return;
    if (n.type === 'BlockStatement') return block(n.body);
    const around = LOOPS.has(n.type), loop = around && deep === 0 && n.body.end - n.body.start > SHORT;
    if (loop) edits.put(n.body.type === 'BlockStatement' ? n.body.start + 1 : n.body.start, n.body.type === 'BlockStatement' ? ' yield;' : '{ yield; ');
    if (n.type === 'CallExpression') call(n);
    if (around) deep++;
    kids(n).forEach(walk);
    if (around) deep--;
    if (loop && n.body.type !== 'BlockStatement') edits.put(n.body.end, ' }');
  };
  const block = (list) => {
    for (const [i, s] of list.entries()) {
      walk(s);
      if (deep < 2 && i < list.length - 1 && s.type !== 'FunctionDeclaration') edits.put(s.end, ' ;yield;');
    }
  };
  block(body.body);
}

/**
 * A scene's code (one block of functions): `world(...)`, which builds the room when first asked for it, and whatever long functions it calls directly, in steps.
 * `world` is the function's name, or `build` where the scene's definition calls that one; a scene with neither (one that varies another) comes back as it is.
 */
export function sceneInSteps(name, text) {
  const program = parse(name, text);
  const edits = new Edits();
  for (const scene of program.body) {
    if (scene.type !== 'BlockStatement') continue;
    const fns = new Map(scene.body.filter((n) => n.type === 'FunctionDeclaration' && !n.generator && !n.async).map((n) => [n.id.name, n]));
    const first = ['world', 'build'].map((k) => fns.get(k)).filter(Boolean).sort((a, b) => (b.end - b.start) - (a.end - a.start));
    const top = fns.has('world') && fns.get('world').end - fns.get('world').start > SMALL ? fns.get('world') : first[0];
    if (!top) continue;
    const turned = new Set();
    const turn = (f) => {
      if (turned.has(f)) return;
      turned.add(f);
      const own = f.id.name;
      const params = text.slice(f.params[0]?.start ?? f.body.start, f.params.at(-1)?.end ?? f.body.start);
      if (ownThis(f.body)) throw new Error(`steps: ${name}: ${own} uses this or arguments`);
      // the function by its name still gives what it gave: the one the page asks goes on where it was stopped, the others are run through
      edits.put(f.start, f === top ? `function ${own}(...a) { return T3.inParts(${own}, a, () => ${own}$(...a)); }\n` : `function ${own}(...a) { return T3.through(${own}$(...a)); }\n`);
      edits.put(f.start, `function* ${own}$(${params}) `, f.body.start);
      stops(f.body, edits, (c) => {
        const g = c.callee.type === 'Identifier' && fns.get(c.callee.name);
        if (!g || g === top || g.end - g.start < SMALL) return;
        turn(g);
        edits.put(c.start, `(yield* ${g.id.name}$`, c.callee.end);
        edits.put(c.end, ')');
      });
    };
    turn(top);
  }
  return edits.in(text);
}

/** A room's ways down: every `build` of SP_ADD's becomes a generator (dive/descents.js runs it in steps). */
export function wayInSteps(name, text) {
  const program = parse(name, text);
  const edits = new Edits();
  const named = new Map(); // functions a way may name as its build
  const builds = [];
  const look = (n) => {
    if (n.type === 'FunctionDeclaration') named.set(n.id.name, { f: n, at: n });
    if (n.type === 'VariableDeclarator' && n.init && isFunction(n.init)) named.set(n.id.name, { f: n.init, at: n.init });
    if (n.type === 'Property' && n.key.name === 'build') builds.push(n);
    kids(n).forEach(look);
  };
  look(program);
  if (!builds.length) throw new Error(`steps: ${name}: no way down to build`);
  const turned = new Set();
  for (const p of builds) {
    const f = isFunction(p.value) ? p.value : named.get(p.value.name)?.f;
    if (!f || f.generator || f.async || f.body.type !== 'BlockStatement') throw new Error(`steps: ${name}: build is no plain function with a body`);
    if (turned.has(f)) continue;
    turned.add(f);
    const params = f.params.length ? text.slice(f.params[0].start, f.params.at(-1).end) : '';
    const word = p.method ? '*build' : f.type === 'FunctionDeclaration' ? `function* ${f.id.name}` : 'function*';
    edits.put(p.method ? p.start : f.start, `${word}(${params}) `, f.body.start);
    stops(f.body, edits, () => {});
  }
  return edits.in(text);
}

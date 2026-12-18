// Prints, per direction, the render names of options: kind (synth | real | real-dig | crushed | chip) and file.
const layer = process.argv[2];
const plan = (await import(`/Users/axvon/nullion/.lavish/sfx-lab/r11/${layer}.ts`)).default;
const expand = (opts) => { const o = []; for (let i = 0; i < opts.length; i++) { const x = opts[i]; o.push(x);
  if (x.real && !x.real.digital) { if (opts[i+1]?.real?.digital) { o.push(opts[i+1]); i++; } o.push({ ...x, real: { ...x.real, kind: 'crushed' } }, { ...x, real: { ...x.real, kind: 'chip' } }); } } return o; };
const kind = (o) => !o.real ? 'synth' : o.real.kind ?? (o.real.digital ? 'real-dig' : 'real');
for (const d of plan.directions) {
  const rows = [];
  for (const p of d.props) expand(p.options).forEach((o, i) => rows.push([`${p.id}-${i}`, kind(o), o.real?.url ?? '', o.label]));
  (d.newProps ?? []).forEach((n, ni) => expand(n.options).forEach((o, i) => rows.push([`new${ni}-${i}`, kind(o), o.real?.url ?? '', o.label])));
  for (const s of ['call', 'foley', 'cross']) expand(d.cast[s]).forEach((o, i) => rows.push([`${s}-${i}`, kind(o), o.real?.url ?? '', o.label]));
  for (const r of rows) console.log([`${layer}/${d.id}`, ...r].join('\t'));
}

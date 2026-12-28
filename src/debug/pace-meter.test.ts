import { describe, expect, it } from 'vitest';
import { PaceMeter } from './pace-meter';

const SPENT = { draw: 8, chip: 5, back: 1 };

/** A dive of `ms` with a frame every `every`, after a second's lead, and the reveal after it at half that rate. */
function run(m: PaceMeter, every: number, ms = 2000) {
  let t = 0;
  for (; t < 1000; t += every) m.frame(t, true, 0); // the lead: it dives, but the cursor has not set off
  const from = t;
  for (; t <= from + ms; t += every) {
    m.frame(t, true, 8 * ((t - from + every) / ms));
    m.picture(t, SPENT);
  }
  for (const end = t + 4000; t < end; t += 2 * every) m.frame(t, false, 8);
}

describe('the pace meter', () => {
  it('has nothing to say before the first dive', () => {
    expect(new PaceMeter().text()).toMatch(/No dive yet/);
  });

  it('counts from when the cursor sets off to its landing, and the reveal after it', () => {
    const m = new PaceMeter();
    run(m, 20);
    const said = m.text();
    expect(said).toContain('Dive: 2.0 s, to 8 frames');
    expect(said).toMatch(/Page: 5[01] a second, longest gap 20 ms/);
    expect(said).toMatch(/3D: 5[01] pictures a second/);
    expect(said).toContain('A picture: 14.0 ms (drawing 8.0, graphics chip 5.0, fetching 1.0)');
    expect(said).toMatch(/Reveal: 2[56] a second, longest gap 40 ms/);
  });

  it('starts anew with the next dive', () => {
    const m = new PaceMeter();
    run(m, 20);
    m.frame(9000, false, 8);
    m.frame(9010, true, 8);
    m.frame(9020, true, 8.5);
    m.frame(9120, true, 9);
    expect(m.text()).toContain('(under way)');
    expect(m.text()).toContain('longest gap 100 ms');
  });
});

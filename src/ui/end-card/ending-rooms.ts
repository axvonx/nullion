import { enforce } from '#src/core/enforce';
import { layerIndexAt, layersFor } from '#src/core/modes';
import { TIERS } from '#src/core/tiers';
import { LAYER_ART } from '#src/layers/index';
import { roomPicture } from '#src/render/ending/ending';
import { text } from '#src/text';
import type { RecordRow } from './end-card';
import { setSqText } from '#src/ui/dom';
import { playOnHover, tierIcon } from '#src/ui/tier-icons';

/**
 * The backtrace of a run that reached the bottom: every room of the stack, top-down, with the answers given in it lying
 * on its picture. Pressing one opens its row of the usual backtrace (the prompt, its links, the other answers) under the room.
 * `rows`: the backtrace's own rows, oldest first, each with the depth its answer was given at.
 */
export function endingRooms(rows: readonly { li: HTMLElement; r: RecordRow; depth: number }[]): HTMLElement[] {
  const byRoom = new Map<number, (typeof rows)[number][]>();
  for (const row of rows) {
    const i = layerIndexAt(row.depth, 'endless');
    byRoom.set(i, [...(byRoom.get(i) ?? []), row]);
  }
  return layersFor('endless').map((layer, i) => {
    const li = document.createElement('li');
    li.className = 'er-room';
    li.style.setProperty('--ls-accent', LAYER_ART[layer.id].stackTheme.accent);
    const img = document.createElement('img');
    img.className = 'er-pic';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = layer.name;
    img.src = roomPicture(layer.id, 1024);
    const on = document.createElement('div');
    on.className = 'er-answers';
    const open = document.createElement('ol');
    open.className = 'er-rows';
    for (const { li: line, r } of byRoom.get(i) ?? []) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'er-answer';
      const icon = tierIcon(r.kind === 'answer' ? r.tier : 'timeout');
      const says = document.createElement('span');
      if (r.kind === 'answer') says.textContent = r.name;
      else setSqText(says, r.miss === 'timeout' ? text('end-card.row.timed-out') : text('end-card.row.skipped'));
      b.append(icon, says);
      if (r.kind === 'answer') b.setAttribute('aria-label', `${r.name}, ${TIERS[r.tier].name}: its prompt`);
      b.setAttribute('aria-expanded', 'false');
      playOnHover(b, icon);
      line.hidden = true;
      b.addEventListener('click', () => {
        line.hidden = !line.hidden;
        b.setAttribute('aria-expanded', String(!line.hidden));
      });
      on.append(b);
      open.append(line);
    }
    enforce(on.children.length === open.children.length, 'ending: an answer without its row');
    const view = document.createElement('div');
    view.className = 'er-view';
    view.append(img, on);
    li.append(view);
    if (open.children.length) li.append(open);
    return li;
  });
}

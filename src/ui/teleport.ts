import { reducedMotion } from '#src/looks';
import { wordmarkCanvas } from '#src/pixel/wordmark';

/** How long the teleport card into Endless stays up (reduced motion: shorter, no flash). */
const TELEPORT_MS = 1800;
const TELEPORT_STILL_MS = 900;

let timer = 0;

/** The card of the teleport into Endless, over everything; `goesOn`: the loading screen already stands there with the name. `then`: it has gone. */
export function teleportCard(mount: HTMLElement, goesOn: boolean, then: () => void) {
  clearTimeout(timer);
  mount.querySelector('.teleport')?.remove();
  // The end card's white-out hands over to the teleport's flash, which starts white.
  for (const w of document.querySelectorAll('.endless-whiteout')) w.remove();
  const still = reducedMotion();
  const card = document.createElement('div');
  card.className = still ? 'teleport still-tp' : 'teleport';
  if (goesOn) card.classList.add('goes-on');
  card.setAttribute('role', 'status');
  card.setAttribute('aria-label', 'nullion endless');
  const word = wordmarkCanvas('nullion', 6);
  word.classList.add('tp-word');
  const sub = wordmarkCanvas('ENDLESS', 3);
  sub.classList.add('tp-sub');
  card.append(word, sub);
  mount.append(card);
  timer = window.setTimeout(() => {
    card.remove();
    then();
  }, still ? TELEPORT_STILL_MS : TELEPORT_MS);
}

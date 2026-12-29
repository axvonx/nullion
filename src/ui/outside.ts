import { sqSep } from './dom';

/**
 * Outside answers (debug): look a rejected guess up on Wikipedia. Every verdict is logged to the console and kept in
 * `window.nullionOutside` for counting. A failed lookup shows in the feedback line (never a silent reject).
 */
export function lookOutside(guess: string, prompt: string, fb: HTMLElement, accept: (title: string) => void) {
  const pending = document.createElement('span');
  pending.className = 'fb-hint';
  pending.replaceChildren(sqSep(), 'checking Wikipedia…');
  requestAnimationFrame(() => fb.append(pending));
  const log = ((window as unknown as { nullionOutside?: object[] }).nullionOutside ??= []);
  // Loaded on first use: only the debug build's outside-answers setting gets here, so production never fetches it.
  import('#src/game/outside-check').then(({ checkOutside, browserFetchJson }) => checkOutside(guess, prompt, browserFetchJson)).then(
    (v) => {
      pending.remove();
      log.push({ prompt, guess, ...v });
      console.info(`[outside] ${prompt} | ${guess} → ${v.kind === 'accept' ? `ACCEPT "${v.title}" (${v.evidence})` : `reject: ${v.reason}`}`);
      if (v.kind === 'accept') accept(v.title);
    },
    (err: unknown) => {
      pending.replaceChildren(sqSep(), `Wikipedia check failed: ${err instanceof Error ? err.message : String(err)}`);
      console.error('[outside]', err);
    },
  );
}

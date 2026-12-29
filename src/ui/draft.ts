import { InvalidRecord, store, type Codec } from '#src/storage';

/** The answer being typed, kept across a reload of the same round (`k` is the round's draftScope). */
interface Draft {
  k: string;
  v: string;
}
const DRAFT_CODEC: Codec<Draft> = {
  decode(j) {
    const d = j as Partial<Draft> | null;
    if (d && typeof d.k === 'string' && typeof d.v === 'string') return { k: d.k, v: d.v };
    throw new InvalidRecord('shape', 'the saved draft answer was not readable');
  },
};
const draftRecord = () => store.record('draft', DRAFT_CODEC);

/** `key` names the round; without one (no round being answered) or without words there is nothing to keep. */
export function saveDraft(key: string | null, typed: string) {
  if (!key || !typed) draftRecord().remove();
  else draftRecord().write({ k: key, v: typed }); // unavailable or full: the draft just isn't kept
}

export function clearDraft() {
  draftRecord().remove();
}

/** What was typed in this round before the page was left; empty if nothing was. */
export function draftOf(key: string | null): string {
  const r = key ? draftRecord().read() : null;
  return r?.kind === 'ok' && r.value.k === key ? r.value.v : '';
}

import { PROMPTS_PER_DAY } from '#src/core/layers';
import { ANSWER_MS } from '#src/core/modes';
import { TIERS, TIER_IDS } from '#src/core/tiers';
import { text } from '#src/text';
import { $, refLink, setSqText } from './dom';
import { createModal, type ModalHandle } from './modal';
import { TIER_BLURBS } from './tier-blurbs';
import { playOnHover, tierIcon } from './tier-icons';

/** The rules, with every number read from the game's own constants. */
function fillRules(ul: HTMLElement) {
  const frames = TIER_IDS.map((id) => TIERS[id].frames);
  const lines = [
    text('title.rule.prompts', { prompts: PROMPTS_PER_DAY, seconds: ANSWER_MS / 1000 }),
    text('title.rule.answer'),
    text('title.rule.frames', { min: Math.min(...frames), max: Math.max(...frames) }),
    text('title.rule.depth'),
    text('title.rule.bugs'),
    text('title.rule.same'),
    text('title.rule.midnight'),
  ];
  ul.replaceChildren(
    ...lines.map((t) => {
      const li = document.createElement('li');
      setSqText(li, t);
      return li;
    }),
  );
}

function fillTiers(ol: HTMLElement) {
  for (const id of TIER_IDS) {
    const t = TIERS[id];
    const li = document.createElement('li');
    const name = refLink(t.name, t.wiki, t.name);
    name.title = TIER_BLURBS[id];
    name.classList.add('tt-name', `tier-${t.id}`);
    const frames = document.createElement('span');
    frames.className = 'tt-frames';
    frames.textContent = `+${t.frames}`;
    const icon = tierIcon(t.id);
    playOnHover(li, icon);
    li.append(icon, name, frames);
    ol.append(li);
  }
}

/** How to play, on a card of its own: from the title and from the header's `?` at any time. `keys`: the buttons that open it. */
export function howToPlay(mount: HTMLElement, keys: () => HTMLElement[]): ModalHandle {
  const opened = (on: boolean) => {
    for (const k of keys()) k.setAttribute('aria-expanded', String(on));
  };
  const modal = createModal(mount, { id: 'title-how', title: 'How to play', backdropDataEl: 'titleHow', dialogClass: 'title-how-modal', onOpen: () => opened(true), onClose: () => opened(false) });
  modal.body.innerHTML = `
      <ul class="title-rules" data-el="titleRules"></ul>
      <div class="title-how-title title-how-sub" data-el="titleTiersHeading"></div>
      <ol class="title-tiers" data-el="titleTiers"></ol>
      <p class="title-how-note" data-el="titleHowNote"></p>`;
  const el = (name: string) => $(modal.body, `[data-el="${name}"]`);
  setSqText(el('titleTiersHeading'), text('title.tiers.heading'));
  el('titleHowNote').textContent = text('title.how.midgame');
  fillRules(el('titleRules'));
  fillTiers(el('titleTiers'));
  return modal;
}

import { rarityOnDark } from '#src/palette';
import { text } from '#src/text';
import { BANK_LABEL, BANK_URL, VERSION_LABEL } from '#src/version';
import { enforce } from '#src/core/enforce';
import { prefs, type Prefs } from '#src/prefs';
import { normalizeVolume, type VolumeLevel } from '#src/audio/output';
import { sound } from '#src/audio/sound';
import { RARITY_IDS } from '#src/data/catalog-format';
import { RARITIES } from '#src/game/catalog';
import { clearMisses, loadMisses, missesMarkdown } from '#src/game/misses';
import { store } from '#src/storage';
import { createModal } from './modal';
import { SEARCH_ENGINES, SEARCH_ENGINE_IDS, engineOf } from '#src/search';
import { pixelIcon } from './pixel-icon';

/**
 * Player settings (docs/ui-style.md §5–§6): a stacked `⚙` icon key on the header's plate of keys that opens a unified
 * Windowed Modal containing status-displaying popped-frame switches, a 4-bar hardware volume meter, and the
 * device's Missed Guesses utility row.
 */

type ThumbTone = 'amber' | 'sys' | 'ok' | 'dim' | 'fault';

interface SwitchStop<V> {
  value: V;
  label: string;
  tone: ThumbTone;
  hint: string;
}

interface SwitchDef<K extends 'sound' | 'autocorrect' | 'motion'> {
  key: K;
  title: string;
  stops: readonly SwitchStop<Prefs[K]>[];
}

const SOUND_SWITCH: SwitchDef<'sound'> = {
  key: 'sound',
  title: text('settings.sound.title'),
  stops: [
    { value: 'off', label: text('settings.sound.off.label'), tone: 'fault', hint: text('settings.sound.off.hint') },
    { value: 'sfx', label: text('settings.sound.sfx.label'), tone: 'ok', hint: text('settings.sound.sfx.hint') },
    { value: 'full', label: text('settings.sound.full.label'), tone: 'amber', hint: text('settings.sound.full.hint') },
  ],
};

const AUTOCORRECT_SWITCH: SwitchDef<'autocorrect'> = {
  key: 'autocorrect',
  title: text('settings.autocorrect.title'),
  stops: [
    { value: 'confirm', label: text('settings.autocorrect.confirm.label'), tone: 'sys', hint: text('settings.autocorrect.confirm.hint') },
    { value: 'auto', label: text('settings.autocorrect.auto.label'), tone: 'amber', hint: text('settings.autocorrect.auto.hint') },
  ],
};

const MOTION_SWITCH: SwitchDef<'motion'> = {
  key: 'motion',
  title: text('settings.motion.title'),
  stops: [
    { value: 'reduced', label: text('settings.motion.reduced.label'), tone: 'dim', hint: text('settings.motion.reduced.hint') },
    { value: 'system', label: text('settings.motion.system.label'), tone: 'sys', hint: text('settings.motion.system.hint') },
    { value: 'full', label: text('settings.motion.full.label'), tone: 'amber', hint: text('settings.motion.full.hint') },
  ],
};


const VOLUME_STEPS: readonly { level: VolumeLevel; pct: string; heightPx: number }[] = [
  { level: 1, pct: '25%', heightPx: 10 },
  { level: 2, pct: '50%', heightPx: 14 },
  { level: 3, pct: '75%', heightPx: 18 },
  { level: 4, pct: '100%', heightPx: 22 },
];

/** 9×9 pixel gear icon matching the header's crisp bitmap language. */
const GEAR = ['   # #   ', ' ####### ', ' ##   ## ', '##  #  ##', ' # ### # ', '##  #  ##', ' ##   ## ', ' ####### ', '   # #   '];

function buildSwitchRow<K extends 'sound' | 'autocorrect' | 'motion'>(def: SwitchDef<K>): HTMLElement {
  const row = document.createElement('div');
  row.className = 'settings-row';

  const info = document.createElement('div');
  info.className = 'settings-info';
  const title = document.createElement('div');
  title.className = 'settings-name';
  title.textContent = def.title;
  const desc = document.createElement('p');
  desc.className = 'settings-desc';
  info.append(title, desc);

  const sw = document.createElement('div');
  sw.className = 'ui-switch';
  sw.dataset.stops = String(def.stops.length);
  sw.dataset.pref = def.key;
  sw.setAttribute('role', 'radiogroup');
  sw.setAttribute('aria-label', def.title);

  const thumb = document.createElement('div');
  thumb.className = 'ks-thumb';
  thumb.setAttribute('aria-hidden', 'true');
  sw.append(thumb);

  const buttons: HTMLButtonElement[] = [];
  const selectIndex = (idx: number) => {
    const stop = def.stops[idx];
    enforce(stop, `prefs-menu: invalid stop index ${idx} for ${def.key}`);
    prefs.set({ [def.key]: stop.value } as Partial<Prefs>);
    if (def.key === 'sound') {
      const mode = stop.value as Prefs['sound'];
      sound.setMode(mode);
      if (mode !== 'off') sound.out.unlock();
    }
  };

  def.stops.forEach((stop, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ks-stop';
    b.setAttribute('role', 'radio');
    b.dataset.i = String(idx);
    b.dataset.value = String(stop.value);
    b.textContent = stop.label;
    b.addEventListener('click', () => selectIndex(idx));
    b.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        const next = (idx + 1) % def.stops.length;
        selectIndex(next);
        buttons[next]!.focus();
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        const next = (idx - 1 + def.stops.length) % def.stops.length;
        selectIndex(next);
        buttons[next]!.focus();
      }
    });
    buttons.push(b);
    sw.append(b);
  });

  const sync = () => {
    const val = prefs.get()[def.key];
    const idx = def.stops.findIndex((s) => s.value === val);
    enforce(idx >= 0, `prefs: ${def.key} has no stop for '${String(val)}'`);
    const stop = def.stops[idx]!;
    sw.dataset.pos = String(idx);
    thumb.dataset.tone = stop.tone;
    thumb.textContent = stop.label;
    desc.textContent = stop.hint;
    buttons.forEach((b, i) => {
      const checked = i === idx;
      b.setAttribute('aria-checked', String(checked));
      b.tabIndex = checked ? 0 : -1;
    });
  };

  sync();
  prefs.subscribe(sync);

  row.append(info, sw);
  return row;
}

function buildVolumeRow(): HTMLElement {
  const row = document.createElement('div');
  row.className = 'settings-row';

  const info = document.createElement('div');
  info.className = 'settings-info';
  const title = document.createElement('div');
  title.className = 'settings-name';
  title.textContent = text('settings.volume.title');
  const desc = document.createElement('p');
  desc.className = 'settings-desc';
  desc.textContent = text('settings.volume.desc');
  info.append(title, desc);

  const meter = document.createElement('div');
  meter.className = 'ui-vol-meter';
  meter.dataset.pref = 'volume';
  meter.setAttribute('role', 'radiogroup');
  meter.setAttribute('aria-label', 'Volume');

  const bars: HTMLButtonElement[] = [];
  const pctEl = document.createElement('span');
  pctEl.className = 'vol-pct';

  const selectLevel = (level: VolumeLevel) => {
    prefs.set({ volume: level });
    sound.setVolume(level);
  };

  VOLUME_STEPS.forEach((step, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'vol-bar';
    b.setAttribute('role', 'radio');
    b.dataset.lvl = String(step.level);
    b.style.height = `${step.heightPx}px`;
    b.setAttribute('aria-label', step.pct);
    b.addEventListener('click', () => selectLevel(step.level));
    b.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') {
        ev.preventDefault();
        const next = Math.min(VOLUME_STEPS.length - 1, idx + 1);
        selectLevel(VOLUME_STEPS[next]!.level);
        bars[next]!.focus();
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') {
        ev.preventDefault();
        const next = Math.max(0, idx - 1);
        selectLevel(VOLUME_STEPS[next]!.level);
        bars[next]!.focus();
      }
    });
    bars.push(b);
    meter.append(b);
  });

  meter.append(pctEl);

  const sync = () => {
    const p = prefs.get();
    const lvl = normalizeVolume(p.volume);
    const muted = p.sound === 'off';
    meter.classList.toggle('is-muted', muted);
    const step = VOLUME_STEPS.find((s) => s.level === lvl) ?? VOLUME_STEPS[2]!;
    pctEl.textContent = muted ? 'OFF' : step.pct;
    bars.forEach((b, i) => {
      const s = VOLUME_STEPS[i]!;
      const checked = s.level === lvl;
      b.classList.toggle('lit', s.level <= lvl);
      b.setAttribute('aria-checked', String(checked));
      b.tabIndex = checked ? 0 : -1;
    });
  };

  sync();
  prefs.subscribe(sync);

  row.append(info, meter);
  return row;
}

/**
 * Search engine for answer links (src/search.ts). A native select: four options do not fit the 2-3 stop switch.
 * Browsers give web pages no access to their default engine, so the choice lives here.
 */
function buildSearchRow(): HTMLElement {
  const row = document.createElement('div');
  row.className = 'settings-row';
  const info = document.createElement('div');
  info.className = 'settings-info';
  const title = document.createElement('div');
  title.className = 'settings-name';
  title.textContent = text('settings.search.title');
  const desc = document.createElement('p');
  desc.className = 'settings-desc';
  desc.textContent = text('settings.search.desc');
  info.append(title, desc);

  const sel = document.createElement('select');
  sel.className = 'ui-key ui-key--secondary prefs-select';
  sel.dataset.pref = 'searchEngine';
  sel.setAttribute('aria-label', 'Search engine');
  for (const id of SEARCH_ENGINE_IDS) {
    const o = document.createElement('option');
    o.value = id;
    o.textContent = SEARCH_ENGINES[id].label;
    sel.append(o);
  }
  sel.addEventListener('change', () => prefs.set({ searchEngine: engineOf(sel.value) }));
  const sync = () => {
    sel.value = engineOf(prefs.get().searchEngine);
  };
  sync();
  prefs.subscribe(sync);
  row.append(info, sel);
  return row;
}

/** Which rarities open the Card Catalog when found: a key each, any number of them pressed in. */
function buildCatalogRow(): HTMLElement {
  const row = document.createElement('div');
  row.className = 'settings-row settings-catalog';
  const info = document.createElement('div');
  info.className = 'settings-info';
  const title = document.createElement('div');
  title.className = 'settings-name';
  title.textContent = text('settings.catalog.title');
  const desc = document.createElement('p');
  desc.className = 'settings-desc';
  info.append(title, desc);

  const set = document.createElement('div');
  set.className = 'ui-multi';
  set.dataset.pref = 'catalogOpens';
  set.setAttribute('role', 'group');
  set.setAttribute('aria-label', text('settings.catalog.title'));
  const keys = RARITY_IDS.map((id) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'multi-key';
    b.dataset.value = id;
    b.style.setProperty('--tone', rarityOnDark(id));
    b.textContent = RARITIES[id].label;
    b.addEventListener('click', () => {
      const on = prefs.get().catalogOpens;
      prefs.set({ catalogOpens: RARITY_IDS.filter((r) => on.includes(r) !== (r === id)) });
    });
    set.append(b);
    return b;
  });
  const sync = () => {
    const on = prefs.get().catalogOpens;
    RARITY_IDS.forEach((id, i) => keys[i]!.setAttribute('aria-pressed', String(on.includes(id))));
    desc.textContent = on.length ? text('settings.catalog.some') : text('settings.catalog.none');
  };
  sync();
  prefs.subscribe(sync);
  row.append(info, set);
  return row;
}

/** Mount the Settings `⚙` icon key and its unified Windowed Modal; `open` opens it from elsewhere (the menu). */
export function mountPrefsMenu(root: HTMLElement, slot: HTMLElement): { open(): void } {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ui-key ui-key--icon prefs-btn';
  btn.setAttribute('aria-label', 'Settings');
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'prefs-pop');
  btn.append(pixelIcon(GEAR));

  let syncMisses: () => void = () => {};

  const modal = createModal(root, {
    id: 'prefs-pop',
    title: 'Settings',
    dialogClass: 'prefs-pop',
    backdropClass: 'prefs-modal',
    onOpen: () => {
      btn.setAttribute('aria-expanded', 'true');
      syncMisses();
    },
    onClose: () => {
      btn.setAttribute('aria-expanded', 'false');
    },
    initialFocus: () => modal.body.querySelector<HTMLElement>('.ks-stop[aria-checked="true"]'),
  });

  modal.body.append(
    buildSwitchRow(SOUND_SWITCH),
    buildVolumeRow(),
    buildSwitchRow(AUTOCORRECT_SWITCH),
    buildSwitchRow(MOTION_SWITCH),
    buildCatalogRow(),
    buildSearchRow(),
  );

  // Compact Missed Guesses utility row (src/game/misses.ts)
  const missesRow = document.createElement('div');
  missesRow.className = 'settings-row settings-misses';
  const mInfo = document.createElement('div');
  mInfo.className = 'settings-info';
  const mTitle = document.createElement('div');
  mTitle.className = 'settings-name';
  mTitle.textContent = text('settings.misses.title');
  const mCount = document.createElement('p');
  mCount.className = 'settings-desc';
  mInfo.append(mTitle, mCount);

  const mCopy = document.createElement('button');
  mCopy.type = 'button';
  mCopy.className = 'ui-key ui-key--secondary prefs-action';
  mCopy.textContent = text('settings.misses.copy');
  const mClear = document.createElement('button');
  mClear.type = 'button';
  mClear.className = 'ui-key ui-key--quiet prefs-action';
  mClear.textContent = text('settings.misses.clear');

  const readMisses = () => {
    const l = loadMisses(store);
    if (l.kind === 'invalid') {
      mCount.textContent = text('settings.misses.reset', { reason: l.reason });
      mCopy.disabled = mClear.disabled = true;
      return [];
    }
    const total = l.misses.reduce((n, m) => n + m.n, 0);
    mCount.textContent = l.misses.length
      ? text('settings.misses.count', { distinct: l.misses.length, total })
      : text('settings.misses.none');
    mCopy.disabled = mClear.disabled = l.misses.length === 0;
    return l.misses;
  };
  syncMisses = () => {
    readMisses();
  };

  mCopy.addEventListener('click', async () => {
    const md = missesMarkdown(readMisses(), new Date());
    try {
      await navigator.clipboard.writeText(md);
      mCopy.textContent = text('settings.misses.copied');
    } catch (e) {
      mCopy.textContent = text('settings.misses.failed');
      mCount.textContent = text('settings.misses.failed-why', { reason: e instanceof Error ? e.message : String(e) });
    }
    window.setTimeout(() => (mCopy.textContent = text('settings.misses.copy')), 1600);
  });
  mClear.addEventListener('click', () => {
    clearMisses(store);
    readMisses();
  });

  const mActions = document.createElement('div');
  mActions.className = 'prefs-actions';
  mActions.append(mCopy, mClear);
  missesRow.append(mInfo, mActions);
  modal.body.append(missesRow);

  const foot = document.createElement('div');
  foot.className = 'settings-foot';
  const build = document.createElement('div');
  build.className = 'build-tag prefs-build';
  const bank = document.createElement('a');
  bank.href = BANK_URL;
  bank.target = '_blank';
  bank.rel = 'noopener';
  bank.textContent = BANK_LABEL;
  bank.title = text('settings.bank.tooltip');
  const credits = document.createElement('a');
  credits.href = './sound-credits.txt'; // whose recordings the ways down are made from (their licences ask for it)
  credits.target = '_blank';
  credits.textContent = text('settings.credits.label');
  build.append(`${VERSION_LABEL} · `, bank, ' · ', credits);
  foot.append(build);
  modal.body.append(foot);

  btn.addEventListener('click', () => modal.toggle(btn));
  slot.append(btn);
  return { open: () => modal.setOpen(true, btn) };
}

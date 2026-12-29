import { enforce, unreachable } from '#src/core/enforce';
import { sameShape, store } from '#src/storage';
import {
  GROUPS,
  argOptions,
  isPinnable,
  isValued,
  showValue,
  type ActionEntry,
  type Entry,
  type Group,
  type Registry,
} from './registry';
import './inspector.css';

/**
 * Debug build only: the inspector, a view of the registry. On phones (and narrow windows) a bottom sheet with a
 * half/full snap; on desktop a dock on the right. Both have a status line, your pins, one search over everything,
 * and tabs: Now (what you've changed, plus your pins as full controls) and one per group.
 * Closed, desktop shows your pins as labelled chips above the 🐞; phones keep just the 🐞 (pins would cover the console).
 */

type Tab = 'Now' | Group;
const TABS: readonly Tab[] = ['Now', ...GROUPS];

interface View {
  open: boolean;
  tab: Tab;
  snap: 'half' | 'full';
}

export interface InspectorOpts {
  status(): string;
  copy(text: string, what: string): void;
  /** An action entry shown as a wide button pinned under the body, always visible while open (the prompt desk). */
  footer?: string;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** Is the user typing somewhere (the game's answer field, a debug input)? Then single-key shortcuts stay out of the way. */
function typing(t: EventTarget | null) {
  return t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
}

export function mountInspector(reg: Registry, opts: InspectorOpts) {
  const VIEW: View = { open: false, tab: 'Now', snap: 'half' };
  const view = store.live('view', sameShape(VIEW), VIEW);
  if (!TABS.includes(view.get().tab)) view.set({ tab: 'Now' }); // a tab that no longer exists: expected stale storage

  const toggle = el('button', 'dbg-toggle', '🐞');
  toggle.type = 'button';
  toggle.dataset.ownScroll = '';
  toggle.setAttribute('aria-label', 'Debug inspector (`)');
  toggle.title = 'Debug inspector (`)';

  const floating = el('div', 'dbg-float-pins');
  floating.dataset.ownScroll = '';

  const panel = el('aside', 'dbg-insp');
  panel.dataset.ownScroll = '';
  panel.setAttribute('aria-label', 'Debug inspector');
  const head = el('header', 'dbg-insp-head');
  const grab = el('button', 'dbg-insp-grab');
  grab.type = 'button';
  grab.setAttribute('aria-label', 'Resize the inspector');
  const status = el('span', 'dbg-insp-status');
  const close = el('button', 'dbg-insp-close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close the inspector');
  head.append(grab, status, close);
  const pinRow = el('div', 'dbg-pin-row');
  const searchWrap = el('label', 'dbg-search');
  const search = el('input');
  search.type = 'search';
  search.placeholder = 'Search everything';
  search.setAttribute('aria-label', 'Search debug controls');
  searchWrap.append(el('span', 'dbg-search-icon', '⌕'), search, el('kbd', '', '/'));
  const tabs = el('nav', 'dbg-tabs');
  const body = el('div', 'dbg-body');
  panel.append(head, pinRow, searchWrap, tabs, body);
  if (opts.footer) {
    const id = opts.footer;
    const e = reg.get(id);
    enforce(e.kind === 'action', `debug: footer '${id}' must be an action`);
    const wide = el('button', 'dbg-desk-btn', e.label);
    wide.type = 'button';
    wide.addEventListener('click', () => reg.run(id));
    panel.append(wide);
  }
  document.body.append(floating, toggle, panel);

  let query = '';
  /** A re-render requested while a control in the body had focus (an open <select>): done when it lets go. */
  let pending = false;

  function setOpen(open: boolean) {
    view.set({ open });
    render();
    if (!open) toggle.focus({ preventScroll: true });
  }

  // ---------- controls ----------

  function pinButton(e: Entry) {
    if (!isPinnable(e)) return el('span', 'dbg-pin-slot');
    const b = el('button', `dbg-pin-btn${reg.isPinned(e.id) ? ' on' : ''}`, '◆');
    b.type = 'button';
    b.title = reg.isPinned(e.id) ? 'Unpin' : 'Pin';
    b.setAttribute('aria-label', `${b.title} ${e.label}`);
    b.addEventListener('click', () => reg.togglePin(e.id));
    return b;
  }

  function control(e: Entry): HTMLElement {
    const box = el('span', 'dbg-ctl');
    switch (e.kind) {
      case 'toggle': {
        const b = el('button', `dbg-tg${e.get() ? ' on' : ''}`, e.get() ? 'ON' : 'OFF');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(e.get()));
        b.addEventListener('click', () => {
          e.set(!e.get());
          reg.changed();
        });
        box.append(b);
        break;
      }
      case 'select': {
        const s = el('select');
        for (const [v, label] of Object.entries(e.options)) s.add(new Option(label, v, false, v === e.get()));
        s.addEventListener('change', () => {
          e.set(s.value);
          reg.changed();
        });
        box.append(s);
        break;
      }
      case 'date': {
        const d = el('input');
        d.type = 'date';
        d.value = e.get();
        d.addEventListener('change', () => {
          e.set(d.value);
          reg.changed();
        });
        box.append(d);
        break;
      }
      case 'range': {
        const r = el('input');
        r.type = 'range';
        r.min = String(e.min);
        r.max = String(e.max);
        r.step = String(e.step);
        r.value = String(e.get());
        r.dataset.live = e.id;
        const out = el('output', '', r.value);
        r.addEventListener('input', () => {
          e.set(Number(r.value));
          out.textContent = r.value;
        });
        box.append(r, out);
        break;
      }
      case 'action': {
        const picks = (e.args ?? []).map((a, i) => {
          const s = el('select');
          s.setAttribute('aria-label', a.label);
          const last = reg.lastArgs(e)[i];
          for (const [v, label] of Object.entries(argOptions(a))) s.add(new Option(label, v, false, v === last));
          return s;
        });
        const go = el('button', 'dbg-go', '▶');
        go.type = 'button';
        go.setAttribute('aria-label', `Run ${e.label}`);
        go.addEventListener('click', () => reg.run(e.id, picks.map((p) => p.value)));
        box.append(...picks, go);
        break;
      }
      case 'readout': {
        const c = el('button', 'dbg-mini', 'Copy');
        c.type = 'button';
        c.addEventListener('click', () => opts.copy(e.copy ? e.copy() : e.text(), e.label));
        box.append(c);
        break;
      }
      case 'panel':
        break;
      default:
        unreachable(e, 'debug: an entry');
    }
    return box;
  }

  function row(e: Entry, withGroup: boolean): HTMLElement[] {
    const changed = isValued(e) && e.get() !== e.default;
    const r = el('div', `dbg-row${changed ? ' changed' : ''}${e.kind === 'action' && e.args?.length ? ' has-args' : ''}`);
    r.dataset.entry = e.id;
    const label = el('span', 'dbg-label');
    label.append(el('i', 'dbg-dot'), document.createTextNode(e.label));
    if (withGroup) label.append(el('small', 'dbg-grp', e.group));
    if (isValued(e) && e.restarts) {
      const rs = el('span', 'dbg-restarts', '↻');
      rs.title = 'Changing this restarts the day';
      label.append(rs);
    }
    r.append(label, control(e), pinButton(e));
    const out: HTMLElement[] = [r];
    if (e.kind === 'readout') {
      const pre = el('pre', 'dbg-readout', e.text());
      pre.dataset.live = e.id;
      out.push(pre);
    }
    if (e.kind === 'panel') {
      const box = el('div', 'dbg-panel-box');
      e.render(box);
      out.push(box);
    }
    return out;
  }

  // ---------- pins ----------

  function pinLabel(e: Entry): string {
    if (e.kind === 'toggle' || e.kind === 'select') return `${e.label}: ${showValue(e)}`;
    if (e.kind === 'action') {
      const a = reg.lastArgs(e as ActionEntry);
      const shown = (e.args ?? []).map((spec, i) => argOptions(spec)[a[i]!]);
      return `▶ ${e.label}${shown.length ? ` · ${shown.join(' · ')}` : ''}`;
    }
    throw new Error(`debug: '${e.id}' (${e.kind}) can't be a pin`);
  }

  /** A pin is one tap: flip a toggle, step a select to its next option, or rerun an action with its last args. */
  function tapPin(e: Entry) {
    if (e.kind === 'toggle') e.set(!e.get());
    else if (e.kind === 'select') {
      const vals = Object.keys(e.options);
      e.set(vals[(vals.indexOf(e.get()) + 1) % vals.length]!);
    } else if (e.kind === 'action') return reg.run(e.id);
    reg.changed();
  }

  function pinChip(e: Entry) {
    const on = e.kind === 'toggle' && e.get();
    const b = el('button', `dbg-chip${on ? ' on' : ''}${e.kind === 'action' ? ' act' : ''}`, pinLabel(e));
    b.type = 'button';
    b.title = pinLabel(e);
    b.addEventListener('click', () => tapPin(e));
    return b;
  }

  // ---------- views ----------

  function nowView(): HTMLElement[] {
    const card = el('section', 'dbg-now');
    const top = el('div', 'dbg-now-head');
    top.append(el('span', '', 'Changed from defaults'));
    const diffs = reg.diffs();
    const btns = el('span', 'dbg-now-btns');
    if (diffs.length) {
      const all = el('button', 'dbg-mini', 'Revert all');
      all.type = 'button';
      all.addEventListener('click', () => {
        for (const d of diffs) d.entry.set(d.entry.default as never);
        reg.changed();
      });
      btns.append(all);
    }
    const link = el('button', 'dbg-mini', '⧉ Link');
    link.type = 'button';
    link.addEventListener('click', () => reg.run('data.link'));
    btns.append(link);
    top.append(btns);
    const chips = el('div', 'dbg-diffs');
    if (!diffs.length) chips.append(el('span', 'dbg-empty', 'Nothing: every control is at its default.'));
    for (const d of diffs) {
      const c = el('span', 'dbg-diff');
      c.append(document.createTextNode(`${d.entry.label}: `), el('b', '', d.value));
      if (d.entry.restarts) c.append(el('span', 'dbg-restarts', '↻'));
      const x = el('button', '', '✕');
      x.type = 'button';
      x.setAttribute('aria-label', `Revert ${d.entry.label}`);
      x.addEventListener('click', () => reg.revert(d.entry.id));
      c.append(x);
      chips.append(c);
    }
    card.append(top, chips);
    const pins = reg.pins();
    const out: HTMLElement[] = [card, el('div', 'dbg-sec', pins.length ? 'Pinned' : 'Pinned · tap ◆ on any row')];
    for (const e of pins) out.push(...row(e, true));
    return out;
  }

  function searchView(): HTMLElement[] {
    const hits = reg.search(query);
    if (!hits.length) return [el('div', 'dbg-empty', `Nothing matches “${query}”.`)];
    return [el('div', 'dbg-sec', `${hits.length} result${hits.length === 1 ? '' : 's'} · Enter runs the first`), ...hits.flatMap((e) => row(e, true))];
  }

  function render() {
    const v = view.get();
    panel.hidden = !v.open;
    panel.dataset.snap = v.snap;
    toggle.hidden = v.open;
    toggle.setAttribute('aria-expanded', String(v.open));
    grab.textContent = v.snap === 'half' ? '▴' : '▾';
    floating.hidden = v.open;
    floating.replaceChildren(...reg.pins().map(pinChip));
    if (!v.open) return;
    if (body.contains(document.activeElement) && typing(document.activeElement)) {
      pending = true;
      return;
    }
    pending = false;
    status.textContent = opts.status();
    pinRow.replaceChildren(...reg.pins().map(pinChip));
    const counts = new Map<Group, number>();
    for (const d of reg.diffs()) counts.set(d.entry.group, (counts.get(d.entry.group) ?? 0) + 1);
    tabs.replaceChildren(
      ...(query
        ? [el('button', 'on', 'Results')]
        : TABS.map((t) => {
            const b = el('button', t === v.tab ? 'on' : '', t);
            b.type = 'button';
            const n = t === 'Now' ? reg.diffs().length : (counts.get(t) ?? 0);
            if (n) b.append(el('span', 'dbg-count', String(n)));
            b.addEventListener('click', () => {
              view.set({ tab: t });
              body.scrollTop = 0;
              render();
            });
            return b;
          })),
    );
    const top = body.scrollTop;
    body.replaceChildren(...(query ? searchView() : v.tab === 'Now' ? nowView() : reg.inGroup(v.tab).flatMap((e) => row(e, false))));
    body.scrollTop = top;
  }

  /** Cheap live refresh: the status line, readouts and sliders, without rebuilding rows (keeps an open <select> open). */
  function tick() {
    if (!view.get().open) return;
    status.textContent = opts.status();
    for (const n of body.querySelectorAll<HTMLElement>('[data-live]')) {
      const e = reg.get(n.dataset.live!);
      if (e.kind === 'readout') n.textContent = e.text();
      else if (e.kind === 'range' && document.activeElement !== n) {
        (n as HTMLInputElement).value = String(e.get());
        enforce(n.nextElementSibling, 'debug: range without its output');
        n.nextElementSibling.textContent = String(e.get());
      }
    }
  }

  toggle.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  grab.addEventListener('click', () => {
    view.set({ snap: view.get().snap === 'half' ? 'full' : 'half' });
    render();
  });
  search.addEventListener('input', () => {
    query = search.value.trim();
    body.scrollTop = 0;
    render();
  });
  search.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && search.value) {
      ev.stopPropagation();
      search.value = '';
      query = '';
      render();
    } else if (ev.key === 'Enter') {
      // Enter does what one tap on the first result would: run it, or flip it.
      const first = reg.search(query)[0];
      if (first?.kind === 'action') reg.run(first.id);
      else if (first?.kind === 'toggle') {
        first.set(!first.get());
        reg.changed();
      }
    }
  });
  body.addEventListener('focusout', () => {
    if (pending) queueMicrotask(render);
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const open = view.get().open;
    if (ev.key === '`' && !typing(ev.target)) {
      ev.preventDefault();
      setOpen(!open);
      if (!open) search.focus();
    } else if (open && ev.key === 'Escape' && panel.contains(ev.target as Node)) {
      setOpen(false);
    }
  });

  // While it is open / is its own, before the game's finder hears it; but over the inspector lies the Card Catalog, whose line it is then.
  window.addEventListener('keydown', (ev) => {
    if (ev.key !== '/' || ev.metaKey || ev.ctrlKey || ev.altKey || !view.get().open || typing(ev.target) || document.querySelector('.cc:not([hidden])')) return;
    ev.preventDefault();
    search.focus();
    search.select();
  }, { capture: true });

  reg.subscribe(render);
  render();
  window.setInterval(tick, 500);

  return {
    close: () => setOpen(false),
    open: () => setOpen(true),
    refresh: render,
  };
}

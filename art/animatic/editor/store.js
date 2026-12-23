// Keeps the reviewer's work across reloads. Lavish serves pages in a sandbox with no origin, where localStorage throws;
// there the state rides in hidden fields, which Lavish remembers for the tab and posts back after a reload.
const QUESTION = 'board state', CHUNK = 1800; // Lavish keeps at most 2000 characters a field

export function makeStore(key, onReplay) {
  const local = (() => { try { localStorage.setItem(`${key}.probe`, '1'); localStorage.removeItem(`${key}.probe`); return true; } catch { return false; } })();
  const box = document.createElement('div');
  box.id = 'saved'; box.hidden = true; box.dataset.lavishQuestion = QUESTION; document.body.append(box);
  const replay = (e) => {
    const parts = (e.data.state?.fields ?? []).filter((f) => f.question === QUESTION).sort((a, b) => a.index - b.index);
    const text = parts.map((f) => f.value).join('');
    if (text) onReplay(JSON.parse(text));
  };
  return {
    load: () => (local ? JSON.parse(localStorage.getItem(key) ?? 'null') : null),
    save(state) {
      const text = JSON.stringify(state);
      if (local) localStorage.setItem(key, text);
      const parts = text.match(new RegExp(`[\\s\\S]{1,${CHUNK}}`, 'g'));
      while (box.children.length > parts.length) box.lastElementChild.remove();
      while (box.children.length < parts.length) { const t = document.createElement('textarea'); t.name = `s${box.children.length}`; box.append(t); }
      parts.forEach((p, i) => { box.children[i].value = p; });
      box.dispatchEvent(new Event('input', { bubbles: true }));
    },
    /** Call once the page can take a state: applies one that arrived early (page.html holds it), then listens. */
    listen() {
      if (window.__lavishReplay) replay(window.__lavishReplay);
      addEventListener('message', (e) => { if (e.source === parent && e.data?.type === 'lavish:restoreReviewState') replay(e); });
    },
  };
}

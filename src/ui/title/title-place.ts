/**
 * Where the title screen's name and panel go, in CSS pixels of the zoomed page: the cursor's mark is framed between them.
 * Shared with the loading screen, whose letters land where the title then shows them.
 */
export function titlePlace(vw: number, vh: number, mark: { top: number; bottom: number }, logoHigh: number): { logoBottom: number; footTop: number } {
  const short = vh <= 480;
  const gap = Math.max(short ? 8 : 14, Math.min(28, Math.round(vh * 0.03)));
  const raw = Math.max(vh * 0.56, vh - (mark.top - gap));
  // upright screens: the wordmark's letters (a little above the middle of its box) stand in the sky, above the first room's sign
  const sky = vh * (1 - 0.15) - logoHigh * 0.45;
  const logoBottom = short ? Math.min(vh - 64, raw) : vh > vw * 1.1 ? Math.max(raw, sky) : raw;
  return { logoBottom: Math.round(logoBottom), footTop: Math.round(Math.min(vh * 0.52, mark.bottom + gap)) };
}

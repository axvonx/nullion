/**
 * The Field Manual's button, 16×16 pixels: a long drawer of a card catalog, seen from its corner, full of cards; it runs back to the left, so that the badge covers little of it (docs/ui-style.md §7.2).
 * Shown at 32 px, two to a pixel.
 */
export function manualIconSvg(size = 32): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('hud-book-svg');
  svg.innerHTML =
    '<path fill="#0d0b12" d="M1 1h10v1h-10zM0 2h1v1h-1zM11 2h1v1h-1zM0 3h1v1h-1zM10 3h1v1h-1zM0 4h1v1h-1zM11 4h1v1h-1zM0 5h1v1h-1zM12 5h1v1h-1zM0 6h1v1h-1zM13 6h1v1h-1zM0 7h1v1h-1zM14 7h1v1h-1zM0 8h1v1h-1zM15 8h1v1h-1zM1 9h1v1h-1zM15 9h1v1h-1zM2 10h1v1h-1zM15 10h1v1h-1zM3 11h1v1h-1zM15 11h1v1h-1zM4 12h1v1h-1zM15 12h1v1h-1zM5 13h1v1h-1zM15 13h1v1h-1zM6 14h1v1h-1zM15 14h1v1h-1zM7 15h8v1h-8z"/>' +
    '<path fill="#6b3f1f" d="M1 2h1v1h-1zM1 3h2v1h-2zM1 4h3v1h-3zM1 5h4v1h-4zM1 6h5v1h-5zM1 7h6v1h-6zM1 8h6v1h-6zM2 9h5v1h-5zM3 10h4v1h-4zM4 11h3v1h-3zM5 12h2v1h-2zM6 13h1v1h-1z"/>' +
    '<path fill="#cdb88a" d="M2 2h7v1h-7zM4 4h4v1h-4zM10 4h1v1h-1zM6 6h7v1h-7z"/>' +
    '<path fill="#c23a30" d="M9 2h2v1h-2z"/>' +
    '<path fill="#f6ecd0" d="M3 3h7v1h-7zM5 5h7v1h-7zM7 7h7v1h-7zM9 10h4v1h-4z"/>' +
    '<path fill="#8a55c0" d="M8 4h2v1h-2z"/>' +
    '<path fill="#b98044" d="M7 8h8v1h-8z"/>' +
    '<path fill="#8a5428" d="M7 9h1v1h-1zM14 9h1v1h-1zM7 10h1v1h-1zM14 10h1v1h-1zM7 11h1v1h-1zM14 11h1v1h-1zM7 12h8v1h-8zM7 13h3v1h-3zM12 13h3v1h-3z"/>' +
    '<path fill="#f0c25a" d="M8 9h6v1h-6zM8 10h1v1h-1zM13 10h1v1h-1zM8 11h6v1h-6zM10 13h2v1h-2z"/>' +
    '<path fill="#4a2a14" d="M7 14h8v1h-8z"/>';
  return svg;
}

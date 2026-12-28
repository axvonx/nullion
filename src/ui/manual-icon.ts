/**
 * The Card Catalog's button, 16×16 pixels: one of its drawers from the front, a little way out, so that the edges of its cards show (docs/ui-style.md §7.2).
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
    '<path fill="#0d0b12" d="M4 0h2v1h-2zM3 1h1v1h-1zM6 1h6v1h-6zM2 2h1v1h-1zM12 2h2v1h-2zM1 3h1v1h-1zM14 3h1v1h-1zM0 4h1v1h-1zM15 4h1v1h-1zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM15 7h1v1h-1zM0 8h1v1h-1zM15 8h1v1h-1zM0 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM15 10h1v1h-1zM0 11h1v1h-1zM15 11h1v1h-1zM0 12h1v1h-1zM15 12h1v1h-1zM0 13h1v1h-1zM15 13h1v1h-1zM0 14h1v1h-1zM15 14h1v1h-1zM1 15h14v1h-14z"/>' +
    '<path fill="#c23a30" d="M4 1h2v1h-2z"/>' +
    '<path fill="#f6ecd0" d="M3 2h5v1h-5zM3 4h10v1h-10zM5 7h6v1h-6zM5 8h1v1h-1zM10 8h1v1h-1z"/>' +
    '<path fill="#9c8558" d="M8 2h4v1h-4zM3 3h10v1h-10z"/>' +
    '<path fill="#6b3f1f" d="M2 3h1v1h-1zM13 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1z"/>' +
    '<path fill="#1c1009" d="M2 4h1v1h-1zM13 4h1v1h-1z"/>' +
    '<path fill="#b98044" d="M1 5h14v1h-14zM1 6h1v1h-1zM1 7h1v1h-1zM1 8h1v1h-1zM1 9h1v1h-1zM1 10h1v1h-1zM1 11h1v1h-1zM1 12h1v1h-1zM1 13h1v1h-1z"/>' +
    '<path fill="#8a5428" d="M2 6h2v1h-2zM12 6h2v1h-2zM2 7h2v1h-2zM12 7h2v1h-2zM2 8h2v1h-2zM12 8h2v1h-2zM2 9h2v1h-2zM12 9h2v1h-2zM2 10h12v1h-12zM2 11h3v1h-3zM11 11h3v1h-3zM2 12h3v1h-3zM11 12h3v1h-3zM2 13h3v1h-3zM11 13h3v1h-3z"/>' +
    '<path fill="#f0c25a" d="M4 6h8v1h-8z"/>' +
    '<path fill="#4a2a14" d="M14 6h1v1h-1zM14 7h1v1h-1zM14 8h1v1h-1zM14 9h1v1h-1zM14 10h1v1h-1zM14 11h1v1h-1zM6 12h4v1h-4zM14 12h1v1h-1zM5 13h6v1h-6zM14 13h1v1h-1zM1 14h14v1h-14z"/>' +
    '<path fill="#a8792c" d="M4 7h1v1h-1zM11 7h1v1h-1zM4 8h1v1h-1zM11 8h1v1h-1zM4 9h8v1h-8zM10 11h1v1h-1zM5 12h1v1h-1zM10 12h1v1h-1z"/>' +
    '<path fill="#5a4a6a" d="M6 8h4v1h-4z"/>' +
    '<path fill="#ffe9a8" d="M5 11h5v1h-5z"/>';
  return svg;
}

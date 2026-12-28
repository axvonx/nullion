/**
 * The Field Manual's button, 16×16 pixels: a drawer of a card catalog, pulled out, with its cards standing in it (docs/ui-style.md §7.2).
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
    '<path fill="#0d0b12" d="M3 0h5v2h-5zM2 1h12v3h-12z"/>' +
    '<path fill="#d3bf92" d="M4 1h3v1h-3zM3 2h10v2h-10z"/>' +
    '<path fill="#0d0b12" d="M8 3h5v1h-5zM1 4h14v3h-14z"/>' +
    '<path fill="#b3322b" d="M9 4h3v1h-3z"/>' +
    '<path fill="#f6ecd0" d="M2 5h12v2h-12z"/>' +
    '<path fill="#0d0b12" d="M0 7h16v9h-16z"/>' +
    '<path fill="#8a5428" d="M1 8h14v7h-14z"/>' +
    '<path fill="#b98044" d="M1 8h14v1h-14z"/>' +
    '<path fill="#4a2a14" d="M1 14h14v1h-14z"/>' +
    '<path fill="#f0c25a" d="M4 9h8v3h-8z"/>' +
    '<path fill="#f6ecd0" d="M5 10h6v1h-6z"/>' +
    '<path fill="#f0c25a" d="M6 13h4v1h-4z"/>' +
    '<path fill="#4a2a14" d="M6 12h4v1h-4z"/>';
  return svg;
}

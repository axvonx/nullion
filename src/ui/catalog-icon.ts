/**
 * The Card Catalog's button, 16×16 pixels: one of its drawers from the front, a little way out, so that the edges of its cards show (docs/ui-style.md §7.2).
 * Shown at 32 px, two to a pixel.
 */
import { NIGHT_2 } from '#src/palette';
export function catalogIconSvg(size = 32): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('hud-catalog-svg');
  svg.innerHTML =
    `<path fill="${NIGHT_2}" d="M4 1h3v1h-3zM3 2h1v1h-1zM7 2h5v1h-5zM1 3h2v1h-2zM12 3h3v1h-3zM0 4h1v1h-1zM15 4h1v1h-1zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM15 7h1v1h-1zM0 8h1v1h-1zM15 8h1v1h-1zM0 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM15 10h1v1h-1zM0 11h1v1h-1zM15 11h1v1h-1zM0 12h1v1h-1zM15 12h1v1h-1zM0 13h1v1h-1zM15 13h1v1h-1zM0 14h1v1h-1zM15 14h1v1h-1zM1 15h14v1h-14z"/>` +
    '<path fill="#f6ecd0" d="M4 2h3v1h-3zM3 3h1v1h-1zM6 3h1v1h-1zM6 4h6v1h-6zM5 8h6v1h-6zM5 9h1v1h-1zM10 9h1v1h-1z"/>' +
    '<path fill="#c23a30" d="M4 3h2v1h-2z"/>' +
    '<path fill="#9c8558" d="M7 3h5v1h-5zM3 4h3v1h-3zM12 4h1v1h-1z"/>' +
    '<path fill="#6b3f1f" d="M1 4h1v1h-1zM14 4h1v1h-1z"/>' +
    '<path fill="#1c1009" d="M2 4h1v1h-1zM13 4h1v1h-1z"/>' +
    '<path fill="#b98044" d="M1 5h14v1h-14zM1 6h1v1h-1zM1 7h1v1h-1zM1 8h1v1h-1zM1 9h1v1h-1zM1 10h1v1h-1zM1 11h1v1h-1zM1 12h1v1h-1zM1 13h1v1h-1z"/>' +
    '<path fill="#8a5428" d="M2 6h12v1h-12zM2 7h2v1h-2zM12 7h2v1h-2zM2 8h2v1h-2zM12 8h2v1h-2zM2 9h2v1h-2zM12 9h2v1h-2zM2 10h2v1h-2zM12 10h2v1h-2zM2 11h12v1h-12zM2 12h5v1h-5zM9 12h5v1h-5zM2 13h5v1h-5zM10 13h4v1h-4z"/>' +
    '<path fill="#4a2a14" d="M14 6h1v1h-1zM14 7h1v1h-1zM14 8h1v1h-1zM14 9h1v1h-1zM14 10h1v1h-1zM14 11h1v1h-1zM14 12h1v1h-1zM9 13h1v1h-1zM14 13h1v1h-1zM1 14h14v1h-14z"/>' +
    '<path fill="#f0c25a" d="M4 7h8v1h-8z"/>' +
    '<path fill="#a8792c" d="M4 8h1v1h-1zM11 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM4 10h8v1h-8zM8 12h1v1h-1zM7 13h2v1h-2z"/>' +
    '<path fill="#5a4a6a" d="M6 9h4v1h-4z"/>' +
    '<path fill="#ffe9a8" d="M7 12h1v1h-1z"/>';
  return svg;
}

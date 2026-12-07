/**
 * Product pictures for the Temple Connect sample products: the demo's drawn icons on its sand-coloured panel (4:3).
 * Stored in the new website's media library; the temple replaces them with real photos.
 */
const ICONS = {
  pouch: '<path d="M30 30h40l8 50H22z" fill="#7a1526"/><path d="M30 30q20-16 40 0" stroke="#d6a23c" stroke-width="4" fill="none"/><circle cx="50" cy="56" r="8" fill="#d6a23c"/>',
  tin: '<rect x="26" y="34" width="48" height="44" rx="6" fill="#8a3a22"/><rect x="26" y="30" width="48" height="10" rx="4" fill="#d6a23c"/><rect x="34" y="50" width="32" height="14" fill="#fbf3e2"/>',
  lamp: '<path d="M50 14q-6 8 0 14q6-6 0-14z" fill="#ff9a1f"/><path d="M28 32h44l-6 8H34z" fill="#d6a23c"/><rect x="46" y="40" width="8" height="30" fill="#b8862b"/><path d="M34 86h32l-6-16H40z" fill="#d6a23c"/>',
  jar: '<rect x="30" y="34" width="40" height="48" rx="8" fill="#f1cf7e"/><rect x="34" y="26" width="32" height="10" rx="3" fill="#7a1526"/><rect x="36" y="50" width="28" height="16" fill="#fbf3e2"/>',
  flame: '<path d="M50 16q-18 24-10 42q4 10 10 10q6 0 10-10q8-18-10-42z" fill="#ff9a1f"/><path d="M50 40q-8 12-2 22q2 2 2 2q4-8 0-24z" fill="#ffd56b"/><rect x="34" y="70" width="32" height="12" rx="3" fill="#7a1526"/>',
  mala: `<g fill="#8a3a22">${Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * 6.283;
    return `<circle cx="${(50 + 28 * Math.cos(a)).toFixed(1)}" cy="${(46 + 28 * Math.sin(a)).toFixed(1)}" r="5"/>`;
  }).join("")}</g><path d="M50 74v14" stroke="#d6a23c" stroke-width="4"/>`,
  cloth: '<rect x="22" y="26" width="56" height="52" rx="4" fill="#fbf3e2" stroke="#e2d0aa"/><rect x="22" y="64" width="56" height="8" fill="#d6a23c"/><rect x="22" y="74" width="56" height="2" fill="#d6a23c"/>',
  book: '<rect x="26" y="20" width="48" height="62" rx="4" fill="#7a1526"/><rect x="32" y="26" width="36" height="50" fill="none" stroke="#d6a23c" stroke-width="2"/><circle cx="50" cy="46" r="8" fill="#d6a23c"/>',
  kindi: '<ellipse cx="50" cy="62" rx="22" ry="18" fill="#d6a23c"/><path d="M70 56l16-10" stroke="#b8862b" stroke-width="5"/><rect x="44" y="30" width="12" height="16" fill="#b8862b"/><ellipse cx="50" cy="30" rx="10" ry="4" fill="#f1cf7e"/>',
  diya: '<path d="M50 22q-8 12 0 20q8-8 0-20z" fill="#ff9a1f"/><path d="M50 30q-3 5 0 9q3-4 0-9z" fill="#ffd56b"/><path d="M20 52q30 30 60 0z" fill="#d6a23c"/><path d="M20 52h60" stroke="#b8862b" stroke-width="3"/><path d="M40 74h20l4 8H36z" fill="#7a1526"/>',
  offering: '<path d="M50 78s-26-15-26-34a14 14 0 0 1 26-8a14 14 0 0 1 26 8c0 19-26 34-26 34z" fill="#7a1526"/><path d="M50 30q-4 6 0 10q4-4 0-10z" fill="#ffd56b"/>',
} as const;

export type TempleIcon = keyof typeof ICONS;

/** The icon as an SVG file: icon at 46% width, centred on the 4:3 panel. */
export function templeIconSvg(icon: TempleIcon): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-58.5 -31.5 217 163" width="800" height="600"><rect x="-58.5" y="-31.5" width="217" height="163" fill="#f3e6cc"/>${ICONS[icon]}</svg>`;
}

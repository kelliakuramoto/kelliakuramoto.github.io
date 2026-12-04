// The stacked-layout breakpoints, read from the CSS (--bp-mobile, --bp-phone in :root) so they're written once.
// Same pattern as the scroll duration in js/scroll.js.
const token = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export const isMobile = window.matchMedia(`(max-width: ${token('--bp-mobile')})`);   // the stacked mobile layout
export const isSmall  = window.matchMedia(`(max-width: ${token('--bp-small')})`);   // one column: a phone, where the Knowledge sections are carousels
export const isWide   = window.matchMedia(`(max-width: ${token('--bp-wide')})`);    // six columns instead of twelve
export const isPhone  = window.matchMedia(`(max-width: ${token('--bp-phone')})`);   // a phone: the widest ones (iPhone Pro Max, 440px) and under, narrower than any iPad (744px and up)

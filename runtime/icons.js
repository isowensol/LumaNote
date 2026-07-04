// Custom Obsidian icons used by LumaNote.
//
// Obsidian expects `addIcon(iconId, svgContent)` where svgContent is the
// inner markup of a 100x100 viewBox SVG. The plugin currently references
// "lumanote-journal-glow" in 3 places (chat view, header, mobile capture
// ribbon) but never registered any SVG — so the ribbon entries showed
// without a leading icon. Registering once at plugin onload fixes all
// call sites.

const LUMANOTE_ICON_ID = "lumanote-journal-glow";

// Luminous note mark: page + soft moon glow. Stroke-only so it inherits the
// current theme color (Obsidian renders custom icons with `color: currentColor`).
const LUMANOTE_ICON_SVG = `
<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M18 24h42v58H18z" />
  <path d="M52 24v12h12" />
  <path d="M26 40h26M26 50h26M26 60h18" />
  <path d="M66 14c-4 6-10 9-16 9 5-1 9-4 11-9-3-1-6-3-8-6 4 2 8 4 13 6z" fill="currentColor" stroke="none" opacity="0.85" />
  <path d="M76 10v4M80 12h-4" />
</g>
`.trim();

let _registered = false;

function registerLumaNoteIcons(addIcon) {
  if (_registered) return;
  if (typeof addIcon !== "function") return;
  try {
    addIcon(LUMANOTE_ICON_ID, LUMANOTE_ICON_SVG);
    _registered = true;
  } catch (_e) {
    // Non-fatal: ribbon entries will fall back to the label-only render.
  }
}

module.exports = {
  LUMANOTE_ICON_ID,
  LUMANOTE_ICON_SVG,
  registerLumaNoteIcons,
};

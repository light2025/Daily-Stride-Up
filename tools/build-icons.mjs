// Turns the icon packs in assets/ into one stylesheet per pack in vendor/icons/. Run: node tools/build-icons.mjs
// Each rule only sets --i-<pack> on .ph-<name>; vendor/icons/icons.css decides which pack is drawn where.
import fs from 'fs';
const ROOT = new URL('../', import.meta.url), A = 'assets/', S = 'StrideUp_Sticker_Outline_Icon_Packs/';
const PACKS = { flat: 'StrideUp_Plump_Flat_Icons', solid: 'StrideUp_Plump_Solid_Icons', 'sticker-thick': S + 'sticker-thick', 'sticker-regular': S + 'sticker-regular', 'outline-thick': S + 'outline-thick', 'outline-regular': S + 'outline-regular' };
const read = p => fs.readFileSync(new URL(p, ROOT), 'utf8');
const svg = (pack, n) => read(`${A}${PACKS[pack]}/icons/${n}.svg`).replace(/\s*\n\s*/g, '').replace(/ (width|height)="32"(?=[^>]*viewBox)/g, '').replace(/ aria-hidden="true"/, '');
const uri = s => `url("data:image/svg+xml,${s.replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}")`;
const names = Object.keys(JSON.parse(read(`${A}${PACKS.flat}/manifest.json`)).icons);
// Flat pack: which charcoal shapes (by order in the file) do not sit on a colored one. They would vanish on a dark background, so dark mode draws them light.
const free = JSON.parse(read('tools/flat-free-parts.json'));
function lighten(s, idx) { let i = -1; return s.replace(/<(path|circle|rect|ellipse|line|polyline|polygon)\b[^>]*>/g, e => (i++, idx.includes(i) ? e.replace(/#17181B/g, '#F6E4C8') : e)) }
// house-fill -> .ph-fill.ph-house, clock-duotone -> .ph-duotone.ph-clock
const selector = n => { const m = n.match(/^(.+)-(fill|duotone)$/); return m ? `.ph-${m[2]}.ph-${m[1]}` : `.ph-${n}` };
for (const p of Object.keys(PACKS)) {
  // names an old backup may carry fall back to the sparkle
  let css = `:where(i[class*="ph-"]){--i-${p}:${uri(svg(p, 'sparkle'))}}\n`;
  for (const n of names) {
    const s = svg(p, n), dark = p === 'flat' && free[n] ? lighten(s, free[n]) : s;
    css += `${selector(n)}{--i-${p}:${uri(dark)}}\n`;
    if (dark !== s || (p === 'flat' && selector(n).includes('.ph-duotone'))) css += `[data-theme=light] ${selector(n)}{--i-${p}:${uri(s)}}\n`;
  }
  fs.writeFileSync(new URL(`vendor/icons/${p}.css`, ROOT), css);
}
console.log(names.length, 'icons x', Object.keys(PACKS).length, 'packs');

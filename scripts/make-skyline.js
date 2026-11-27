// Generates images/udaipur-skyline.svg: an original line drawing of Udaipur's lakefront
// (a City Palace style facade with chhatri domes and arched balconies, an island pavilion,
// hills behind and reflections in Lake Pichola). Strokes only, so it reads like neon tubing.
// Run: node scripts/make-skyline.js
const fs = require('fs');
const path = require('path');

const W = 1200, WATER = 170;
const p = []; // path data
const add = (d) => p.push(d);

// hills behind
add('M0 150 Q80 120 160 138 T300 126 Q312 124 318 126');
add('M880 128 Q920 112 960 132 M1060 134 Q1110 108 1150 120 Q1180 126 1200 122');

// water line
add(`M0 ${WATER} H${W}`);

// palace silhouette, stepping up to the centre
add(`M360 ${WATER} V122 H392 V104 H430 V92 H486 V80 H548 V68 H612 V76 H664 V62 H728 V80 H782 V94 H830 V108 H862 V124 H880 V${WATER}`);

// left tower with a dome
add(`M318 ${WATER} V104 H346 V${WATER}`);
add('M314 104 Q332 82 350 104 M332 82 V74');

// chhatris (domes on pillars) along the roofline
const chhatri = (cx, base, r) => {
  add(`M${cx - r} ${base} V${base - 8} M${cx + r} ${base} V${base - 8}`); // pillars
  add(`M${cx - r - 3} ${base - 8} H${cx + r + 3}`);                       // ledge
  add(`M${cx - r} ${base - 8} Q${cx} ${base - 8 - r * 2.2} ${cx + r} ${base - 8}`); // dome
  add(`M${cx} ${base - 8 - r * 1.6} V${base - 14 - r * 1.9}`);             // finial
};
chhatri(410, 104, 9);
chhatri(458, 92, 10);
chhatri(518, 80, 11);
chhatri(580, 68, 13);
chhatri(696, 62, 14);
chhatri(755, 80, 11);
chhatri(806, 94, 10);
chhatri(846, 108, 8);

// rows of arched windows (jharokhas)
const arches = (x0, x1, y, w, gap) => {
  for (let x = x0; x + w <= x1; x += w + gap) {
    add(`M${x} ${y} V${y - 7} Q${x + w / 2} ${y - 7 - w * 0.8} ${x + w} ${y - 7} V${y}`);
  }
};
arches(372, 870, 160, 10, 9);
arches(400, 856, 140, 9, 10);
arches(440, 822, 120, 8, 11);
arches(500, 790, 100, 8, 12);
// (no arch row under the top roofline: it crowds the domes)

// floor lines on the facade
add(`M360 ${WATER - 2} H880`);
add('M392 146 H862');
add('M430 126 H830');

// island pavilion (in the spirit of Jag Mandir), sitting on the lake
add(`M960 ${WATER} V150 H1060 V${WATER}`);
arches(968, 1056, 166, 9, 7);
add('M956 150 H1064');
chhatri(985, 150, 9);
chhatri(1035, 150, 9);
add('M996 150 Q1010 118 1024 150 M1010 122 V112');

// a small boat on the water
add('M150 186 Q185 196 220 186 M162 186 L172 180 H208 L216 186');

// reflections: short dashes under the buildings, fading out
const refl = [];
for (let i = 0; i < 6; i++) {
  const y = WATER + 10 + i * 7;
  const shrink = i * 18;
  refl.push(`M${360 + shrink} ${y} H${880 - shrink}`);
  if (i < 4) refl.push(`M${960 + i * 6} ${y} H${1060 - i * 6}`);
  if (i < 3) refl.push(`M${318 + i * 3} ${y} H${346 - i * 3}`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 220" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="${p.join(' ')}"/>
  <path d="${refl.join(' ')}" stroke-dasharray="14 10" opacity="0.6"/>
</svg>
`;
const out = path.join(__dirname, '..', 'images', 'udaipur-skyline.svg');
fs.writeFileSync(out, svg);
console.log('wrote', out, svg.length, 'bytes');

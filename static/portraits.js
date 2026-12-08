// Pencil-sketch portraits of each thinker, drawn as SVG.
// Each face is built from a few features (hair, beard, glasses, hat, collar)
// so you can tweak someone or add a new thinker by editing FEATURES below.
// These are artistic impressions based on well-known portraits and statues, not likenesses.

const FEATURES = {
  adam_smith:        { hair: "wig", nose: "long", collar: "cravat", age: true },
  marcus_aurelius:   { hair: "curly", beard: "curly", mustache: "full", collar: "toga" },
  gandhi:            { w: 16, hair: "bald", fringe: true, ears: "big", glasses: true, mustache: "small", collar: "shawl", age: true, smile: true },
  erasmus:           { w: 16, hat: "beret", nose: "long", collar: "robe" },
  montaigne:         { hair: "bald", fringe: true, beard: "short", mustache: "full", collar: "ruff" },
  wollstonecraft:    { w: 16, hair: "long", collar: "dress", soft: true },
  douglass:          { hair: "mane", beard: "full", mustache: "full", collar: "cravat" },
  eleanor_roosevelt: { hair: "waves", collar: "pearls", smile: true, soft: true },
  frankl:            { hair: "receding", glasses: true, collar: "suit", age: true },
  angelou:           { hair: "natural", earrings: true, collar: "dress", smile: true, soft: true },
  mlk:               { hair: "short", mustache: "trim", collar: "suit" },
  confucius:         { hat: "scholar", beard: "long", mustache: "droop", collar: "crossed" },
  lao_tzu:           { hair: "bald", brows: "long", beard: "longwhite", mustache: "droop", collar: "crossed", age: true },
  buddha:            { hair: "ushnisha", eyes: "closed", ears: "lobes", urna: true, collar: "monk", smile: true },
  rumi:              { hat: "sikke", beard: "full", mustache: "full", collar: "robe" },
  socrates:          { hair: "bald", fringe: true, nose: "snub", beard: "bushy", mustache: "full", collar: "toga" },
  aristotle:         { hair: "short", beard: "short", mustache: "full", collar: "toga" },
  seneca:            { w: 15, hair: "bald", fringe: true, beard: "stubble", age: true, collar: "toga" },
  epictetus:         { hair: "curly", beard: "full", mustache: "full", collar: "toga", age: true },
  mill:              { hair: "receding", nose: "long", collar: "cravat", age: true },
  nietzsche:         { hair: "short", mustache: "full", collar: "suit" },
  franklin:          { hair: "bald", fringe: true, glasses: true, collar: "cravat", age: true, smile: true },
  jefferson:         { hair: "wig", collar: "cravat" },
  lincoln:           { w: 15, hair: "mane", beard: "short", ears: "big", collar: "cravat" },
  buffett:           { hair: "receding", glasses: true, collar: "suit", age: true, smile: true },
  perot:             { hair: "short", ears: "big", collar: "suit", smile: true },
  mylett:            { hair: "bald", beard: "stubble", collar: "suit", smile: true },
};

const INK = "#3b332a";
const PAPER = "#fbf8f2";
let portraitUid = 0;

function portrait(id, size = 48) {
  const f = FEATURES[id] || {};
  const u = ++portraitUid;
  const w = f.w || 17;            // half face width
  const L = 50 - w, R = 50 + w;   // face edges
  const parts = [];
  const p = (d, extra = "") => parts.push(`<path d="${d}" ${extra}/>`);
  const c = (x, y, r, extra = "") => parts.push(`<circle cx="${x}" cy="${y}" r="${r}" ${extra}/>`);
  const filled = `fill="${PAPER}"`;
  const hatch = `fill="url(#h${u})"`;
  const solid = `fill="${INK}"`;

  // --- shoulders and collar ---
  p("M43 80 C30 82 20 88 14 101 M57 80 C70 82 80 88 86 101");
  const collars = {
    toga: () => { p("M43 80 L62 101 M57 80 C62 86 66 92 70 101 M28 88 Q44 92 55 101 M66 84 Q72 90 76 101", 'stroke-width="1"'); },
    robe: () => { p("M43 80 L50 95 L57 80 M50 95 L50 101 M36 84 L34 101 M64 84 L66 101", 'stroke-width="1.1"'); },
    crossed: () => { p("M43 80 L58 101 M57 80 L47 93 M38 84 Q40 94 39 101 M62 84 Q60 94 61 101", 'stroke-width="1.1"'); },
    cravat: () => { p("M45 78 Q50 84 55 78 M47 82 Q50 90 53 82 M43 80 L39 101 M57 80 L61 101 M41 89 L46 86 M59 89 L54 86"); },
    suit: () => { p("M44 79 L50 86 L56 79"); p("M50 86 L48 89 L50 101 L52 89 Z", solid); p("M43 80 L47 101 M57 80 L53 101 M43 80 L40 88 L46 92 M57 80 L60 88 L54 92"); },
    shawl: () => { p("M28 87 C44 82 60 90 70 101 M43 80 Q40 90 38 101 M34 92 Q48 92 58 101", 'stroke-width="1"'); },
    ruff: () => { for (let i = 0; i < 9; i++) { const x = 38 + i * 3; c(x, 77 + Math.sin(i) * 0.6, 2.4, filled); } p("M37 80 Q50 84 63 80"); },
    dress: () => { p("M38 84 Q50 95 62 84"); },
    pearls: () => { p("M38 84 Q50 95 62 84"); for (let i = 0; i <= 8; i++) { const t = i / 8; const x = 41 + t * 18; const y = 79 + Math.sin(t * Math.PI) * 6; c(x.toFixed(1), y.toFixed(1), 1.2, filled); } },
    monk: () => { p("M43 80 C50 88 60 92 64 101 M36 84 Q42 92 44 101 M57 82 Q66 86 72 92", 'stroke-width="1"'); },
  };
  (collars[f.collar] || (() => {}))();

  // --- neck ---
  p("M44.5 66 L43.5 80 M55.5 66 L56.5 80");

  // --- hair that sits behind the head ---
  if (f.hair === "long") {
    // soft curls falling to the shoulders
    p(`M${L + 1} 36 Q${L - 9} 44 ${L - 5} 54 Q${L - 11} 62 ${L - 5} 70 Q${L - 10} 79 ${L - 2} 86 Q${L + 4} 84 ${L + 6} 80 Q${L + 1} 72 ${L + 4} 64 Q${L} 56 ${L + 3} 46 Z`, hatch);
    p(`M${R - 1} 36 Q${R + 9} 44 ${R + 5} 54 Q${R + 11} 62 ${R + 5} 70 Q${R + 10} 79 ${R + 2} 86 Q${R - 4} 84 ${R - 6} 80 Q${R - 1} 72 ${R - 4} 64 Q${R} 56 ${R - 3} 46 Z`, hatch);
  }
  if (f.hair === "mane") p("M29 54 C20 30 33 11 52 12 C71 12 81 30 72 54 C70 40 64 30 50 29 C38 30 31 40 29 54 Z", hatch);
  if (f.hair === "wig") { [[L - 1, 47], [L - 1, 53], [R + 1, 47], [R + 1, 53]].forEach(([x, y]) => parts.push(`<ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" ${filled}/>`)); p(`M${R - 2} 40 Q${R + 8} 48 ${R + 6} 60`, 'stroke-width="1"'); }

  // --- ears ---
  const ear = f.ears === "big" ? 7 : 4.5;
  const lobe = f.ears === "lobes" ? 64 : 54;
  p(`M${L + 1} 44 C${L - ear} 41 ${L - ear} ${lobe - 2} ${L + 1} ${lobe}`, filled);
  p(`M${R - 1} 44 C${R + ear} 41 ${R + ear} ${lobe - 2} ${R - 1} ${lobe}`, filled);
  if (f.earrings) { c(L - 1, 57, 2, 'fill="none"'); c(R + 1, 57, 2, 'fill="none"'); }

  // --- face ---
  const top = f.hair === "ushnisha" ? 25 : 24;
  p(`M50 ${top} C${50 + w * 1.18} ${top} ${R} 56 ${50 + w * 0.55} 66 Q50 72 ${50 - w * 0.55} 66 C${L} 56 ${50 - w * 1.18} ${top} 50 ${top} Z`, filled);

  // --- eyes and brows ---
  [43, 57].forEach((x, i) => {
    const s = i === 0 ? -1 : 1;
    if (f.eyes === "closed") p(`M${x - 4} 46 Q${x} 48.5 ${x + 4} 46`);
    else { p(`M${x - 4} 46 Q${x} 43 ${x + 4} 46 Q${x} 48 ${x - 4} 46`, 'stroke-width="1.1"'); c(x, 45.7, 1.15, solid); }
    if (f.soft) p(`M${x - 4.5} 45.5 L${x - 5.5} 44.5`, 'stroke-width="0.8"');
    p(`M${x - 5} 41 Q${x} 38.6 ${x + 5} 41`, 'stroke-width="1.5"');
    if (f.brows === "long") p(`M${x + s * 5} 41 Q${x + s * 9} 43 ${x + s * 10} 49`, 'stroke-width="1.1"');
    if (f.age) p(`M${x - 3} 49.5 Q${x} 51 ${x + 3} 49.5`, 'stroke-width="0.7"');
  });
  if (f.age) p("M41 33 Q50 31.5 59 33 M43 36 Q50 35 57 36", 'stroke-width="0.7"');
  if (f.urna) c(50, 39.5, 1.1, solid);

  // --- nose ---
  if (f.nose === "long") p("M50 44 Q48 54 47.5 58 Q50 60 53 58");
  else if (f.nose === "snub") p("M50 48 Q47.5 53 47 55.5 Q50 57.5 53.5 55.5 M46.5 55 Q46 53.5 47.5 53");
  else p("M50 45 Q48.6 53 48 55.5 Q50 57.5 52.5 55.5");

  // --- mouth ---
  p(f.smile ? "M45 62 Q50 65 55 62" : "M45.5 62.5 Q50 63.6 54.5 62.5", 'stroke-width="1.2"');
  if (f.soft) p("M47 64.6 Q50 65.6 53 64.6", 'stroke-width="0.7"');

  // --- beard ---
  const beardShape = (bottom, wide = 0) =>
    `M${L - wide} 50 C${L - wide} ${bottom - 12} ${42} ${bottom} 50 ${bottom} C58 ${bottom} ${R + wide} ${bottom - 12} ${R + wide} 50 C${R - 3} 58 ${57} 64.5 50 65 C43 64.5 ${L + 3} 58 ${L - wide} 50 Z`;
  const beardLines = (bottom) => {
    for (let x = 40; x <= 60; x += 4) p(`M${x} ${66} Q${x + (x < 50 ? -1 : 1)} ${(66 + bottom) / 2} ${x} ${bottom - 4}`, 'stroke-width="0.7"');
  };
  if (f.beard === "full" || f.beard === "bushy" || f.beard === "short") {
    const bottom = f.beard === "bushy" ? 88 : f.beard === "short" ? 75 : 82;
    p(beardShape(bottom, f.beard === "bushy" ? 2 : 0), filled);
    beardLines(bottom);
  }
  if (f.beard === "curly") {
    p(beardShape(80), filled);
    for (let a = 0; a <= 8; a++) { const t = a / 8; const x = L + 2 + t * (R - L - 4); const y = 58 + Math.sin(t * Math.PI) * 20; c(x.toFixed(1), y.toFixed(1), 3, filled); }
  }
  if (f.beard === "long") { p("M44 64.5 C44 80 47 92 50 97 C53 92 56 80 56 64.5 Q50 66.5 44 64.5 Z", filled); p("M48 68 Q48 82 50 93 M52 68 Q52 82 50 93", 'stroke-width="0.7"'); }
  if (f.beard === "longwhite") { p("M37 56 C35 78 44 96 50 101 C56 96 65 78 63 56 C60 62 56 65 50 65.5 C44 65 40 62 37 56 Z", filled); for (let x = 42; x <= 58; x += 4) p(`M${x} 67 Q${x} 82 ${50 + (x - 50) * 0.3} 96`, 'stroke-width="0.6"'); }
  if (f.beard === "stubble") { for (let i = 0; i < 26; i++) { const t = i / 25; const x = L + 4 + t * (R - L - 8); const y = 60 + Math.sin(t * Math.PI) * 7 + (i % 2) * 1.5; c(x.toFixed(1), y.toFixed(1), 0.35, solid); } }

  // --- mustache ---
  if (f.mustache === "full") p("M44 61 Q47 57.6 50 58.6 Q53 57.6 56 61 Q53 59.8 50 60.2 Q47 59.8 44 61 Z", solid);
  if (f.mustache === "small") p("M46.5 60.2 Q50 58.4 53.5 60.2", 'stroke-width="1.6"');
  if (f.mustache === "trim") p("M45.5 60.4 Q50 58.2 54.5 60.4 L54 61.2 Q50 60 46 61.2 Z", solid);
  if (f.mustache === "droop") p("M47.5 59 Q43 62 41.5 71 M52.5 59 Q57 62 58.5 71", 'stroke-width="1.2"');

  // --- hair on top of the head ---
  const cap = (inner = 29) => `M${L} 46 C${L - 2} 28 40 20.5 50 20.5 C60 20.5 ${R + 2} 28 ${R} 46 C${R - 2} 36 60 ${inner} 50 ${inner} C40 ${inner} ${L + 2} 36 ${L} 46 Z`;
  if (f.hair === "short") p(cap(28), hatch);
  if (f.hair === "natural") { p(`M${L - 2} 48 C${L - 8} 20 ${R + 8} 20 ${R + 2} 48 C${R - 1} 36 60 30 50 30 C40 30 ${L + 1} 36 ${L - 2} 48 Z`, filled); for (let i = 0; i < 40; i++) { const a = Math.PI * (1.02 + (i % 20) / 20 * 0.96); const r = 20 + (i < 20 ? 0 : 4); c((50 + Math.cos(a) * r).toFixed(1), (45 + Math.sin(a) * r * 0.9).toFixed(1), 0.6, solid); } }
  if (f.hair === "waves") { p(cap(29), filled); p("M36 34 Q42 28 48 31 Q54 26 60 30 Q64 31 65 36 M38 27 Q46 23 54 24", 'stroke-width="1"'); [[L, 41], [L - 1, 48], [R, 41], [R + 1, 48]].forEach(([x, y]) => c(x, y, 3.6, filled)); }
  if (f.hair === "long") { p(cap(30), filled); p("M38 30 Q45 25 52 27 M48 28 Q56 26 63 32 M36 36 Q40 30 46 30", 'stroke-width="1"'); }
  if (f.hair === "wig") { p(cap(29), filled); p("M38 32 Q46 27 56 26 M40 29 Q48 23 60 25 M45 26 Q54 21 64 29", 'stroke-width="0.8"'); }
  if (f.hair === "mane") p("M36 30 Q44 22 56 22 M40 26 Q50 18 62 22 M34 36 Q38 28 46 27", 'stroke-width="1"');
  if (f.hair === "curly") {
    for (let i = 0; i <= 11; i++) { const a = Math.PI * (1.02 + i / 11 * 0.96); c((50 + Math.cos(a) * 20).toFixed(1), (44 + Math.sin(a) * 21).toFixed(1), 4.2, filled); }
    for (let i = 0; i <= 4; i++) { const a = Math.PI * (1.2 + i / 4 * 0.6); c((50 + Math.cos(a) * 13).toFixed(1), (41 + Math.sin(a) * 14).toFixed(1), 3.6, filled); }
  }
  if (f.hair === "ushnisha") {
    c(50, 18, 6.5, filled);
    for (let row = 0; row < 3; row++) for (let i = 0; i <= 9 - row * 2; i++) {
      const a = Math.PI * (1.06 + i / (9 - row * 2) * 0.88); const r = 19 - row * 5;
      c((50 + Math.cos(a) * r).toFixed(1), (43 + Math.sin(a) * (r + 2)).toFixed(1), 1.7, filled);
    }
    [[47, 16], [53, 16], [50, 20.5], [50, 13.5]].forEach(([x, y]) => c(x, y, 1.7, filled));
  }
  if (f.fringe) {
    p(`M${L + 1} 37 Q${L - 2.5} 44 ${L + 0.5} 51 M${R - 1} 37 Q${R + 2.5} 44 ${R - 0.5} 51`, 'stroke-width="2.2"');
  }
  if (f.hair === "receding") { p(`M${L + 1} 36 Q${L - 2} 44 ${L + 0.5} 51 M${R - 1} 36 Q${R + 2} 44 ${R - 0.5} 51`, 'stroke-width="2.6"'); p("M38 28 Q50 21 62 28 M42 24 Q50 20 58 24", 'stroke-width="0.9"'); }

  // --- hats ---
  if (f.hat === "beret") { p(`M${L - 2} 41 C${L - 4} 24 40 15.5 52 16.5 C66 17.5 ${R + 5} 27 ${R + 2} 41 C62 35 40 35 ${L - 2} 41 Z`, hatch); p(`M${L - 1} 41 L${L - 1} 53 M${R + 1} 41 L${R + 1} 53`, 'stroke-width="2.4"'); }
  if (f.hat === "sikke") { p("M38.5 31 L41 4 Q50 1.5 59 4 L61.5 31 Z", filled); p("M45 5 L44 30 M50 3 L50 30 M55 5 L56 30", 'stroke-width="0.5"'); p("M31 35 C31 23 69 23 69 35 C60 31 40 31 31 35 Z", filled); p("M35 31 L41 26.5 M42 30 L48 25.5 M49 30 L55 25.5 M56 30 L62 26", 'stroke-width="0.8"'); }
  if (f.hat === "scholar") { p("M37 29 L39 15 L61 15 L63 29 Z", hatch); p("M33 31 Q50 26 67 31 M35 15 L65 15", 'stroke-width="1.6"'); }

  // --- glasses ---
  if (f.glasses) { c(43, 46, 5.6, 'fill="none" stroke-width="1.1"'); c(57, 46, 5.6, 'fill="none" stroke-width="1.1"'); p(`M48.6 45.5 Q50 44 51.4 45.5 M37.4 45 L${L + 1} 44 M62.6 45 L${R - 1} 44`, 'stroke-width="1"'); }

  return `<svg class="portrait" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="Sketch of ${id.replace(/_/g, " ")}">
    <defs>
      <pattern id="h${u}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="2.6" height="2.6" fill="${PAPER}"/><line x1="0" y1="0" x2="0" y2="2.6" stroke="${INK}" stroke-width="0.9"/></pattern>
      <filter id="s${u}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="${u % 9}"/><feDisplacementMap in="SourceGraphic" scale="1.4"/></filter>
      <clipPath id="c${u}"><circle cx="50" cy="50" r="49"/></clipPath>
    </defs>
    <circle cx="50" cy="50" r="49" fill="#efe7da"/>
    <g clip-path="url(#c${u})"><g filter="url(#s${u})" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none">${parts.join("")}</g></g>
    <circle cx="50" cy="50" r="49" fill="none" stroke="#d8ccb8" stroke-width="1.2"/>
  </svg>`;
}

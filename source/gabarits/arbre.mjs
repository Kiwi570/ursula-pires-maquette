/* L'arbre du moment de l'accueil : dessin dans un repère 800 × 3000 (sol à y = 1500).
   - canopee() : feuillage, branches et tronc, figés : écrits dans assets/images/arbre.svg (outils/arbre.mjs), affichés en image.
   - RACINES : les cinq racines et leurs radicelles, dans la page (elles se tracent au défilement).
   - REPERES : où poser les étiquettes (symptômes dans les feuilles, terrains au bout des racines), en unités du repère. */

export const L = 800, H = 2780, SOL = 1500;

/* Générateur pseudo-aléatoire à graine : le dessin est identique à chaque génération. */
function alea(graine) {
  let s = graine >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const r1 = (n) => Math.round(n * 10) / 10;

/* Point et tangente sur une courbe de Bézier cubique. */
function bez(p, t) {
  const u = 1 - t;
  const x = u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6];
  const y = u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7];
  const dx = 3 * u * u * (p[2] - p[0]) + 6 * u * t * (p[4] - p[2]) + 3 * t * t * (p[6] - p[4]);
  const dy = 3 * u * u * (p[3] - p[1]) + 6 * u * t * (p[5] - p[3]) + 3 * t * t * (p[7] - p[5]);
  return { x, y, a: Math.atan2(dy, dx) };
}
const chemin = (p) => `M${r1(p[0])},${r1(p[1])} C${r1(p[2])},${r1(p[3])} ${r1(p[4])},${r1(p[5])} ${r1(p[6])},${r1(p[7])}`;

/* Branche : départ (x, y), angle (radians, 0 = droite, -π/2 = haut), longueur, courbure. */
function branche(x, y, a, lg, courbe) {
  const ex = x + Math.cos(a) * lg, ey = y + Math.sin(a) * lg;
  const n = a + Math.PI / 2;
  const c1x = x + Math.cos(a) * lg * 0.33 + Math.cos(n) * courbe, c1y = y + Math.sin(a) * lg * 0.33 + Math.sin(n) * courbe;
  const c2x = x + Math.cos(a) * lg * 0.7 + Math.cos(n) * courbe * 0.6, c2y = y + Math.sin(a) * lg * 0.7 + Math.sin(n) * courbe * 0.6;
  return [x, y, c1x, c1y, c2x, c2y, ex, ey];
}

export function canopee() {
  const rnd = alea(20261203);
  const traits = { tronc: [], b1: [], b2: [], b3: [] };
  const feuilles = [];
  const FOURCHE = { x: 404, y: 1080 };
  /* Tronc : du sol à la fourche, légèrement sinueux. */
  traits.tronc.push([400, SOL + 6, 394, 1370, 416, 1220, FOURCHE.x, FOURCHE.y]);
  /* Branches maîtresses : angles en éventail vers le haut. */
  const maitresses = [-2.45, -2.08, -1.7, -1.36, -1.0, -0.66].map((a, i) => ({ a: a + (rnd() - 0.5) * 0.1, lg: [380, 620, 790, 730, 580, 370][i] }));
  const ajouterFeuille = (x, y, a, taille) => {
    feuilles.push({ x, y, a: a + (rnd() - 0.5) * 1.4, s: taille * (0.75 + rnd() * 0.5), ton: rnd() });
  };
  maitresses.forEach((m) => {
    const p = branche(FOURCHE.x + (rnd() - 0.5) * 10, FOURCHE.y, m.a, m.lg, (rnd() - 0.5) * 90);
    traits.b1.push(p);
    /* Secondaires le long de la maîtresse. */
    const ns = 4 + Math.floor(rnd() * 2);
    for (let i = 0; i < ns; i++) {
      const t = 0.3 + (i / ns) * 0.62 + rnd() * 0.05;
      const o = bez(p, t);
      const cote = i % 2 ? 1 : -1;
      const a2 = o.a + cote * (0.45 + rnd() * 0.35);
      const lg2 = m.lg * (0.34 + rnd() * 0.18);
      const q = branche(o.x, o.y, a2, lg2, cote * 22);
      traits.b2.push(q);
      /* Brindilles et feuilles. */
      for (let k = 0; k < 3; k++) {
        const tk = 0.45 + k * 0.25;
        const ok = bez(q, Math.min(tk, 0.98));
        const a3 = ok.a + (k % 2 ? 0.7 : -0.7) + (rnd() - 0.5) * 0.4;
        const lg3 = 40 + rnd() * 45;
        const w = branche(ok.x, ok.y, a3, lg3, (rnd() - 0.5) * 16);
        traits.b3.push(w);
        for (let f = 0; f < 5; f++) { const of = bez(w, 0.25 + f * 0.18); ajouterFeuille(of.x, of.y, of.a + (f % 2 ? 0.8 : -0.8), 32); }
      }
      const bout = bez(q, 1);
      for (let f = 0; f < 5; f++) ajouterFeuille(bout.x + (rnd() - 0.5) * 30, bout.y + (rnd() - 0.5) * 30, bout.a, 34);
    }
    const bout = bez(p, 1);
    for (let f = 0; f < 8; f++) ajouterFeuille(bout.x + (rnd() - 0.5) * 50, bout.y + (rnd() - 0.5) * 50, bout.a, 36);
    for (let f = 0; f < 6; f++) { const o = bez(p, 0.45 + f * 0.09); ajouterFeuille(o.x, o.y, o.a + (f % 2 ? 1 : -1), 30); }
  });
  /* Feuille : amande, tige à l'origine. */
  const FEUILLE = 'M0,0 C6,-7 17,-8 26,0 C17,8 6,7 0,0 Z';
  const couleur = (t) => (t < 0.06 ? '#B9803A' : t < 0.4 ? '#3F6B4E' : t < 0.75 ? '#5E8A66' : '#2F5A40');
  const op = (t) => (0.62 + (t * 7 % 1) * 0.33).toFixed(2);
  const herbe = [];
  const rh = alea(7);
  for (let x = 8; x < L; x += 9 + rh() * 10) {
    const h = 10 + rh() * 26, pente = (rh() - 0.5) * 12;
    herbe.push(`M${r1(x)},${SOL + 2} q${r1(pente * 0.4)},${r1(-h * 0.6)} ${r1(pente)},${r1(-h)}`);
  }
  const trait = (liste, w, c) => liste.map((p) => `<path d="${chemin(p)}" stroke="${c}" stroke-width="${w}" vector-effect="non-scaling-stroke"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${H}" preserveAspectRatio="none" width="${L}" height="${H}">
<g fill="none" stroke-linecap="round">
${trait(traits.tronc, 9, '#2B2620')}
${trait(traits.b1, 4.2, '#2B2620')}${trait(traits.b2, 2.4, '#2B2620')}${trait(traits.b3, 1.2, '#3A342C')}
<path d="${herbe.join(' ')}" stroke="#3F6B4E" stroke-width="1.3" vector-effect="non-scaling-stroke"/>
</g>
<g>${feuilles.map((f) => `<path d="${FEUILLE}" fill="${couleur(f.ton)}" fill-opacity="${op(f.ton)}" transform="translate(${r1(f.x)} ${r1(f.y)}) rotate(${r1(f.a * 57.2958)}) scale(${(f.s / 26).toFixed(2)})"/>`).join('')}</g>
</svg>`;
}

/* Racines : cinq maîtresses (une par terrain) et leurs radicelles. */
export const RACINES = [
  { cle: 'alimentation', d: [398, 1502, 360, 1560, 250, 1600, 190, 1700], d2: [190, 1700, 150, 1770, 112, 1860, 98, 1975], bout: [98, 1975], ancre: 'gauche' },
  { cle: 'sommeil', d: [399, 1505, 372, 1620, 322, 1750, 292, 1900], d2: [292, 1900, 272, 2050, 248, 2200, 238, 2320], bout: [238, 2320], ancre: 'gauche' },
  { cle: 'stress', d: [400, 1500, 404, 1700, 392, 1950, 398, 2200], d2: [398, 2200, 402, 2350, 398, 2440, 400, 2500], bout: [400, 2500], ancre: 'centre' },
  { cle: 'emotions', d: [401, 1505, 430, 1630, 488, 1750, 518, 1900], d2: [518, 1900, 546, 2050, 573, 2180, 583, 2290], bout: [583, 2290], ancre: 'droite' },
  { cle: 'histoire', d: [402, 1502, 440, 1560, 560, 1600, 620, 1700], d2: [620, 1700, 665, 1780, 700, 1860, 712, 1960], bout: [712, 1960], ancre: 'droite' },
];

export function radicelles() {
  const rnd = alea(91);
  const out = [];
  RACINES.forEach((r, i) => {
    [r.d, r.d2].forEach((seg, j) => {
      for (let k = 0; k < 3; k++) {
        const t = 0.25 + k * 0.28 + rnd() * 0.08;
        const o = bez(seg, t);
        const cote = (k + j + i) % 2 ? 1 : -1;
        const a = o.a + cote * (0.55 + rnd() * 0.5);
        const lg = 45 + rnd() * 70;
        out.push({ racine: i, debut: (j * 0.5) + t * 0.5, d: chemin(branche(o.x, o.y, a, lg, cote * 14)) });
      }
    });
  });
  return out;
}
export const cheminRacine = (r) => `${chemin(r.d)} ${chemin(r.d2).replace(/^M[^C]+/, '')}`;

/* Étiquettes des symptômes, dans le feuillage (unités du repère). */
export const FEUILLES = [
  { cle: 'ballonnements', x: 190, y: 660 },
  { cle: 'fatigue', x: 610, y: 560 },
  { cle: 'digestion', x: 360, y: 410 },
  { cle: 'fringales', x: 590, y: 880 },
  { cle: 'transit', x: 225, y: 960 },
];

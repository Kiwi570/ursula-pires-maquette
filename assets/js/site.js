/* Ursula Pires — effets propres au projet. Le socle gère l'ouverture, le voile, l'en-tête, le menu,
   les boucles, les formulaires simulés et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan : « arbre » (le moment de l'accueil) et « prix-seance » (barres des packs, page Consultations). */
import { demarrer, versObjet, boucle } from './socle/index.js?v=2';
import { initPanier } from './panier.js?v=2';
import { initRendezVous } from './rendez-vous.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- Le moment : l'arbre, des feuilles aux racines ----------
   Le cadre reste collé à l'écran ; la colonne (300 svh) monte doucement pendant que l'on défile (430 svh de section) :
   on descend du feuillage (symptômes) au sol (la devise), puis sous la surface, où les racines se tracent jusqu'aux
   cinq terrains du bilan. Mesures prises au rafraîchissement seulement ; le défilement ne lit aucune position. */
function arbre() {
  const s = document.querySelector('.arbre[data-moment]');
  if (!s || !gsap || !ST) return;
  const cadre = s.querySelector('.arbre-cadre');
  const col = s.querySelector('.arbre-colonne');
  const racines = [...s.querySelectorAll('.racine')];
  const radicelles = [...s.querySelectorAll('.radicelle')].map((el) => ({ el, r: +el.dataset.racine, d: +el.dataset.debut }));
  const terrains = [...s.querySelectorAll('.terrain')];
  const H = 2780, SOL = 1500;
  const bouts = [1975, 2320, 2500, 2290, 1960];
  let colH = 1, cadreH = 1, course = 0;
  const poser = gsap.quickSetter(col, 'y', 'px');
  const traces = racines.map(() => -1);
  const allumes = terrains.map(() => false);
  const mesurer = () => { colH = col.offsetHeight; cadreH = cadre.offsetHeight; course = Math.max(0, colH - cadreH); };
  const doux = gsap.parseEase('sine.inOut');
  function rendre(p) {
    const q = borne((p - 0.03) / 0.9);
    const y = course * doux(q);
    poser(-y);
    /* Bas de l'écran, en unités du dessin : les racines se tracent un peu avant d'atteindre le bas de l'écran. */
    const bas = ((y + cadreH * 0.82) / colH) * H;
    racines.forEach((el, i) => {
      const f = borne((bas - SOL) / (bouts[i] - SOL));
      const v = +(1 - f).toFixed(3);
      if (v !== traces[i]) { traces[i] = v; el.style.setProperty('--trace', v); }
      const allume = f > 0.985;
      if (allume !== allumes[i]) { allumes[i] = allume; terrains[i].classList.toggle('allume', allume); }
    });
    radicelles.forEach((o) => {
      const f = borne((bas - SOL) / (bouts[o.r] - SOL));
      o.el.style.setProperty('--trace', +(1 - borne((f - o.d) / 0.2)).toFixed(3));
    });
  }
  mesurer();
  const etat = { p: 0 };
  gsap.to(etat, {
    p: 1, ease: 'none',
    scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefresh: () => { mesurer(); rendre(etat.p); } },
    onUpdate: () => rendre(etat.p),
  });
  rendre(0);
}

/* ---------- Barres du prix par séance (page Consultations) ---------- */
function prixSeance() {
  const g = document.querySelector('[data-effet="prix-seance"]');
  if (!g || !gsap || !ST) return;
  const barres = g.querySelectorAll('.barre-remplie');
  gsap.fromTo(barres, { scaleX: 0 }, {
    scaleX: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12,
    scrollTrigger: { trigger: g, start: 'top 80%', toggleActions: 'play none none none' },
  });
}


/* ---------- v2 : petites animations propres au métier ---------- */
const enFinal = () => document.documentElement.classList.contains('secours') || document.documentElement.dataset.arrivee === 'retour';
/* Une seule fois, quand la section entre dans l'écran (déclencheur gardé, drapeau plutôt que once). */
function uneFois(declencheur, depart, jouer) {
  if (!declencheur || !ST) return;
  let fait = false;
  ST.create({ trigger: declencheur, start: depart, onEnter: () => { if (fait) return; fait = true; jouer(); } });
}

/* Feuilles qui tombent doucement dans l'ouverture : temps écoulé, seulement quand l'ouverture est à l'écran. */
function feuilles() {
  const hero = document.querySelector('.hero');
  const liste = [...document.querySelectorAll('.feuille-vol')];
  if (!hero || !liste.length) return;
  let H = 1;
  const mesurer = () => { H = hero.offsetHeight || 1; };
  mesurer();
  window.addEventListener('resize', mesurer, { passive: true });
  const f = liste.map((el, i) => ({ el, y0: (parseFloat(el.style.getPropertyValue('--y')) || 0) / 100, vy: 16 + (i % 4) * 6, amp: 10 + (i % 3) * 8, fr: 0.5 + (i % 5) * 0.12, ph: i * 1.7, r0: parseFloat(el.style.getPropertyValue('--r')) || 0, vr: (i % 2 ? 1 : -1) * (14 + i * 3) }));
  boucle(hero, (dt, t) => {
    f.forEach((o) => {
      const base = o.y0 * H;
      const y = ((base + t * o.vy) % (H + 40)) - 20 - base;
      const x = Math.sin(t * o.fr + o.ph) * o.amp;
      o.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(o.r0 + Math.sin(t * o.fr + o.ph) * 35 + t * o.vr * 0.2).toFixed(1)}deg)`;
    });
  });
}

/* Les cinq terrains du bilan s'allument l'un après l'autre. */
function terrains() {
  const li = [...document.querySelectorAll('.bilan-terrains li')];
  if (!li.length) return;
  if (enFinal()) { li.forEach((x) => x.classList.add('allume')); return; }
  uneFois(document.querySelector('.bilan'), 'top 55%', () => li.forEach((x, i) => gsap.delayedCall(0.15 + i * 0.22, () => x.classList.add('allume'))));
}

/* Deux rives : le trait se tire de la France à Agadir et un point le parcourt, au défilement. */
function rives() {
  const bloc = document.querySelector('.rives');
  if (!bloc || !ST) return;
  const ligne = bloc.querySelector('.rives-ligne');
  const mobile = bloc.querySelector('.rives-mobile');
  const L = ligne.getTotalLength();
  const points = Array.from({ length: 61 }, (_, i) => { const p = ligne.getPointAtLength((L * i) / 60); return [p.x, p.y]; });
  const poser = (p) => {
    ligne.style.setProperty('--trace', (1 - p).toFixed(3));
    const k = Math.round(p * 60), [x, y] = points[k];
    mobile.setAttribute('cx', x.toFixed(1)); mobile.setAttribute('cy', y.toFixed(1));
  };
  if (enFinal()) { poser(1); return; }
  poser(0);
  ST.create({ trigger: bloc, start: 'top 88%', end: 'bottom 40%', scrub: 0.5, onUpdate: (s) => poser(s.progress) });
}

/* La signature s'écrit, de gauche à droite. */
function signature() {
  const img = document.querySelector('.qui-signature');
  if (!img || enFinal()) return;
  uneFois(document.querySelector('.qui'), 'top 35%', () => gsap.fromTo(img, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power1.inOut', delay: 0.4 }));
}

/* Témoignages : le filet se tire, le guillemet bascule, le texte arrive. */
function guillemets() {
  const li = [...document.querySelectorAll('.temoin')];
  if (!li.length || enFinal()) return;
  uneFois(document.querySelector('.temoignages'), 'top 70%', () => {
    const tl = gsap.timeline();
    tl.fromTo(li, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.14, ease: 'power2.out' }, 0)
      .fromTo(li.map((x) => x.querySelector('.temoin-filet')), { scaleX: 0 }, { scaleX: 1, duration: 0.8, stagger: 0.14, ease: 'power3.out' }, 0.1)
      .fromTo(li.map((x) => x.querySelector('.guillemet')), { opacity: 0, scale: 0.3, rotation: -25 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.7, stagger: 0.14, ease: 'back.out(2.2)' }, 0.25);
  });
}

/* Étagère : les livres tombent sur le rayon et rebondissent. */
function etagere() {
  const li = [...document.querySelectorAll('.livres .livre')];
  if (!li.length || enFinal()) return;
  uneFois(document.querySelector('.etagere'), 'top 65%', () => gsap.fromTo(li, { opacity: 0, y: -80, rotation: (i) => [-8, 6, -4][i % 3] }, { opacity: 1, y: 0, rotation: 0, duration: 0.9, stagger: 0.12, ease: 'bounce.out' }));
}

/* Appel final : la pousse sort au-dessus du titre (transitions CSS : GSAP décale l'origine des formes SVG mises à l'échelle). */
function pousseFin() {
  const svg = document.querySelector('.fin-pousse');
  if (!svg || enFinal()) return;
  uneFois(document.querySelector('.fin'), 'top 60%', () => svg.classList.add('pousse-ok'));
}

/* Consultations : chaque soin arrive avec son filet, à mesure qu'on descend. */
function soins() {
  const liste = [...document.querySelectorAll('.soin')];
  if (!liste.length || enFinal()) return;
  /* Le déclencheur est le soin, qui ne bouge pas : ce sont ses enfants qui montent (sinon sa position est mesurée décalée). */
  liste.forEach((el) => uneFois(el, 'top 90%', () => {
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out' });
    gsap.fromTo([...el.children].filter((x) => !x.classList.contains('soin-filet')), { y: 18 }, { y: 0, duration: 0.6, ease: 'power2.out' });
    gsap.fromTo(el.querySelector('.soin-filet'), { scaleX: 0 }, { scaleX: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' });
  }));
}

/* Contact : une onde part d'Agadir, en boucle, seulement à l'écran. */
function agadir() {
  const onde = document.querySelector('.agadir-onde');
  if (!onde) return;
  boucle(onde.closest('svg'), (dt, t) => {
    const p = (t % 2.4) / 2.4;
    onde.style.transform = `scale(${(1 + p * 1.6).toFixed(3)})`;
    onde.style.opacity = (0.8 * (1 - p)).toFixed(3);
  });
}

/* ---------- Ouvertures des pages : mêmes gestes à l'intro et à l'arrivée par le voile ---------- */
function ouverturePage(tl, t) {
  const q = (s) => document.querySelector(s);
  if (q('.hero-ligne')) {
    tl.fromTo('.hero-ligne', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, t)
      .fromTo('.hero-anime', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }, t + 0.1);
  }
  if (q('.ouv-bandeau')) {
    tl.fromTo('.ouv-bandeau', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, t)
      .fromTo('.ouv-prix > li', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out' }, t + 0.35);
  }
  if (q('.ouv-zoom')) {
    tl.fromTo('.ouv-zoom img', { scale: 1.14 }, { scale: 1, duration: 1.1, ease: 'power3.out' }, t - 0.2);
  }
  if (q('.ouv-livres')) {
    tl.fromTo('.ouv-livres > li', { y: -46, rotation: (i) => [-6, 4, -3, 5][i % 4], opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.6, stagger: 0.09, ease: 'back.out(1.4)' }, t);
  }
  if (q('.ouv-porte')) {
    tl.fromTo('.ouv-porte', { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, t - 0.1);
  }
  if (q('.ouv-texte')) {
    tl.fromTo('.ouv-texte', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: 'power2.out' }, t);
  }
  return tl;
}
const ELEMENTS_OUVERTURE = '.hero-ligne, .hero-anime, .ouv-bandeau, .ouv-prix > li, .ouv-zoom img, .ouv-livres > li, .ouv-porte, .ouv-texte';

demarrer({
  preparer() {
    if (gsap) gsap.set('.pousse-graine', { transformOrigin: '50% 50%' });
    arbre();
    prixSeance();
    feuilles();
    terrains();
    rives();
    signature();
    guillemets();
    etagere();
    pousseFin();
    soins();
    agadir();
    initPanier();
    initRendezVous();
  },
  /* Intro (< 3 s) : la graine dans la terre ; une racine descend, une pousse monte, la signature apparaît ;
     puis la graine glisse jusqu'à l'objet d'ouverture de la page, qui s'ouvre en cercle. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.fromTo('.pousse-racine', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power1.inOut' }, 0.05)
      .fromTo('.pousse-tige', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: 'power1.out' }, 0.3)
      .call(() => document.querySelector('.ouverture-panneau')?.classList.add('feuilles-ok'), null, 0.62)
      .fromTo('.ouverture-signature, .ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, 0.55)
      .to('.pousse-tige, .pousse-racine, .pousse-feuille, .ouverture-signature, .ouverture-ligne', { opacity: 0, duration: 0.22 }, 1.08);
    versObjet(tl, { a: 1.15, duree: 0.45, ouverture: 0.75 });
    ouverturePage(tl, 1.62);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(ELEMENTS_OUVERTURE, { clearProps: 'transform,opacity,clipPath' });
  },
  arrivee() {
    if (!gsap) return;
    ouverturePage(gsap.timeline({ delay: 0.12 }), 0);
  },
});

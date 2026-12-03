/* Ursula Pires — effets propres au projet. Le socle gère l'ouverture, le voile, l'en-tête, le menu,
   les boucles, les formulaires simulés et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan : « arbre » (le moment de l'accueil) et « prix-seance » (barres des packs, page Consultations). */
import { demarrer, versObjet } from './socle/index.js?v=1';
import { initPanier } from './panier.js?v=1';
import { initRendezVous } from './rendez-vous.js?v=1';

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
      .fromTo('.pousse-feuille', { scale: 0 }, { scale: 1, duration: 0.4, stagger: 0.08, ease: 'back.out(2)' }, 0.62)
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

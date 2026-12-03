/* Accueil — direction « Sous la surface ». Plan : ouverture (la question, le portrait) · l'arbre (moment) ·
   le bilan · deux façons de consulter · packs · qui suis-je · témoignages · ressources · questions · appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { RACINES, FEUILLES, radicelles, cheminRacine, L, H } from '../gabarits/arbre.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ursula-portrait-960.webp' };

/* Feuilles qui tombent doucement dans l'ouverture : position de départ (%), taille, angle, couleur ; m : seulement sur grand écran. */
const FEUILLES_VOL = [
  { x: 46, y: 8, s: 1, r: 20, c: '#3F6B4E' }, { x: 58, y: 30, s: .75, r: -30, c: '#5E8A66' }, { x: 8, y: 14, s: .8, r: 50, c: '#B9803A', m: 1 },
  { x: 52, y: 62, s: .9, r: -10, c: '#3F6B4E', m: 1 }, { x: 92, y: 18, s: .7, r: 70, c: '#5E8A66' }, { x: 36, y: 88, s: .65, r: 15, c: '#B9803A', m: 1 },
  { x: 74, y: 84, s: .85, r: -55, c: '#2F5A40' },
];
const pc = (v, total) => `${((v / total) * 100).toFixed(2)}%`;

export default (c) => {
  const o = c.donnees.offre;
  const fil = radicelles();
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-feuilles" aria-hidden="true" data-audit-ignorer>
    ${FEUILLES_VOL.map((f) => html`<span class="feuille-vol${f.m ? ' feuille-vol--large' : ''}" data-effet="feuilles" data-audit-ignorer style="--x:${f.x}%;--y:${f.y}%;--s:${f.s};--r:${f.r}deg;--c:${f.c}"></span>`)}
  </div>
  <div class="hero-texte">
    <p class="surtitre hero-anime" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <p class="hero-symptomes hero-anime masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.symptomes')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span> <span class="hero-ligne">${c.t('accueil.hero.titre2a')} <em>${c.t('accueil.hero.titre2b')}</em>&#8239;${c.t('accueil.hero.titre2c')}</span></h1>
    <p class="hero-intro hero-anime masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions hero-anime" data-anime="gsap">
      ${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <p class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'ursula-portrait', alt: c.s('accueil.hero.alt'), cadrage: '50% 30%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 70vw, 34vw', attrs: 'data-iris-centre' })}
</section>

<section class="arbre" id="arbre" data-moment data-scene aria-label="${c.s('accueil.arbre.region')}">
  <div class="arbre-cadre" data-collant>
    <div class="arbre-colonne" data-effet="arbre">
      <div class="arbre-air" aria-hidden="true"></div>
      <div class="arbre-terre" aria-hidden="true"></div>
      <div class="arbre-voie">
        <img class="arbre-dessin" src="/assets/images/arbre.svg" alt="" width="${L}" height="${H}" loading="eager" decoding="async">
        <svg class="arbre-racines" viewBox="0 0 ${L} ${H}" preserveAspectRatio="none" aria-hidden="true" data-visuel>
          ${brut(fil.map((f) => `<path class="radicelle" data-racine="${f.racine}" data-debut="${f.debut.toFixed(2)}" d="${f.d}" pathLength="1" vector-effect="non-scaling-stroke"/>`).join(''))}
          ${brut(RACINES.map((r, i) => `<path class="racine" data-racine="${i}" d="${cheminRacine(r)}" pathLength="1" vector-effect="non-scaling-stroke"/>`).join(''))}
        </svg>
        <ul class="arbre-feuilles" data-anime="cascade">
          ${FEUILLES.map((f) => html`<li class="feuille" style="--x:${pc(f.x, L)};--y:${pc(f.y, H)}">${c.t(`accueil.arbre.${f.cle}`)}</li>`)}
        </ul>
        <ul class="arbre-terrains">
          ${RACINES.map((r, i) => html`<li class="terrain terrain--${r.ancre} terrain--${r.cle}" data-terrain="${i}" style="--x:${pc(r.bout[0], L)};--y:${pc(r.bout[1], H)}"><span class="terrain-texte"><strong>${c.t(`accueil.arbre.${r.cle}`)}</strong> <span>${c.t(`accueil.arbre.${r.cle}Texte`)}</span></span></li>`)}
        </ul>
      </div>
      <div class="arbre-texte arbre-texte--voit">
        <h2 data-anime="lignes">${c.t('accueil.arbre.titreVoit')}</h2>
        <p data-anime>${c.t('accueil.arbre.texteVoit')}</p>
      </div>
      <figure class="arbre-devise">
        <blockquote><p>${c.t('accueil.arbre.devise')}</p></blockquote>
        <figcaption>${c.t('accueil.arbre.devisePar')}</figcaption>
      </figure>
      <div class="arbre-texte arbre-texte--cherche">
        <h2>${c.t('accueil.arbre.titreCherche')}</h2>
        <p>${c.t('accueil.arbre.texteCherche')}</p>
      </div>
    </div>
  </div>
</section>

<section class="bilan sombre" id="bilan">
  <div class="conteneur bilan-grille">
    <div class="bilan-tete">
      <h2 data-anime="lignes">${c.t('accueil.bilan.titre')}</h2>
      <p data-anime>${c.t('accueil.bilan.texte')}</p>
      <ul class="bilan-terrains">
        ${RACINES.map((r) => html`<li data-effet="terrains"><span class="terrain-point" aria-hidden="true"></span>${c.t(`accueil.arbre.${r.cle}`)}</li>`)}
      </ul>
    </div>
    <ul class="bilan-offres" data-anime="cascade">
      <li class="offre">
        <p class="offre-lieu">${c.t('accueil.bilan.visioLieu')}</p>
        <h3>${c.t('accueil.bilan.visioNom')}</h3>
        <p class="offre-detail">${c.t('accueil.bilan.visioDetail')}</p>
        <p class="offre-prix" data-prix>${c.t('accueil.bilan.visioPrix')}</p>
      </li>
      <li class="offre">
        <p class="offre-lieu">${c.t('accueil.bilan.cabinetLieu')}</p>
        <h3>${c.t('accueil.bilan.cabinetNom')}</h3>
        <p class="offre-detail">${c.t('accueil.bilan.cabinetDetail')}</p>
        <p class="offre-prix" data-prix>${c.t('accueil.bilan.cabinetPrix')}</p>
      </li>
    </ul>
    <div class="bilan-action" data-anime>
      ${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton bouton--clair', texte: c.t('accueil.bilan.action'), attrs: 'data-survol="magnetique"' })}
      <p>${c.t('accueil.bilan.info')}</p>
    </div>
  </div>
</section>

<section class="consulter" id="consulter">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('accueil.consulter.titre')}</h2>
      <p data-anime>${c.t('accueil.consulter.texte')}</p>
    </div>
    <div class="rives">
      <p class="rive rive--france">${c.t('accueil.consulter.riveFrance')}</p>
      <svg class="rives-trace" viewBox="0 0 1000 120" aria-hidden="true" data-visuel>
        <path class="rives-pointilles" d="M30 100 C 280 -10, 720 -10, 970 100"/>
        <path class="rives-ligne" d="M30 100 C 280 -10, 720 -10, 970 100" pathLength="1" data-effet="deux-rives"/>
        <circle class="rives-bout" cx="30" cy="100" r="7"/><circle class="rives-bout" cx="970" cy="100" r="7"/>
        <circle class="rives-mobile" cx="30" cy="100" r="9" data-effet="deux-rives"/>
      </svg>
      <p class="rive rive--agadir">${c.t('accueil.consulter.riveAgadir')}</p>
    </div>
    <div class="consulter-grille">
      <article class="voie-carte">
        ${c.media({ nom: 'grok/visio-table', alt: c.s('accueil.consulter.visioAlt'), classe: 'voie-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-anime="rideau"' })}
        <div class="voie-corps">
          <h3>${c.t('accueil.consulter.visioTitre')}</h3>
          <p>${c.t('accueil.consulter.visioTexte')}</p>
          <ul class="tarifs">
            ${o.visio.map((v) => html`<li><span>${v.nom} <small>${v.duree}</small></span><b data-prix>${v.prix}</b></li>`)}
          </ul>
          ${c.lien('consultations', { ancre: 'visio', classe: 'lien-fleche', texte: c.t('accueil.consulter.visioLien') })}
        </div>
      </article>
      <article class="voie-carte">
        ${c.media({ nom: 'grok/villa-patio', alt: c.s('accueil.consulter.cabinetAlt'), classe: 'voie-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-anime="rideau"' })}
        <div class="voie-corps">
          <h3>${c.t('accueil.consulter.cabinetTitre')}</h3>
          <p>${c.t('accueil.consulter.cabinetTexte')}</p>
          <ul class="tarifs">
            ${o.cabinet.slice(0, 4).map((v) => html`<li><span>${v.nom}</span><b data-prix>${v.prix}</b></li>`)}
          </ul>
          ${c.lien('consultations', { ancre: 'cabinet', classe: 'lien-fleche', texte: c.t('accueil.consulter.cabinetLien') })}
        </div>
      </article>
    </div>
  </div>
</section>

<section class="packs" id="packs">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <h2 data-anime="lignes">${c.t('accueil.packs.titre')}</h2>
      <p data-anime>${c.t('accueil.packs.texte')}</p>
    </div>
    <ul class="packs-grille" data-anime="cascade">
      ${o.packs.map((p) => html`<li class="pack${p.badge ? ' pack--choisi' : ''}">
        ${p.badge ? html`<p class="pack-badge">${p.badge}</p>` : ''}
        <h3>${p.nom}</h3>
        <p class="pack-duree">${p.duree}</p>
        <p class="pack-prix" data-prix>${p.prix}&nbsp;€</p>
        <p class="pack-seance"><b>${p.parSeance}&nbsp;€</b> ${c.t('commun.parSeance')} · ${c.t('commun.auLieuDe')}</p>
        <p class="pack-pour">${p.pour}${p.plus ? html` ${p.plus}.` : ''}</p>
        ${c.lien('contact', { ancre: 'rendez-vous', params: `type=pack&pack=${p.id}`, classe: 'bouton bouton--contour', texte: c.t('consultations.packs.choisir') })}
      </li>`)}
    </ul>
  </div>
</section>

<section class="qui" id="qui">
  <div class="conteneur qui-grille">
    ${c.media({ nom: 'ursula-cabinet', alt: c.s('accueil.qui.alt'), cadrage: '32% 35%', classe: 'qui-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <div class="qui-texte">
      <p class="surtitre">${c.t('accueil.qui.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.qui.titre')}</h2>
      <p data-anime>${c.t('accueil.qui.texte')}</p>
      <ul class="chiffres qui-chiffres" data-anime="cascade">
        <li><b>5+</b><span>${c.t('accueil.qui.c1')}</span></li>
        <li><b><span data-compteur="25">25</span></b><span>${c.t('accueil.qui.c2')}</span></li>
        <li><b><span data-compteur="3">3</span></b><span>${c.t('accueil.qui.c3')}</span></li>
      </ul>
      <blockquote class="qui-citation" data-anime><p>${c.t('accueil.qui.citation')}</p></blockquote>
      <div class="qui-pied">
        <img class="qui-signature" src="/assets/images/logo-signature.png" alt="${c.s('accueil.hero.signature')}" width="249" height="252" loading="lazy" data-effet="signature">
        ${c.lien('a-propos', { classe: 'lien-fleche', texte: c.t('accueil.qui.lien') })}
      </div>
    </div>
  </div>
</section>

<section class="temoignages" id="temoignages">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <h2 data-anime="lignes">${c.t('accueil.temoignages.titre')}</h2>
      <p data-anime>${c.t('accueil.temoignages.texte')}</p>
    </div>
    <ul class="temoins">
      ${c.donnees.temoignages.map((t) => html`<li class="temoin"><span class="temoin-filet" aria-hidden="true"></span><svg class="guillemet" viewBox="0 0 48 36" aria-hidden="true" data-visuel data-effet="guillemets"><path d="M4 34c0-12 4-22 16-30l3 4c-6 5-8 10-8 14h6v12zM27 34c0-12 4-22 16-30l3 4c-6 5-8 10-8 14h6v12z"/></svg><blockquote><p>«&nbsp;${t.texte}&nbsp;»</p></blockquote><p class="temoin-nom">${t.nom}</p></li>`)}
    </ul>
  </div>
</section>

<section class="etagere" id="ressources">
  <div class="conteneur etagere-grille">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('accueil.ressources.titre')}</h2>
      <p data-anime>${c.t('accueil.ressources.texte')}</p>
      ${c.lien('ressources', { classe: 'lien-fleche', texte: c.t('accueil.ressources.lien') })}
    </div>
    <ul class="livres">
      ${c.donnees.produits.filter((p) => p.image && p.id !== 'portrait-livre').map((p) => html`<li class="livre" data-effet="etagere">
        <a href="${c.url('ressources', p.id)}" data-libelle="${c.libelle('ressources')}" class="livre-lien" aria-label="${p.court} : ${p.prix} €">
          <span class="livre-objet" data-survol="incline" data-survol-force="6">${c.media({ nom: p.image, alt: '', classe: 'livre-couv', ratio: p.ratio, sizes: '(max-width: 760px) 40vw, 18vw' })}</span>
          <span class="livre-nom">${p.court}</span>
          <span class="livre-prix" data-prix>${p.prix}&nbsp;€</span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="faq" id="questions">
  <div class="conteneur faq-grille">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('accueil.faq.titre')}</h2>
      <p class="faq-medecin" data-anime>${c.t('commun.medecin')}</p>
    </div>
    <div class="faq-liste">
      ${c.donnees.faq.map((f) => html`<details class="faq-item" id="faq-${f.id}"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
    </div>
  </div>
</section>

<section class="fin sombre" id="appel">
  ${c.media({ nom: 'grok/infusion-aube', alt: c.s('accueil.fin.alt'), classe: 'fin-fond', cadrage: '70% 50%', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur fin-grille">
    <div class="fin-texte">
      <svg class="fin-pousse" viewBox="0 0 120 130" aria-hidden="true" data-visuel>
        <path class="fin-tige" d="M60 124 C60 100 58 82 62 60" pathLength="1" data-effet="pousse-fin"/>
        <path class="fin-feuille fin-feuille--g" d="M61 78 C48 70 36 70 28 76 C38 86 52 86 61 78 Z"/>
        <path class="fin-feuille fin-feuille--d" d="M62 64 C72 52 86 48 96 52 C90 64 76 68 62 64 Z"/>
      </svg>
      <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
      <p data-anime>${c.t('accueil.fin.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton bouton--clair', texte: c.t('accueil.hero.action'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
    <form class="lettre" data-formulaire action="#" novalidate>
      <p class="lettre-titre">${c.t('commun.lettreTitre')}</p>
      <div class="champ"><label for="l-nom">${c.t('commun.lettreNom')}</label><input id="l-nom" name="nom" autocomplete="name"></div>
      <div class="champ"><label for="l-email">${c.t('commun.lettreEmail')}</label><input id="l-email" name="email" type="email" autocomplete="email" required></div>
      <p class="mention-donnees">${c.tb('commun.lettreDonnees')}</p>
      <button type="submit" class="bouton bouton--clair">${c.t('commun.lettreBouton')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
};

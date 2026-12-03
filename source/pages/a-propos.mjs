/* À propos. Ouverture plein cadre : le patio, la devise posée en bas. Puis le parcours (deux métiers, une méthode),
   l'approche, ce qu'elle pratique, le cabinet et une carte de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'a-propos', fichier: 'a-propos', imagePartage: 'grok/villa-patio-1280.webp' };

export default (c) => html`
<section class="apropos-tete" id="debut">
  ${c.media({ nom: 'grok/villa-patio', alt: c.s('apropos.alt'), cadrage: '50% 55%', priorite: true, classe: 'apropos-fond ouv-zoom', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="conteneur apropos-tete-texte">
    <p class="surtitre surtitre--clair ouv-texte masque-ecran-bas">${c.t('apropos.surtitre')}</p>
    <h1 class="ouv-texte">${c.t('apropos.titre')}</h1>
    <div class="actions ouv-texte">
      ${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton bouton--clair', texte: c.t('apropos.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <p class="info" data-info-cle>${c.t('apropos.info')}</p>
    </div>
  </div>
</section>

<section class="parcours" id="parcours">
  <div class="conteneur parcours-grille">
    <div class="parcours-cote">
      ${c.media({ nom: 'ursula-officine', alt: c.s('apropos.parcours.alt'), cadrage: '72% 38%', classe: 'parcours-media', sizes: '(max-width: 860px) 100vw, 36vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div>
      <h2 data-anime="lignes">${c.t('apropos.parcours.titre')}</h2>
      <p class="parcours-intro" data-anime>${c.t('apropos.parcours.texte')}</p>
      <div class="frise-cadre">
        <svg class="frise-trait" viewBox="0 0 10 1000" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M5 0 C2 200 8 400 5 600 C3 760 7 880 5 1000" vector-effect="non-scaling-stroke"/></svg>
        <ol class="frise">
          ${[1, 2, 3, 4, 5].map((i) => html`<li data-anime><h3>${c.t(`apropos.parcours.e${i}Titre`)}</h3><p>${c.t(`apropos.parcours.e${i}Texte`)}</p></li>`)}
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="approche sombre" id="approche">
  <div class="conteneur approche-grille">
    <blockquote class="approche-citation"><p data-anime="mots">${c.t('apropos.approche.citation')}</p></blockquote>
    <div>
      <h2 data-anime="lignes">${c.t('apropos.approche.titre')}</h2>
      <p data-anime>${c.t('apropos.approche.texte')}</p>
    </div>
    ${c.media({ nom: 'grok/cabinet-lumiere', alt: '', classe: 'approche-media', cadrage: '50% 60%', sizes: '(max-width: 860px) 60vw, 22vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  </div>
</section>

<section class="pratique" id="pratique">
  <div class="conteneur">
    <div class="tete-section"><h2 data-anime="lignes">${c.t('apropos.pratique.titre')}</h2></div>
    <ul class="pratique-grille" data-anime="cascade">
      ${[1, 2, 3, 4].map((i) => html`<li><span class="pratique-num" aria-hidden="true">${String(i)}</span><h3>${c.t(`apropos.pratique.s${i}`)}</h3><p>${c.t(`apropos.pratique.s${i}Texte`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="lieu" id="cabinet">
  <div class="conteneur lieu-grille">
    ${c.media({ nom: 'cabinet-agadir', alt: c.s('apropos.cabinet.alt'), cadrage: '45% 55%', classe: 'lieu-media', sizes: '(max-width: 860px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
    <div>
      <h2 data-anime="lignes">${c.t('apropos.cabinet.titre')}</h2>
      <p data-anime>${c.t('apropos.cabinet.texte')}</p>
      ${c.lien('contact', { ancre: 'coordonnees', classe: 'lien-fleche', texte: c.t('apropos.cabinet.lien') })}
    </div>
  </div>
</section>

<section class="bande-fin" id="appel">
  <div class="conteneur bande-fin-grille">
    <div><h2 data-anime="lignes">${c.t('apropos.fin.titre')}</h2><p data-anime>${c.t('apropos.fin.texte')}</p></div>
    ${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton', texte: c.t('commun.actionEnteteLong'), attrs: 'data-survol="magnetique"' })}
  </div>
</section>
`;

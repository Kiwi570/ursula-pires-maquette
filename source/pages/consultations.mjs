/* Consultations et tarifs. Ouverture « grand titre puis bandeau » : le titre, puis les plantes sur lin
   qui se découvrent avec la bande des prix. Puis l'appel découverte, la visio, les packs (prix par séance),
   le cabinet d'Agadir, les séjours, les questions et une bande d'appel courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'consultations', fichier: 'consultations', imagePartage: 'grok/plantes-table-1280.webp' };

export default (c) => {
  const o = c.donnees.offre;
  const barres = [{ nom: c.s('consultations.packs.seule'), v: 70, n: 1 }, ...o.packs.map((p) => ({ nom: p.nom, v: p.parSeance, n: p.seances }))];
  return html`
<section class="tarifs-tete" id="debut">
  <div class="conteneur tarifs-tete-haut">
    <h1 class="ouv-texte">${c.t('consultations.titre')}</h1>
    <div class="ouv-texte tarifs-tete-texte">
      <p>${c.t('consultations.texte')}</p>
      <div class="actions">
        ${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton', texte: c.t('consultations.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <p class="info" data-info-cle>${c.t('consultations.info')}</p>
      </div>
    </div>
  </div>
  <div class="bandeau-cadre">
    ${c.media({ nom: 'grok/plantes-table', alt: c.s('consultations.alt'), cadrage: '62% 50%', priorite: true, classe: 'tarifs-bandeau ouv-bandeau', sizes: '100vw', attrs: 'data-iris-centre' })}
    <ul class="bande-prix ouv-prix">
      <li><span>${c.t('consultations.bande1')}</span><b data-prix>${c.t('consultations.bande1Prix')}</b></li>
      <li><span>${c.t('consultations.bande2')}</span><b data-prix>${c.t('consultations.bande2Prix')}</b></li>
      <li><span>${c.t('consultations.bande3')}</span><b data-prix>${c.t('consultations.bande3Prix')}</b></li>
      <li><span>${c.t('consultations.bande4')}</span><b data-prix>${c.t('consultations.bande4Prix')}</b></li>
    </ul>
  </div>
</section>

<section class="decouverte" id="decouverte">
  <div class="conteneur decouverte-grille">
    <div>
      <h2 data-anime="lignes">${c.t('consultations.decouverte.titre')}</h2>
      <p data-anime>${c.t('consultations.decouverte.texte')}</p>
    </div>
    <div class="decouverte-carte" data-anime>
      <p class="decouverte-prix" data-prix>${o.decouverte.prix}</p>
      <p class="decouverte-detail">${o.decouverte.duree} · ${o.decouverte.format}</p>
      ${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton', texte: c.t('consultations.decouverte.action') })}
    </div>
  </div>
</section>

<section class="visio" id="visio">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <h2 data-anime="lignes">${c.t('consultations.visio.titre')}</h2>
      <p data-anime>${c.t('consultations.visio.texte')}</p>
    </div>
    <ul class="seances" data-anime="cascade">
      ${o.visio.map((v) => html`<li class="seance" id="${v.id}">
        <p class="seance-sous">${v.sous}</p>
        <h3>${v.nom}</h3>
        <p class="seance-meta"><span>${v.duree}</span><b data-prix>${v.prix}</b></p>
        <p>${v.texte}</p>
        ${c.lien('contact', { ancre: 'rendez-vous', params: `type=${v.id}`, classe: 'bouton bouton--contour', texte: c.t('consultations.visio.reserver') })}
      </li>`)}
    </ul>
  </div>
</section>

<section class="packs" id="packs">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <h2 data-anime="lignes">${c.t('consultations.packs.titre')}</h2>
      <p data-anime>${c.t('consultations.packs.texte')}</p>
    </div>
    <figure class="graphe-seance" data-effet="prix-seance" data-visuel>
      <figcaption>${c.t('consultations.packs.graphe')}</figcaption>
      <ul>
        ${barres.map((b) => html`<li><span class="barre-nom">${b.nom} <small>· ${b.n} ${b.n > 1 ? c.t('consultations.packs.seances') : 'séance'}</small></span><span class="barre"><span class="barre-remplie" style="--l:${((b.v / 70) * 100).toFixed(1)}%"></span></span><b data-prix>${b.v}&nbsp;€</b></li>`)}
      </ul>
    </figure>
    <ul class="packs-grille" data-anime="cascade">
      ${o.packs.map((p) => html`<li class="pack${p.badge ? ' pack--choisi' : ''}" id="pack-${p.id}">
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

<section class="cabinet sombre" id="cabinet">
  <div class="conteneur cabinet-grille">
    <div class="cabinet-cote">
      <h2 data-anime="lignes">${c.t('consultations.cabinet.titre')}</h2>
      <p data-anime>${c.t('consultations.cabinet.texte')}</p>
      ${c.media({ nom: 'cabinet-agadir', alt: c.s('consultations.cabinet.alt'), cadrage: '45% 55%', classe: 'cabinet-media', sizes: '(max-width: 860px) 100vw, 38vw', attrs: 'data-anime="rideau"' })}
    </div>
    <ul class="soins">
      ${o.cabinet.map((s) => html`<li class="soin" id="${s.id}">
        <div class="soin-tete"><h3>${s.nom}</h3><b data-prix>${s.prix}</b></div>
        <span class="soin-filet" aria-hidden="true" data-effet="soins"></span>
        ${s.duree ? html`<p class="soin-duree">${s.duree}</p>` : ''}
        <p>${s.texte}</p>
        ${s.contre ? html`<p class="soin-contre"><strong>${c.t('consultations.cabinet.contre')}</strong> ${s.contre}</p>` : ''}
      </li>`)}
    </ul>
  </div>
</section>

<section class="sejours" id="sejours">
  <div class="conteneur">
    <div class="tete-section tete-section--ligne">
      <h2 data-anime="lignes">${c.t('consultations.sejours.titre')}</h2>
      <p data-anime>${c.t('consultations.sejours.texte')}</p>
    </div>
    <div class="sejours-grille">
      ${c.media({ nom: 'grok/terrasse-ocean', alt: c.s('consultations.sejours.alt'), cadrage: '50% 60%', classe: 'sejours-media', sizes: '(max-width: 860px) 100vw, 56vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      <ul class="sejours-liste" data-anime="cascade">
        ${o.sejours.map((s) => html`<li id="sejour-${s.id}"><h3>${s.nom}</h3><p>${s.texte}</p><p class="sejour-prix">${s.prix}</p></li>`)}
        <li class="sejours-action">${c.lien('contact', { ancre: 'rendez-vous', params: 'type=sejour', classe: 'bouton', texte: c.t('consultations.sejours.action') })}</li>
      </ul>
    </div>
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

<section class="bande-fin" id="appel">
  <div class="conteneur bande-fin-grille">
    <div><h2 data-anime="lignes">${c.t('consultations.fin.titre')}</h2><p data-anime>${c.t('consultations.fin.texte')}</p></div>
    ${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'bouton', texte: c.t('consultations.fin.action'), attrs: 'data-survol="magnetique"' })}
  </div>
</section>
`;
};

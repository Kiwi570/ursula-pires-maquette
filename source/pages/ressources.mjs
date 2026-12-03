/* Ressources (boutique). Ouverture « objets posés » : les trois couvertures tombent sur l'étagère.
   Puis le catalogue filtrable (guides, livre, packs) avec panier simulé, le guide Candida en détail et la lettre. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'ressources', fichier: 'ressources', imagePartage: 'produit-candida-1600.webp' };

export default (c) => {
  const produits = c.donnees.produits;
  const couvertures = produits.filter((p) => p.image && p.id !== 'portrait-livre');
  return html`
<section class="boutique-tete" id="debut">
  <div class="conteneur boutique-tete-grille">
    <div>
      <h1 class="ouv-texte">${c.t('ressources.titre')}</h1>
      <p class="ouv-texte">${c.t('ressources.texte')}</p>
      <div class="actions ouv-texte">
        <a class="bouton" href="#catalogue" data-action-principale>${c.t('ressources.action')}</a>
        <p class="info" data-info-cle>${c.t('ressources.info')}</p>
      </div>
    </div>
    <ul class="etalage ouv-livres" aria-hidden="true">
      ${couvertures.map((p, i) => html`<li class="etalage-livre"${brut(i === 1 ? ' data-iris-centre' : '')}>${c.media({ nom: p.image, alt: '', classe: 'livre-couv', ratio: p.ratio, priorite: true, sizes: '(max-width: 760px) 30vw, 16vw' })}</li>`)}
    </ul>
  </div>
</section>

<section class="catalogue" id="catalogue">
  <div class="conteneur">
    <h2 class="visuellement-cache">${c.t('ressources.catalogue')}</h2>
    <div class="catalogue-barre">
      <div class="filtres" role="group" aria-label="${c.s('ressources.filtres')}">
        ${['tout', 'guide', 'livre', 'pack'].map((f, i) => html`<button type="button" class="filtre" data-filtre="${f}" aria-pressed="${i === 0 ? 'true' : 'false'}">${c.t(`ressources.${f}`)}</button>`)}
      </div>
      <button type="button" class="panier-bouton" data-panier-ouvrir aria-controls="panier" aria-expanded="false">${c.t('ressources.panier.ouvrir')} <span class="panier-compte" data-panier-compte data-effet="envol">0</span></button>
    </div>
    <ul class="produits" data-produits>
      ${produits.map((p) => html`<li class="produit produit--${p.type}" id="${p.id}" data-type="${p.type}">
        <div class="produit-visuel">
          ${p.image ? c.media({ nom: p.image, alt: '', classe: 'livre-couv', ratio: p.ratio, sizes: '(max-width: 760px) 40vw, 14vw' })
            : html`<div class="produit-pack" data-visuel aria-hidden="true"><span>${p.court}</span><b>${p.format}</b></div>`}
        </div>
        <div class="produit-corps">
          <p class="produit-format">${p.format}</p>
          <h3>${p.nom}</h3>
          <p>${p.texte}</p>
          <div class="produit-pied">
            <b class="produit-prix" data-prix>${p.prix}&nbsp;€</b>
            <button type="button" class="bouton bouton--petit" data-ajouter="${p.id}" data-nom="${p.court}" data-prix-valeur="${p.prix}">${c.t('ressources.ajouter')}</button>
          </div>
        </div>
      </li>`)}
    </ul>
  </div>
</section>

<section class="candida sombre" id="candida-detail">
  <div class="conteneur candida-grille">
    ${c.media({ nom: 'produit-candida', alt: c.s('ressources.candida.titre'), classe: 'livre-couv candida-couv', ratio: '1768 / 1852', sizes: '(max-width: 860px) 70vw, 30vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}
    <div>
      <h2 data-anime="lignes">${c.t('ressources.candida.titre')}</h2>
      <p data-anime>${c.t('ressources.candida.texte')}</p>
      <ol class="candida-liste" data-anime="cascade">
        ${[1, 2, 3, 4, 5].map((i) => html`<li>${c.t(`ressources.candida.l${i}`)}</li>`)}
      </ol>
      <button type="button" class="bouton bouton--clair" data-ajouter="candida" data-nom="Guide Candida albicans" data-prix-valeur="17">${c.t('ressources.ajouter')} · 17&nbsp;€</button>
    </div>
  </div>
</section>

<section class="bande-fin" id="appel">
  <div class="conteneur bande-fin-grille">
    <div><h2 data-anime="lignes">${c.t('ressources.fin.titre')}</h2><p data-anime>${c.t('ressources.fin.texte')}</p></div>
    <form class="lettre lettre--clair" data-formulaire action="#" novalidate>
      <p class="lettre-titre">${c.t('commun.lettreTitre')}</p>
      <div class="champ"><label for="r-email">${c.t('commun.lettreEmail')}</label><input id="r-email" name="email" type="email" autocomplete="email" required></div>
      <p class="mention-donnees">${c.tb('commun.lettreDonnees')}</p>
      <button type="submit" class="bouton">${c.t('commun.lettreBouton')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<aside id="panier" class="panier" data-panier data-recouvrement role="dialog" aria-modal="true" aria-labelledby="panier-titre" hidden>
  <div class="panier-tete"><h2 id="panier-titre">${c.t('ressources.panier.titre')}</h2><button type="button" class="panier-fermer" data-panier-fermer aria-label="${c.s('ressources.panier.fermer')}">×</button></div>
  <ul class="panier-liste" data-panier-liste></ul>
  <p class="panier-vide" data-panier-vide>${c.t('ressources.panier.vide')}</p>
  <div class="panier-pied">
    <p class="panier-total"><span>${c.t('ressources.panier.total')}</span><b data-panier-total aria-live="polite">0 €</b></p>
    <button type="button" class="bouton" data-panier-commander disabled>${c.t('ressources.panier.commander')}</button>
    <p class="panier-message" data-panier-message role="status" hidden>${c.t('ressources.panier.simule')}</p>
  </div>
</aside>
`;
};

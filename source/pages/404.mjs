/* Page introuvable, aux couleurs du site : la jeune pousse dans la terre sèche. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/pousse-404', alt: c.s('introuvable.alt'), cadrage: '60% 50%', priorite: true, classe: 'introuvable-fond ouv-zoom', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="conteneur introuvable-texte">
    <h1 class="ouv-texte">${c.t('introuvable.titre')}</h1>
    <p class="ouv-texte">${c.t('introuvable.texte')}</p>
    <p class="ouv-texte">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    <p class="ouv-texte" data-info-cle>${c.lien('contact', { ancre: 'rendez-vous', params: 'type=decouverte', classe: 'lien-fleche', texte: c.t('commun.actionEnteteLong') })}</p>
  </div>
</section>
`;

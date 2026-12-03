/* Contact et réservation. Ouverture scindée : la porte entrouverte s'ouvre. Puis la demande de rendez-vous
   en trois étapes avec récapitulatif, les coordonnées et le cabinet. */
import { html } from '../../outils/gabarit.mjs';

const TYPES = ['decouverte', 'bilan', 'suivi', 'pack', 'cabinet', 'sejour'];
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOMENTS = ['matin', 'apresMidi', 'soir'];

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/porte-cour-1320.webp' };

export default (c) => {
  const o = c.donnees.offre;
  const s = c.site.contact;
  return html`
<section class="contact-tete" id="debut">
  <div class="conteneur contact-tete-grille">
    <div class="contact-tete-texte">
      <h1 class="ouv-texte">${c.t('contact.titre')}</h1>
      <p class="ouv-texte">${c.t('contact.texte')}</p>
      <div class="actions ouv-texte">
        <a class="bouton" href="#rendez-vous" data-action-principale>${c.t('contact.action')}</a>
        <p class="info" data-info-cle>${c.t('contact.info')}</p>
      </div>
      <p class="contact-tete-tel ouv-texte masque-ecran-bas"><a href="tel:${s.telephoneLien}">${s.telephone}</a> · <a href="tel:${s.telephoneMarocLien}">${s.telephoneMaroc}</a></p>
    </div>
    ${c.media({ nom: 'grok/porte-cour', alt: c.s('contact.alt'), cadrage: '50% 55%', cadrageMobile: '50% 60%', priorite: true, classe: 'contact-porte ouv-porte', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-iris-centre' })}
  </div>
</section>

<section class="rdv" id="rendez-vous">
  <div class="conteneur rdv-grille">
    <form class="rdv-form" data-rdv action="#" novalidate>
      <h2 data-anime="lignes">${c.t('contact.rdv.titre')}</h2>
      <p class="rdv-etapes">${c.t('contact.rdv.etapes')}</p>
      <ol class="rdv-fil" aria-hidden="true">
        <li class="actif" data-fil="1">${c.t('contact.rdv.e1')}</li><li data-fil="2">${c.t('contact.rdv.e2')}</li><li data-fil="3">${c.t('contact.rdv.e3')}</li>
      </ol>
      <div class="rdv-cadre" data-rdv-cadre>
        <fieldset class="rdv-etape" data-etape="1">
          <legend>${c.t('contact.rdv.type')}</legend>
          <div class="choix-liste">
            ${TYPES.map((t) => html`<label class="choix"><input type="radio" name="type" value="${t}" data-libelle="${c.s(`contact.rdv.${t}`)}"><span>${c.t(`contact.rdv.${t}`)}</span></label>`)}
          </div>
          <div class="champ rdv-precision" data-precision="pack" hidden>
            <label for="f-pack">Pack</label>
            <select id="f-pack" name="pack">${o.packs.map((p) => html`<option value="${p.id}">${p.nom} · ${p.prix} €</option>`)}</select>
          </div>
          <div class="champ rdv-precision" data-precision="cabinet" hidden>
            <label for="f-soin">Soin</label>
            <select id="f-soin" name="soin">${o.cabinet.map((p) => html`<option value="${p.id}">${p.nom} · ${p.prix}</option>`)}</select>
          </div>
          <p class="champ-erreur" data-erreur-type role="alert" hidden>${c.t('contact.rdv.erreurType')}</p>
          <div class="rdv-nav"><button type="button" class="bouton" data-suivant>${c.t('contact.rdv.suivant')}</button></div>
        </fieldset>
        <fieldset class="rdv-etape" data-etape="2">
          <legend>${c.t('contact.rdv.jours')}</legend>
          <div class="pastilles">
            ${JOURS.map((j) => html`<label class="pastille"><input type="checkbox" name="jours" value="${j}" data-libelle="${c.s(`contact.rdv.${j}`)}"><span>${c.t(`contact.rdv.${j}`)}</span></label>`)}
          </div>
          <p class="rdv-sous">${c.t('contact.rdv.moment')}</p>
          <div class="pastilles">
            ${MOMENTS.map((m) => html`<label class="pastille"><input type="checkbox" name="moments" value="${m}" data-libelle="${c.s(`contact.rdv.${m}`)}"><span>${c.t(`contact.rdv.${m}`)}</span></label>`)}
          </div>
          <div class="rdv-nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('contact.rdv.precedent')}</button><button type="button" class="bouton" data-suivant>${c.t('contact.rdv.suivant')}</button></div>
        </fieldset>
        <fieldset class="rdv-etape" data-etape="3">
          <legend>${c.t('contact.rdv.e3')}</legend>
          <div class="champ"><label for="f-nom">${c.t('contact.rdv.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
          <div class="champ"><label for="f-email">${c.t('contact.rdv.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="f-tel">${c.t('contact.rdv.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
          <div class="champ"><label for="f-message">${c.t('contact.rdv.message')}</label><textarea id="f-message" name="message" rows="4"></textarea></div>
          <p class="rdv-medecin">${c.t('contact.rdv.medecin')}</p>
          <p class="mention-donnees">${c.tb('contact.rdv.donnees')}</p>
          <div class="rdv-nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('contact.rdv.precedent')}</button><button type="submit" class="bouton">${c.t('contact.rdv.envoyer')}</button></div>
        </fieldset>
      </div>
      <p class="rdv-message" data-rdv-message role="status" tabindex="-1" hidden>${c.t('contact.rdv.envoye')}</p>
    </form>
    <aside class="recap" aria-live="polite">
      <p class="recap-titre">${c.t('contact.rdv.recap')}</p>
      <dl class="recap-liste">
        <dt>${c.t('contact.rdv.e1')}</dt><dd data-recap="type">${c.t('contact.rdv.recapVide')}</dd>
        <dt>${c.t('contact.rdv.e2')}</dt><dd data-recap="dispo">—</dd>
      </dl>
      <p class="recap-medecin">${c.t('commun.medecin')}</p>
    </aside>
  </div>
</section>

<section class="coordonnees sombre" id="coordonnees">
  <div class="conteneur coordonnees-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.coordonnees.titre')}</h2>
      <dl class="coord-liste">
        <dt>${c.t('contact.coordonnees.france')}</dt><dd><a href="tel:${s.telephoneLien}">${s.telephone}</a></dd>
        <dt>${c.t('contact.coordonnees.maroc')}</dt><dd><a href="tel:${s.telephoneMarocLien}">${s.telephoneMaroc}</a></dd>
        <dt>${c.t('contact.coordonnees.email')}</dt><dd><a class="email" href="mailto:${s.email}">${s.email}</a></dd>
      </dl>
      <ul class="reseaux">${(c.site.reseaux || []).map((r) => html`<li><a href="${r.url}" target="_blank" rel="noopener" aria-label="${r.nom}, ${c.s('commun.nouvelOnglet')}">${r.nom}</a></li>`)}</ul>
    </div>
    <div class="lieu-carte">
      <svg class="carte-cote" viewBox="0 0 400 300" role="img" aria-label="Agadir, sur la côte atlantique du Maroc" data-fx="trace">
        <path d="M60 10 C90 60 110 90 120 130 C128 165 150 190 175 205 C205 222 230 236 250 262 C262 278 268 290 272 300" fill="none" stroke="#C9C3B3" stroke-width="2"/>
        <path d="M20 40 C40 90 70 120 80 160 C90 200 120 230 150 250" fill="none" stroke="#5A5348" stroke-width="1" stroke-dasharray="3 6"/>
        <circle cx="176" cy="206" r="7" fill="#B9803A"/>
        <circle class="agadir-onde" cx="176" cy="206" r="16" fill="none" stroke="#B9803A" stroke-width="1.5" data-effet="agadir"/>
      </svg>
      <h3>${c.t('contact.lieu.titre')}</h3>
      <p>${c.t('contact.lieu.texte')}</p>
      <p class="lieu-note">${c.t('contact.lieu.horaires')}<br>${c.t('contact.lieu.visio')}</p>
      <a class="lien-fleche lien-fleche--clair" href="https://www.google.com/maps/search/?api=1&query=Quartier+Taddart+Agadir" target="_blank" rel="noopener" aria-label="${c.s('contact.lieu.carte')}, ${c.s('commun.nouvelOnglet')}">${c.t('contact.lieu.carte')}</a>
    </div>
  </div>
</section>
`;
};

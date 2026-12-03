/* Contact : demande de rendez-vous en trois étapes, simulée. Choix prérempli par l'adresse (?type=bilan, ?type=pack&pack=premium),
   récapitulatif en direct, hauteur animée entre les étapes, erreurs à côté des champs, pas de double envoi. */
import { rafraichir } from './socle/index.js?v=1';

const gsap = window.gsap;

export function initRendezVous() {
  const form = document.querySelector('form[data-rdv]');
  if (!form) return;
  const cadre = form.querySelector('[data-rdv-cadre]');
  const etapes = [...form.querySelectorAll('.rdv-etape')];
  const fil = [...form.querySelectorAll('[data-fil]')];
  const recapType = document.querySelector('[data-recap="type"]');
  const recapDispo = document.querySelector('[data-recap="dispo"]');
  const erreurType = form.querySelector('[data-erreur-type]');
  const message = form.querySelector('[data-rdv-message]');
  const videTxt = recapType ? recapType.textContent : '';
  let courante = 1, envoye = false;

  const choisi = () => form.querySelector('input[name="type"]:checked');
  function majPrecisions() {
    const t = choisi() ? choisi().value : '';
    form.querySelectorAll('[data-precision]').forEach((p) => { p.hidden = p.dataset.precision !== t; });
  }
  function recap() {
    const t = choisi();
    let txt = t ? t.dataset.libelle : videTxt;
    if (t && (t.value === 'pack' || t.value === 'cabinet')) {
      const sel = form.querySelector(t.value === 'pack' ? '#f-pack' : '#f-soin');
      if (sel) txt += ` : ${sel.options[sel.selectedIndex].text}`;
    }
    recapType.textContent = txt;
    const jours = [...form.querySelectorAll('input[name="jours"]:checked')].map((i) => i.dataset.libelle);
    const moments = [...form.querySelectorAll('input[name="moments"]:checked')].map((i) => i.dataset.libelle);
    recapDispo.textContent = jours.length || moments.length ? [jours.join(', '), moments.join(', ')].filter(Boolean).join(' · ') : '—';
  }
  function aller(n, focus = true) {
    const avant = cadre.offsetHeight;
    courante = n;
    etapes.forEach((e) => e.classList.toggle('active', +e.dataset.etape === n));
    fil.forEach((f) => { const i = +f.dataset.fil; f.classList.toggle('actif', i === n); f.classList.toggle('fait', i < n); });
    const apres = cadre.offsetHeight;
    if (gsap && avant && apres && avant !== apres) gsap.fromTo(cadre, { height: avant }, { height: apres, duration: 0.45, ease: 'power2.out', clearProps: 'height', onComplete: () => rafraichir && rafraichir() });
    else rafraichir && rafraichir();
    if (focus) { const l = etapes[n - 1].querySelector('legend'); if (l) { l.tabIndex = -1; l.focus({ preventScroll: true }); } }
  }
  function erreurChamp(input, texte) {
    const champ = input.closest('.champ');
    let p = champ.querySelector('.champ-erreur');
    if (!texte) { input.removeAttribute('aria-invalid'); if (p) p.remove(); return true; }
    if (!p) { p = document.createElement('p'); p.className = 'champ-erreur'; p.id = `${input.id}-erreur`; champ.append(p); }
    p.textContent = texte;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', p.id);
    return false;
  }

  form.addEventListener('change', (e) => {
    if (e.target.name === 'type') { erreurType.hidden = true; majPrecisions(); }
    recap();
  });
  form.querySelectorAll('[data-suivant]').forEach((b) => b.addEventListener('click', () => {
    if (courante === 1 && !choisi()) { erreurType.hidden = false; return; }
    aller(Math.min(3, courante + 1));
  }));
  form.querySelectorAll('[data-precedent]').forEach((b) => b.addEventListener('click', () => aller(Math.max(1, courante - 1))));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (envoye) return;
    const nom = form.querySelector('#f-nom'), email = form.querySelector('#f-email'), tel = form.querySelector('#f-tel');
    const ok = [
      erreurChamp(nom, nom.value.trim().length < 2 ? 'Indiquez votre prénom et votre nom.' : ''),
      erreurChamp(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? '' : 'Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.'),
      erreurChamp(tel, !tel.value.trim() || /^[+0-9 ().-]{8,20}$/.test(tel.value.trim()) ? '' : 'Ce numéro ne semble pas complet.'),
    ].every(Boolean);
    if (!choisi()) { aller(1); erreurType.hidden = false; return; }
    if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }
    envoye = true;
    form.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    message.hidden = false;
    message.focus();
    rafraichir && rafraichir();
  });

  /* Choix prérempli par l'adresse. */
  const u = new URL(location.href);
  const type = u.searchParams.get('type');
  const radio = type && form.querySelector(`input[name="type"][value="${CSS.escape(type)}"]`);
  if (radio) radio.checked = true;
  const pack = u.searchParams.get('pack');
  if (pack) { const o = form.querySelector(`#f-pack option[value="${CSS.escape(pack)}"]`); if (o) o.selected = true; }
  majPrecisions();
  recap();
  etapes.forEach((e) => e.classList.toggle('active', +e.dataset.etape === 1));
}

/* Ressources : filtres (gardés dans l'adresse) et panier simulé.
   Une seule source (localStorage), identique dans tous les onglets (événement storage), donnée abîmée nettoyée
   au chargement, panier vidé après la commande simulée. La fenêtre garde le focus, Échap la ferme. */
import { suivre, lacher, rafraichir } from './socle/index.js?v=1';

const CLE = 'ursula:panier';
const euros = (n) => `${n.toLocaleString('fr-FR')} €`;

function lire() {
  try {
    const brut = JSON.parse(localStorage.getItem(CLE) || '[]');
    if (!Array.isArray(brut)) throw new Error('panier abîmé');
    return brut.filter((x) => x && typeof x.id === 'string' && typeof x.nom === 'string' && Number.isFinite(+x.prix) && +x.prix > 0)
      .map((x) => ({ id: x.id, nom: x.nom, prix: +x.prix, q: Math.max(1, Math.min(9, Math.round(+x.q) || 1)) }));
  } catch (e) {
    try { localStorage.removeItem(CLE); } catch (_) { /* stockage indisponible */ }
    return [];
  }
}
function ecrire(p) { try { localStorage.setItem(CLE, JSON.stringify(p)); } catch (e) { /* stockage indisponible : le panier vit en mémoire */ } }

function filtres() {
  const boutons = [...document.querySelectorAll('button[data-filtre]')];
  const produits = [...document.querySelectorAll('[data-produits] > .produit')];
  if (!boutons.length) return;
  const appliquer = (f, maj = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    produits.forEach((p) => { p.hidden = f !== 'tout' && p.dataset.type !== f; });
    if (maj) {
      const u = new URL(location.href);
      if (f === 'tout') u.searchParams.delete('filtre'); else u.searchParams.set('filtre', f);
      history.replaceState(history.state, '', u);
    }
    rafraichir && rafraichir();
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre)));
  const depart = new URL(location.href).searchParams.get('filtre');
  if (depart && boutons.some((b) => b.dataset.filtre === depart)) appliquer(depart, false);
}

export function initPanier() {
  filtres();
  const fen = document.querySelector('[data-panier]');
  if (!fen) return;
  let panier = lire();
  ecrire(panier);
  const liste = fen.querySelector('[data-panier-liste]');
  const vide = fen.querySelector('[data-panier-vide]');
  const total = fen.querySelector('[data-panier-total]');
  const commander = fen.querySelector('[data-panier-commander]');
  const message = fen.querySelector('[data-panier-message]');
  const ouvrirB = document.querySelector('[data-panier-ouvrir]');
  const compte = document.querySelector('[data-panier-compte]');
  let voile = null, retour = null;

  function rendre() {
    liste.replaceChildren(...panier.map((x) => {
      const li = document.createElement('li');
      const nom = document.createElement('span'); nom.textContent = x.q > 1 ? `${x.nom} × ${x.q}` : x.nom;
      const prix = document.createElement('b'); prix.textContent = euros(x.prix * x.q);
      const retirer = document.createElement('button'); retirer.type = 'button'; retirer.textContent = 'Retirer';
      retirer.setAttribute('aria-label', `Retirer ${x.nom}`);
      retirer.addEventListener('click', () => { panier = panier.filter((y) => y.id !== x.id); ecrire(panier); rendre(); });
      li.append(nom, prix, retirer);
      return li;
    }));
    const n = panier.reduce((s, x) => s + x.q, 0);
    vide.hidden = n > 0;
    total.textContent = euros(panier.reduce((s, x) => s + x.prix * x.q, 0));
    commander.disabled = n === 0;
    if (compte) compte.textContent = String(n);
  }
  function piege(e) {
    if (e.key === 'Escape') { fermer(); return; }
    if (e.key !== 'Tab') return;
    const f = [...fen.querySelectorAll('button:not([disabled]), [href]')].filter((el) => el.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  function ouvrir() {
    retour = document.activeElement;
    message.hidden = true;
    fen.hidden = false;
    voile = document.createElement('div'); voile.className = 'panier-voile'; voile.addEventListener('click', fermer);
    document.body.append(voile);
    document.documentElement.classList.add('defilement-bloque');
    ouvrirB && ouvrirB.setAttribute('aria-expanded', 'true');
    suivre && suivre(fen);
    document.addEventListener('keydown', piege);
    fen.querySelector('[data-panier-fermer]').focus();
  }
  function fermer() {
    if (fen.hidden) return;
    fen.hidden = true;
    voile && voile.remove(); voile = null;
    document.documentElement.classList.remove('defilement-bloque');
    ouvrirB && ouvrirB.setAttribute('aria-expanded', 'false');
    lacher && lacher(fen);
    document.removeEventListener('keydown', piege);
    if (retour && retour.focus) retour.focus();
  }
  document.querySelectorAll('[data-ajouter]').forEach((b) => {
    const libelle = b.textContent;
    b.addEventListener('click', () => {
      const id = b.dataset.ajouter;
      const deja = panier.find((x) => x.id === id);
      if (deja) deja.q = Math.min(9, deja.q + 1);
      else panier.push({ id, nom: b.dataset.nom, prix: +b.dataset.prixValeur, q: 1 });
      ecrire(panier); rendre();
      b.textContent = 'Ajouté ✓';
      setTimeout(() => { b.textContent = libelle; }, 1400);
      if (compte) { compte.animate([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }); }
    });
  });
  ouvrirB && ouvrirB.addEventListener('click', ouvrir);
  fen.querySelector('[data-panier-fermer]').addEventListener('click', fermer);
  commander.addEventListener('click', () => {
    if (commander.disabled) return;
    commander.disabled = true;
    panier = []; ecrire(panier); rendre();
    message.hidden = false;
  });
  window.addEventListener('storage', (e) => { if (e.key === CLE) { panier = lire(); rendre(); } });
  rendre();
}

# Ursula Pires, naturopathe : maquette

Maquette du futur site de **Ursula Pires**, naturopathe et Heilpraktiker, spécialisée en santé intestinale (visio pour la France et l'Europe, cabinet à Agadir).
Direction « Sous la surface » : lichen, humus, mousse et ocre ; Newsreader pour les titres, Hanken Grotesk pour le texte.

Adresse prévue : https://ursula-pires-maquette.vercel.app

## Pages (v1)

| Page | Adresse | Ouverture | Contenu |
|---|---|---|---|
| Accueil | `/` | La question en titre, le portrait d'Ursula | L'arbre (le moment), le bilan, deux façons de consulter, packs, qui suis-je, témoignages, ressources, questions, appel final et lettre |
| Consultations et tarifs | `/consultations` | Grand titre puis bandeau de plantes et bande des prix | Appel découverte, visio, packs (prix par séance), cabinet d'Agadir, séjours, questions |
| À propos | `/a-propos` | Plein cadre, la devise en bas | Parcours, approche, pratiques, cabinet |
| Ressources | `/ressources` | Les couvertures qui tombent sur l'étagère | Catalogue filtrable, panier simulé, guide Candida en détail, lettre |
| Contact | `/contact` | Porte entrouverte | Demande de rendez-vous en 3 étapes, coordonnées, cabinet |
| 404 | `/404` | Jeune pousse | Retour à l'accueil |

Pages du site actuel non reprises : Termes et conditions, Politique de confidentialité, Mentions légales, Politique de cookies (à fournir par la cliente, voir plus bas). Les deux pages « Réservations » et « Contact » du site actuel sont réunies en une seule.

## Le moment de l'accueil : l'arbre

Le visiteur descend le long d'un arbre, des feuilles (ballonnements, fatigue, digestion difficile, fringales de sucre, transit perturbé) jusqu'aux racines. Il comprend que le bilan cherche dessous : alimentation, sommeil, stress, émotions, histoire de vie (les terrains du bilan de vitalité du site actuel). Il peut ensuite réserver l'appel découverte gratuit de 15 min, ou le bilan (70 € en visio, 500 DHS au cabinet).
Dessin : `source/gabarits/arbre.mjs` (repère 800 × 2780) ; le feuillage est écrit dans `assets/images/arbre.svg` par `node outils/arbre.mjs` ; les racines se tracent au défilement (`assets/js/site.js`, fonction `arbre`).

## Commandes

```
node outils/arbre.mjs            dessin de l'arbre (si source/gabarits/arbre.mjs change)
node outils/generer.mjs          pages HTML depuis donnees/ et source/
node _audit/audit.mjs            audit standard
```

Textes : `donnees/textes/fr.json`. Tarifs et soins : `donnees/offre.json`. Boutique : `donnees/produits.json`. Témoignages : `donnees/temoignages.json`. Questions : `donnees/faq.json`.

## À fournir par la cliente (fiche récapitulative)

- Mentions légales : à compléter (éditeur, statut, SIRET ou ICE/RC marocain, adresse, directeur de publication).
- Politique de confidentialité (RGPD ; loi 09-08 au Maroc) : à compléter. Elle est citée sous chaque formulaire.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse lue dans les conditions de Vercel le 3 décembre 2026, à revérifier au moment de la mise en ligne).
- Assurance responsabilité civile professionnelle : à compléter si elle doit apparaître.
- Crédits des illustrations générées : à reporter dans les mentions légales (voir « Images »).
- Horaires du cabinet et des créneaux de visio : absents du site actuel. Ils sont remplacés par « Horaires donnés à la prise de rendez-vous » (page Contact). Aucun statut « ouvert maintenant » n'est affiché.
- Durées des soins au cabinet : absentes du site actuel, non affichées.
- Prix du séjour Détox & Rééquilibrage : absent, affiché « Sur devis ».
- Programmes Carême et Ramadan : annoncés sur l'accueil actuel mais absents de la boutique, retirés de la maquette.
- Couverture « Mon portrait naturel » : l'image actuelle montre un exemple au nom d'« Isabelle MARTIN » ; une couverture d'exemple neutre serait préférable.
- Une photo récente en bonne définition : les meilleurs portraits du site actuel viennent d'une vidéo de 640 px de large.

## Incohérences relevées sur le site actuel

- Les mentions légales nomment un autre site (www.hydrocolon-maroc.fr), un autre e-mail (ursula@hydrocolon-maroc.fr) et un autre téléphone (06 63 01 39 94), une adresse à Albi avec un RCS de Mérignac et le tribunal de Bordeaux : à harmoniser.
- Le guide Candida s'appelle « Comprendre, Agir, Guérir Naturellement » à l'accueil et « Comprendre & rééquilibrer votre intestin » dans la boutique. La maquette garde le second.

## Choix de prudence (santé), validés pour la v1

- Aucune promesse de guérison ni de résultat ; pas de liste de maladies (cancer, diabète, maladies auto-immunes ou neurodégénératives) présentées comme spécialités ; rappel visible « complémentaire d'un suivi médical, jamais à sa place ».
- « Détox » et « anti-âge » ne figurent que dans les noms de produits ou de soins existants ; les descriptions restent factuelles (Physiodetox : bain de pieds électrolytique).
- L'analyseur Mini Quantum (300 DHS) est retiré de la maquette : ces appareils n'ont pas de validation scientifique et leur présentation peut être jugée trompeuse. À rediscuter avec la cliente.
- Témoignages : extraits fidèles, coupés aux mots « diagnostic » et « diagnostiquer » (coupures marquées […]) ; fautes de frappe corrigées (apostrophes, accents). À valider par la cliente.
- Le titre « Heilpraktiker » est repris tel que sur le site actuel (formation allemande ; titre non reconnu en France).

## À retirer à la mise en ligne définitive

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`.
- Formulaires, demande de rendez-vous et panier simulés (les brancher sur un vrai service : réservation, paiement, lettre).
- Les mentions « à compléter » du pied de page et des formulaires, une fois les textes fournis.
- Les phrases d'attente (« Horaires donnés à la prise de rendez-vous », « Sur devis ») si de vraies informations existent.

## À garder

- La mention « Illustration générée » sur chaque image créée par IA (dossier `assets/images/grok/`).

## Images

- Photos du site actuel : portrait et photo bras croisés (extraits des vidéos GIF de l'accueil, 640 px, agrandis 1,5 fois), photo en blouse blanche, salle de soins du cabinet, couvertures des trois livres, logo (signature).
- Écartées : photos de banque d'images (packs, consultations, mains, oreille), illustrations, cartes, captures d'écran, analyseur.
- Illustrations générées (Grok) : plantes sur lin, patio, table près de la fenêtre, terrasse face à l'océan, porte entrouverte, tisane à l'aube, coin de consultation, jeune pousse. Aucune ne montre le vrai cabinet ni une vraie personne.

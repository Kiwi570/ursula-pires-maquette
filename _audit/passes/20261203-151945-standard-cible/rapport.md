# Rapport d’audit

Projet : `ursula-pires-maquette` · 03/12/2026 16:23:24 · 4 min · 1 page(s) · audit standard ciblé sur /contact

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261203-151945-standard-cible` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (11), balayage (1), films d’ouverture (2), films de transition (2), bords de l’écran (2), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), parcours du projet (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (2), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-144439-standard | standard | toutes | toutes | 18 | 28 | 1 | échecs |
| 20261203-150203-standard-partiel | standard | toutes | fichiers, mesures, parcours | 1 | 16 | 0 | échecs |
| 20261203-150814-complet-partiel | complet | toutes | mesures, ecran | 2 | 12 | 0 | échecs |
| 20261203-151551-complet-cible-partiel | complet | /,/consultations | fichiers, mesures | 0 | 11 | 0 | complet |
| **20261203-151945-standard-cible** (celle-ci) | standard | /contact | toutes | 0 | 4 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `ressources.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#rendez-vous « Votre demande de rendez-vous Trois étapes : le ren » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 52 min de travail pour 90 min de budget, 8 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture /contact (1366×768) : 2588 ms depuis le premier octet
- Ouverture /contact (390×844) : 2572 ms depuis le premier octet
- Bords de l’écran : 113 images d’intro, 8 de voile et 40 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 183, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- mouvement /contact 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 3 bougent au défilement
- Vitesse /contact : 0.37 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`

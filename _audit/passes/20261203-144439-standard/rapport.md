# Rapport d’audit

Projet : `ursula-pires-maquette` · 03/12/2026 16:00:14 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **18 échec(s)**
- Passe : `20261203-144439-standard` · version ?v=1
- Échecs : **18**
- À regarder : **28**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (2), souris immobile (3), vitesse (5), captures (1)

## Échecs

### image de partage (5)

- **image de partage** — `a-propos.html` — fichier introuvable : /assets/partage/a-propos-fr.jpg
- **image de partage** — `consultations.html` — fichier introuvable : /assets/partage/consultations-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `ressources.html` — fichier introuvable : /assets/partage/ressources-fr.jpg

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/` — div.conteneur.qui-grille > figure.media.qui-media > picture > img « Ursula Pires, bras croisés, devant les étagères de » — ursula-cabinet (4/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — div.conteneur.qui-grille > figure.media.qui-media > picture > img « Ursula Pires, bras croisés, devant les étagères de » — ursula-cabinet (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/contact` — div.conteneur.contact-tete-grille > figure.media.contact-porte > picture > img « Porte en bois entrouverte sur une cour ensoleillée » — grok/porte-cour (5/5, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### contraste insuffisant (4)

- **contraste insuffisant** — `/` — div.arbre-cadre > div.arbre-colonne > div.arbre-texte.arbre-texte--cherche:nth-of-type(5) > h2 « Ce que l’on cherche » — 1.02:1 (minimum 3:1) _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — div.arbre-cadre > div.arbre-colonne > div.arbre-texte.arbre-texte--cherche:nth-of-type(5) > p « Le bilan fait le tour de votre hygiène de vie pour » — 1.02:1 (minimum 4.5:1) _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/consultations` — section#decouverte > div.conteneur.decouverte-grille > div.decouverte-carte:nth-of-type(2) > p.decouverte-prix:nth-of-type(1) « Gratuit » — 1.34:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/consultations` — section#decouverte > div.conteneur.decouverte-grille > div.decouverte-carte:nth-of-type(2) > p.decouverte-detail:nth-of-type(2) « 15 min · Par téléphone » — 1.34:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — ul.arbre-terrains:nth-of-type(2) > li.terrain.terrain--gauche:nth-of-type(2) > span.terrain-texte > span « Ses horaires, sa qualité, vos réveils. » — avec ul.arbre-terrains:nth-of-type(2) > li.terrain.terrain--droite:nth-of-type(4) > span.terrain-texte > span « Ce que vous traversez en ce moment. » _(1366×768 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/a-propos` — section#debut > div.conteneur.apropos-tete-texte > div.actions.ouv-texte > p.info « Cabinet à Agadir · visio pour la France » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/a-propos` — section#debut > div.conteneur.apropos-tete-texte > div.actions.ouv-texte > a.bouton.bouton--clair « Réserver un appel découverte » _(1366×768 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/consultations` — .decouverte-prix ; .decouverte-detail — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### titres dans l’ordre (1)

- **titres dans l’ordre** — `/ressources` — li#candida > div.produit-corps:nth-of-type(2) > h3 « Candida albicans : comprendre et rééquilibrer votr » — h1 suivi de h3 _(390×844 normal, 390×844 sansJs, 1366×768 normal, 1366×768 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/consultations` — page large de 331 px — largeurs : 320 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `ressources.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (12)

- **section sans visuel** — `/` — section#bilan « Le bilan explore ces cinq terrains. Deux façons de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#packs « Un accompagnement dans la durée En visio, des séan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#temoignages « Ils et elles témoignent Extraits fidèles d’avis la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#questions « Questions fréquentes Complémentaire d’un suivi méd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/a-propos` — section#pratique « Ce qu’elle pratique 1 Troubles digestifs et Candid » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/a-propos` — section#appel « Faisons connaissance. Quinze minutes, gratuites, p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/consultations` — section#decouverte « Avant tout : l’appel découverte Quinze minutes au  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/consultations` — section#visio « En visio, depuis la France et l’Europe Par Google  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/consultations` — section#questions « Questions fréquentes Complémentaire d’un suivi méd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/consultations` — section#appel « Vous hésitez entre deux formules ? C’est exactemen » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#rendez-vous « Votre demande de rendez-vous Trois étapes : le ren » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/ressources` — section#appel « Un guide ne remplace pas un échange. L’appel décou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.consulter-grille:nth-of-type(2) > article.voie-carte:nth-of-type(1) > figure.media.voie-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.consulter-grille:nth-of-type(2) > article.voie-carte:nth-of-type(2) > figure.media.voie-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.fin-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — section#debut > figure.media.apropos-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — section#approche > div.conteneur.approche-grille > figure.media.approche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/consultations` — section#debut > div.bandeau-cadre:nth-of-type(2) > figure.media.tarifs-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/consultations` — div.conteneur > div.sejours-grille:nth-of-type(2) > figure.media.sejours-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.conteneur.contact-tete-grille > figure.media.contact-porte > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### photo moyenne affichée en très grand (1)

- **photo moyenne affichée en très grand** — `/a-propos` — div.conteneur.lieu-grille > figure.media.lieu-media > picture > img « La salle de soins du cabinet d’Agadir » — cabinet-agadir (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### typographie française (2)

- **typographie française** — `/consultations` — li#drainage > p.soin-contre:nth-of-type(2) > strong « Contre-indications : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/consultations` — li#miltaled > p.soin-contre:nth-of-type(2) > strong « Contre-indications : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (8.8 %), voir comparaisons/rechargement-*.png _(1366×768)_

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
- Audit standard : étapes lourdes sur /, /consultations, /contact, /ressources.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2690 ms depuis le premier octet
- Ouverture /consultations (1366×768) : 2786 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2587 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /ressources (1366×768) : 2546 ms depuis le premier octet
- Ouverture / (390×844) : 2642 ms depuis le premier octet
- Ouverture /consultations (390×844) : 2792 ms depuis le premier octet
- Ouverture /contact (390×844) : 2625 ms depuis le premier octet
- Ouverture /ressources (390×844) : 2574 ms depuis le premier octet
- Bords de l’écran : 331 images d’intro, 22 de voile et 107 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /ressources : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /consultations : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /ressources : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 489, tâche la plus longue 0 ms
- Fluidité /consultations 1366×768 (molette) : 0 % d'images lentes sur 290, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 171, tâche la plus longue 0 ms
- Fluidité /ressources 1366×768 (molette) : 0 % d'images lentes sur 168, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /consultations 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /ressources 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 10 bougent au défilement
- mouvement /consultations 1366×768 : 7 section(s) sur 8 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement /ressources 1366×768 : 2 section(s) sur 4 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 10 bougent au défilement
- mouvement /consultations 390×844 : 7 section(s) sur 8 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 3 bougent au défilement
- mouvement /ressources 390×844 : 2 section(s) sur 4 bougent au défilement
- Vitesse / : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /a-propos : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /consultations : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /ressources : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures
```

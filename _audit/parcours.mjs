/* Parcours propres au projet Ursula Pires : panier (total, deux onglets, donnée abîmée), filtres (adresse),
   demande de rendez-vous (préremplie, étapes, erreurs, pas de double envoi). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Panier : deux ajouts, total exact, deux onglets synchronisés, donnée abîmée sans blocage. */
    await page.goto(BASE + '/ressources', { waitUntil: 'load' });
    await attendrePret(page);
    await page.evaluate(() => localStorage.removeItem('ursula:panier'));
    await page.reload({ waitUntil: 'load' }); await attendrePret(page);
    await page.locator('#candida [data-ajouter]').click();
    await page.locator('#portrait-pdf [data-ajouter]').click();
    await attendre(300);
    const total = await page.evaluate(() => { document.querySelector('[data-panier-ouvrir]').click(); return document.querySelector('[data-panier-total]').textContent.replace(/\s/g, ''); });
    if (total !== '86€') R.echec('panier', `total affiché ${total} au lieu de 86 €`, { page: '/ressources', taille: '390×844' });
    await page.keyboard.press('Escape');
    await attendre(200);
    if (await page.locator('[data-panier]').isVisible()) R.echec('panier', 'Échap ne ferme pas le panier', { page: '/ressources' });
    const autre = await ctx.newPage();
    await autre.goto(BASE + '/ressources', { waitUntil: 'load' }); await attendrePret(autre);
    const compteAutre = await autre.evaluate(() => document.querySelector('[data-panier-compte]').textContent);
    if (compteAutre !== '2') R.echec('panier', `l'autre onglet affiche ${compteAutre} article(s) au lieu de 2`, { page: '/ressources' });
    await autre.close();
    await page.evaluate(() => localStorage.setItem('ursula:panier', '{abîmé'));
    await page.reload({ waitUntil: 'load' });
    if ((await attendrePret(page)) === 'jamais-pret') R.echec('panier', 'une donnée abîmée bloque le site', { page: '/ressources' });
    const compte = await page.evaluate(() => document.querySelector('[data-panier-compte]').textContent);
    if (compte !== '0') R.echec('panier', `donnée abîmée : compte ${compte} au lieu de 0`, { page: '/ressources' });

    /* Filtres : ?filtre=pack ne montre que les packs. */
    await page.goto(BASE + '/ressources?filtre=pack', { waitUntil: 'load' }); await attendrePret(page);
    const visibles = await page.evaluate(() => [...document.querySelectorAll('[data-produits] > .produit')].filter((p) => !p.hidden).map((p) => p.dataset.type));
    if (!visibles.length || visibles.some((t) => t !== 'pack')) R.echec('filtres', `?filtre=pack montre : ${visibles.join(', ')}`, { page: '/ressources' });

    /* Rendez-vous : prérempli par l'adresse, étapes, erreurs, envoi unique. */
    await page.goto(BASE + '/contact?type=pack&pack=premium#rendez-vous', { waitUntil: 'load' }); await attendrePret(page);
    const pre = await page.evaluate(() => ({ type: document.querySelector('input[name="type"]:checked')?.value, pack: document.querySelector('#f-pack').value, recap: document.querySelector('[data-recap="type"]').textContent }));
    if (pre.type !== 'pack' || pre.pack !== 'premium' || !/Premium/.test(pre.recap)) R.echec('rendez-vous', `préremplissage : ${JSON.stringify(pre)}`, { page: '/contact' });
    await page.locator('[data-etape="1"] [data-suivant]').click(); await attendre(500);
    await page.locator('[data-etape="2"] [data-suivant]').click(); await attendre(500);
    await page.locator('[data-etape="3"] button[type="submit"]').click(); await attendre(200);
    const erreurs = await page.locator('.champ-erreur').count();
    if (erreurs < 2) R.echec('rendez-vous', 'champs vides acceptés sans erreur', { page: '/contact' });
    await page.fill('#f-nom', 'Camille Martin'); await page.fill('#f-email', 'camille@exemple.fr');
    await page.locator('[data-etape="3"] button[type="submit"]').dblclick(); await attendre(300);
    const fin = await page.evaluate(() => ({ msg: !document.querySelector('[data-rdv-message]').hidden, bloque: document.querySelector('[data-etape="3"] button[type="submit"]').disabled }));
    if (!fin.msg || !fin.bloque) R.echec('rendez-vous', `envoi simulé : ${JSON.stringify(fin)}`, { page: '/contact' });
  } finally { await ctx.close(); }
}

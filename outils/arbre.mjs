#!/usr/bin/env node
/* Écrit assets/images/arbre.svg (feuillage, branches, tronc de l'arbre du moment de l'accueil) depuis source/gabarits/arbre.mjs. */
import { writeFileSync } from 'node:fs';
import { canopee } from '../source/gabarits/arbre.mjs';
const svg = canopee();
writeFileSync(new URL('../assets/images/arbre.svg', import.meta.url), svg);
console.log(`assets/images/arbre.svg : ${(svg.length / 1024).toFixed(0)} Ko`);

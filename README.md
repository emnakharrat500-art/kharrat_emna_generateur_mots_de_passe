# 🔐 Générateur de mots de passe
 
Application web qui génère des mots de passe aléatoires selon des critères choisis.
 
**Lien GitHub Pages :** https://emnakharrat500-art.github.io/kharrat_emna_generateur_mots_de_passe/
 
## Fonctionnalités principales
- Longueur réglable de 6 à 40 caractères
- Choix : majuscules, minuscules, chiffres, symboles
- Exclusion des caractères ambigus (O 0 I l 1)
- Copie en un clic, animations CSS, interface responsive
 
## Technologies
HTML, CSS et JavaScript pur, sans framework. Une seule page : `index.html` (avec `style.css` et `script.js`).
 
## Nouveautés explorées
_À compléter avec ce que tu as réellement appris. Pistes présentes dans le code :_
- API Clipboard (`navigator.clipboard`)
- Animations avec `@keyframes` et `transition`
- Mélange de Fisher-Yates
 
## Difficultés rencontrées
_À compléter avec tes propres difficultés._
 
## Solutions apportées
_À compléter : pour chaque difficulté, comment tu l'as résolue (recherche, test, documentation)._
 
## Limites
`Math.random` n'est pas sûr sur le plan cryptographique (utiliser `crypto.getRandomValues` en production).
 

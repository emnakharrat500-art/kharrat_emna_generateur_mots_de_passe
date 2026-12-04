// Ensembles de caractères disponibles
const CARACTERES = {
  majuscules: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  minuscules: "abcdefghijklmnopqrstuvwxyz",
  chiffres: "0123456789",
  symboles: "!@#$%^&*()-_=+[]{};:,.?"
};
const AMBIGUS = "O0Il1";
 
// Récupération des éléments du DOM
const $ = (id) => document.getElementById(id);
const sortie = $("motDePasse");
const zoneResultat = $("resultat");
const curseur = $("longueur");
const btnGenerer = $("btnGenerer");
const btnCopier = $("btnCopier");
 
// Entier aléatoire entre 0 et max - 1
function entierAleatoire(max) {
  return Math.floor(Math.random() * max);
}
 
function caractereAleatoire(chaine) {
  return chaine[entierAleatoire(chaine.length)];
}
 
// Mélange de Fisher-Yates
function melanger(tableau) {
  for (let i = tableau.length - 1; i > 0; i--) {
    const j = entierAleatoire(i + 1);
    [tableau[i], tableau[j]] = [tableau[j], tableau[i]];
  }
  return tableau;
}
 
// Liste des ensembles cochés par l'utilisateur
function ensemblesChoisis() {
  const exclure = $("ambigus").checked;
  return Object.keys(CARACTERES)
    .filter((cle) => $(cle).checked)
    .map((cle) => {
      const chaine = CARACTERES[cle];
      return exclure ? [...chaine].filter((c) => !AMBIGUS.includes(c)).join("") : chaine;
    });
}
 
function genererMotDePasse(longueur, ensembles) {
  // 1) Au moins un caractère de chaque type choisi
  const resultat = ensembles.map(caractereAleatoire);
  // 2) On complète avec l'ensemble de tous les caractères
  const tous = ensembles.join("");
  while (resultat.length < longueur) {
    resultat.push(caractereAleatoire(tous));
  }
  // 3) On mélange pour que l'ordre ne soit pas prévisible
  return melanger(resultat).join("");
}
 
function mettreAJour() {
  const longueur = Number(curseur.value);
  const ensembles = ensemblesChoisis();
  $("valeurLongueur").textContent = longueur;
 
  if (ensembles.length === 0) {
    sortie.textContent = "";
    $("erreur").textContent = "Coche au moins un type de caractères.";
    btnCopier.disabled = true;
    return;
  }
 
  $("erreur").textContent = "";
  btnCopier.disabled = false;
  sortie.textContent = genererMotDePasse(longueur, ensembles);
}
 
// Événements
btnGenerer.addEventListener("click", mettreAJour);
curseur.addEventListener("input", mettreAJour);
document.querySelectorAll('input[type="checkbox"]').forEach((c) =>
  c.addEventListener("change", mettreAJour)
);
 
// Premier mot de passe au chargement
mettreAJour();
 

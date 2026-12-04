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
    animer(document.querySelector("fieldset"), "secoue");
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
let minuterieToast;
let minuterieCopie;

// Relance une animation CSS en retirant puis remettant la classe
function animer(element, classe) {
  element.classList.remove(classe);
  void element.offsetWidth; // force le navigateur à recalculer
  element.classList.add(classe);
}

function afficherToast(message, echec = false) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.toggle("echec", echec);
  toast.classList.add("visible");
  clearTimeout(minuterieToast);
  minuterieToast = setTimeout(() => toast.classList.remove("visible"), 2000);
}

function reinitialiserBoutonCopier() {
  clearTimeout(minuterieCopie);
  btnCopier.classList.remove("ok");
  btnCopier.textContent = "📋 Copier";
}

async function copier() {
  if (!sortie.textContent) return;
  try {
    await navigator.clipboard.writeText(sortie.textContent);
    reinitialiserBoutonCopier();
    btnCopier.textContent = "✅ Copié !";
    animer(btnCopier, "ok");
    minuterieCopie = setTimeout(reinitialiserBoutonCopier, 1500);
    afficherToast("Mot de passe copié !");
  } catch {
    // Si le navigateur refuse, on sélectionne le texte pour une copie manuelle
    window.getSelection().selectAllChildren(sortie);
    afficherToast("Copie impossible : fais Ctrl+C", true);
  }
}

btnCopier.addEventListener("click", copier);

Win tcollih : fi script.js (mode ✏️), fou9 el ligne // Premier mot de passe au chargement.

Ba3d Commit changes... → message : Copie du mot de passe avec notification

Ba3dha style.css → ✏️ → colli hedha fil e5er :

css
.btn-copier.ok { background: #15803d; }

/* Notification */
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  padding: 12px 20px;
  background: #15803d;
  border-radius: 10px;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 30px);
  transition: opacity .3s, transform .3s;
  white-space: nowrap;
}
.toast.visible { opacity: 1; transform: translate(-50%, 0); }
.toast.echec { background: #b91c1c; } 
btnGenerer.addEventListener("click", () => {
  reinitialiserBoutonCopier();
  animer(zoneResultat, "nouveau");
});

// Premier mot de passe au chargement
mettreAJour();
 

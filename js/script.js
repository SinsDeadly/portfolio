// Petit raccourci : crée une balise avec une classe et un texte.
// textContent (et non innerHTML) évite d'injecter du HTML par erreur.
function creer(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte) element.textContent = texte;
  return element;
}

function creerLien(texte, url) {
  const lien = creer("a", "bouton", texte);
  lien.href = url;
  return lien;
}

/* ---------- 1. L'éditeur de code ---------- */
const barres = document.querySelectorAll(".barres button");
const panneaux = document.querySelectorAll(".panneau");

function choisirEtape(etape) {
  barres.forEach((barre) => {
    barre.setAttribute("aria-pressed", barre.dataset.etape === etape);
  });
  panneaux.forEach((panneau) => {
    panneau.hidden = panneau.id !== etape;
  });
}

barres.forEach((barre) => {
  barre.addEventListener("click", () => choisirEtape(barre.dataset.etape));
});
choisirEtape("cadrer");

/* ---------- 2. Les projets ---------- */
const liste = document.getElementById("liste-projets");
const precedent = document.getElementById("precedent");
const suivant = document.getElementById("suivant");

function creerProjet(projet) {
  const article = creer("article", "projet");

  // Une capture d'écran si elle existe, sinon le dessin
  const visuel = creer("div", "visuel " + projet.visuel);
  if (projet.image) {
    const image = creer("img");
    image.src = projet.image;
    image.alt = "Aperçu du projet " + projet.titre;
    visuel.append(image);
  } else {
    visuel.innerHTML = VISUELS[projet.visuel] || "";
  }

  const corps = creer("div", "corps");
  const texte = creer("div");
  texte.append(creer("h3", "", projet.titre));
  if (projet.resume) texte.append(creer("p", "", projet.resume));

  const infos = creer("div", "infos");
  if (projet.statut) {
    const statut = creer("p", "statut", projet.statut);
    statut.dataset.statut = projet.statut;
    infos.append(statut);
  }
  if (projet.technos.length > 0) infos.append(creer("p", "", projet.technos.join(", ")));

  corps.append(texte, infos);
  article.append(visuel, corps);

  // L'étude de cas n'apparaît que si elle est remplie
  const parties = Object.entries(projet.etude);
  if (parties.length > 0) {
    const details = creer("details");
    details.append(creer("summary", "", "Lire l’étude de cas"));
    const contenu = creer("dl");
    parties.forEach(([titre, description]) => {
      const bloc = creer("div");
      bloc.append(creer("dt", "", titre), creer("dd", "", description));
      contenu.append(bloc);
    });
    details.append(contenu);
    corps.append(details);
  }

  if (projet.site || projet.code) {
    const liens = creer("div", "liens");
    if (projet.site) liens.append(creerLien("Voir le site", projet.site));
    if (projet.code) liens.append(creerLien("Voir le code", projet.code));
    corps.append(liens);
  }
  return article;
}

liste.append(...PROJETS.map(creerProjet));

// Les flèches avancent ou reculent d'une carte (largeur + espace entre deux cartes)
function defiler(sens) {
  const carte = liste.querySelector(".projet");
  const espace = parseFloat(getComputedStyle(liste).columnGap);
  liste.scrollBy({ left: sens * (carte.offsetWidth + espace) });
}

// Une flèche est désactivée quand on est arrivé au bout
function majFleches() {
  const fin = liste.scrollWidth - liste.clientWidth;
  precedent.disabled = liste.scrollLeft <= 2;
  suivant.disabled = liste.scrollLeft >= fin - 2;
}

precedent.addEventListener("click", () => defiler(-1));
suivant.addEventListener("click", () => defiler(1));
liste.addEventListener("scroll", majFleches);
window.addEventListener("resize", majFleches);
majFleches();

/* ---------- 3. Le contact ---------- */
const zoneContact = document.getElementById("liens-contact");
if (CONTACT.email) zoneContact.append(creerLien("M’écrire un e-mail", "mailto:" + CONTACT.email));
if (CONTACT.linkedin) zoneContact.append(creerLien("Voir mon LinkedIn", CONTACT.linkedin));
if (CONTACT.github) zoneContact.append(creerLien("Voir mon GitHub", CONTACT.github));
if (CONTACT.cv) zoneContact.append(creerLien("Télécharger mon CV", CONTACT.cv));
if (!zoneContact.children.length) {
  zoneContact.append(creer("p", "", "Mes coordonnées seront bientôt disponibles ici."));
}

document.getElementById("annee").textContent = new Date().getFullYear();

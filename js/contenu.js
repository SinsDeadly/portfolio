/* =====================================================
   LE SEUL FICHIER À MODIFIER POUR METTRE LE SITE À JOUR
   ===================================================== */

// Une ligne laissée vide ("") n'est pas affichée sur le site.
const CONTACT = {
  email: "killianfoukamene91@gmail.com",
  linkedin: "https://www.linkedin.com/in/killian-foukamene-824020252", // ex. "https://www.linkedin.com/in/ton-profil"
  github: "https://github.com/SinsDeadly", // ex. "https://github.com/ton-pseudo"
  cv: ""        // ex. "cv.pdf" (fichier placé à côté de index.html)
};

/* Pour ajouter un projet : copie un bloc { ... }, puis change les textes.
   statut : "En ligne", "En cours" ou "En préparation"
   etude  : les parties de l'étude de cas (ajoutes-en ou retires-en librement)
   visuel : "planning", "taches", "vitrine", "graphique" ou "encours" (dessins de js/visuels.js)
   image  : une capture du projet, ex. "img/projet.jpg" ; elle remplace le dessin
   site / code : liens, laisse "" si tu n'en as pas */
const PROJETS = [
  {
    titre: "Ma première page web",
    visuel: "vitrine",
    image: "img/premiere-page.jpg",
    resume: "Mon tout premier site, en HTML, CSS et un peu de JavaScript : ma première initiation au développement. Les informations affichées ne sont pas toutes réelles, elles servent à remplir les champs.",
    statut: "",
    technos: ["HTML", "CSS", "JavaScript"],
    etude: {},
    site: "projets/premiere-page/index.html",
    code: ""
  },
  {
    titre: "AzerType",
    visuel: "vitrine",
    image: "img/azertype.jpg",
    resume: "Un jeu pour apprendre à taper plus vite au clavier, réalisé en suivant un cours OpenClassrooms pour m’initier à JavaScript.",
    statut: "",
    technos: ["HTML", "CSS", "JavaScript"],
    etude: {},
    site: "projets/azertype/index.html",
    code: ""
  },
  {
    titre: "Fim Café",
    visuel: "vitrine",
    image: "img/fim-cafe.jpg",
    resume: "Un entraînement : un site vitrine de deux pages, une page d’accueil et une page « À propos », pour mettre en pratique de nouvelles fonctionnalités apprises en HTML et CSS.",
    statut: "",
    technos: ["HTML", "CSS"],
    etude: {},
    site: "projets/fim-cafe/home.html",
    code: ""
  },
  {
    titre: "Projet en cours",
    visuel: "encours",
    image: "",
    resume: "",
    statut: "",
    technos: [],
    etude: {},
    site: "",
    code: ""
  }
];

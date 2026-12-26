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
    etude: {
      "Contexte": "Un travail pratique réalisé en cours : créer une page de présentation.",
      "Ce que j’ai pratiqué": "La structure en HTML, les grilles en CSS et une frise qui s’anime au défilement en JavaScript.",
      "Ce que je ferais autrement": "Adapter la frise au mobile et mieux hiérarchiser les titres."
    },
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
    etude: {
      "Contexte": "Un projet de cours, fait pour découvrir JavaScript. L’idée et la base du jeu viennent d’OpenClassrooms.",
      "Ce que j’ai pratiqué": "Les fonctions, les événements, la mise à jour de la page en direct et la vérification d’un formulaire.",
      "Prochaine étape": "Ajouter un chronomètre et plus de mots."
    },
    site: "projets/azertype/index.html",
    code: "https://github.com/SinsDeadly/Apprentissage-Javascript-Jeu-"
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

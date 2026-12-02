/**
 * TOUTES les informations de la page sont ici.
 * Tout ce qui est marqué [À COMPLÉTER] doit être remplacé par vous.
 */

// Adresse du site en ligne (sert à l’aperçu WhatsApp).
export const siteUrl = "https://istumo-siteweb.vercel.app";

export const auteur = {
  nom: "itsumo",
  bio: "4+ ans d’expérience en développement",
  // Déposez votre photo dans public/images/ avec ce nom.
  // Tant qu’elle manque, un rond « i » s’affiche à la place.
  photo: "/images/photo.jpg",
  photoAlt: "Photo de profil itsumo",
};

function avecUtm(url: string) {
  const u = new URL(url);
  u.searchParams.set("utm_source", "site");
  u.searchParams.set("utm_medium", "bio");
  return u.toString();
}

// Page de vente du guide payant (premier écran et sections suivantes).
export const vente = {
  surtitre: "Guide pratique · Édition 2026",
  titre: "Crée ton premier site vitrine avec l’IA, même si tu n’as jamais codé",
  description:
    "Construis le site d’Élégance Coiffure avec Claude, du premier prompt à la mise en ligne, directement depuis ton navigateur.",
  bouton: "Acheter le guide · 6 500 FCFA",
};

// Lien vers les exemples de sites (Jordan Studio).
export const jordanStudio = {
  texte: "Voir mes créations sur Jordan Studio",
  url: "https://jordan-studio.vercel.app/#modeles",
};

// Question facultative sous le premier écran.
export const projection = {
  question: "Pour qui veux-tu créer ton premier site ?",
  options: [
    {
      id: "activite",
      label: "Pour mon activité",
      reponse: "Crée une vitrine qui présente tes services et permet à tes clients de te contacter sur WhatsApp.",
    },
    {
      id: "client",
      label: "Pour un client",
      reponse: "Pars d’un projet concret et adapte sa structure à l’activité de ton client.",
    },
    {
      id: "apprendre",
      label: "Pour apprendre",
      reponse: "Reproduis le site d’Élégance Coiffure étape par étape et publie ton premier projet.",
    },
  ],
};

// Ce que contient le guide payant (chiffres affichés en grand).
export const chiffres = [
  { valeur: "15", unite: "prompts", texte: "à adapter dans Claude pour construire le site." },
  { valeur: "1", unite: "projet de départ", texte: "Next.js prêt à ouvrir dans le navigateur." },
  { valeur: "103", unite: "pages", texte: "pour suivre le tutoriel du premier prompt à la publication." },
];

// Outils utilisés dans le guide (tels qu’indiqués sur la couverture).
export const outils = ["Claude", "Next.js", "Codespaces", "Vercel"];

// Guide GRATUIT, proposé plus bas pour découvrir l’IA.
export const produitGratuit = {
  titre: "Devenir AI-friendly",
  sousTitre: "L’IA au quotidien, expliquée simplement, même si tu pars de zéro.",
  points: ["53 pages", "Méthode CADRE", "40 prompts", "Défi 30 jours"],
  // Ce que contient le guide (liste dépliable).
  contenu: [
    "La méthode CADRE pour bien parler à l’IA",
    "Écrire messages et lettres en quelques secondes",
    "Organiser sa semaine et son budget",
    "Apprendre n’importe quoi avec l’IA",
    "Résoudre un problème du quotidien à partir d’une photo",
    "Aider les enfants à faire leurs devoirs",
    "Gagner du temps au travail",
    "Vérifier les réponses et protéger ses données",
  ],
  bonus: "Bonus : 40 prompts, fiche mémo pour téléphone, comparatif Claude / ChatGPT / Gemini",
  bouton: "Télécharger gratuitement",
  lien: avecUtm("https://ghgzolkz.mychariow.shop/prd_2jfdyzb5"),
  image: "/images/couverture-gratuit.png",
  imageAlt: "Couverture du guide gratuit « Devenir AI-friendly »",
};

// Guide PAYANT, produit principal de la page.
export const produit = {
  titre: "Créer son site web avec l’IA",
  sousTitre: "De l’idée à la mise en ligne, sans savoir coder et sans rien installer.",
  points: ["103 pages", "15 prompts", "Projet prêt"],
  prix: "6 500 FCFA",
  // Ancien prix affiché barré (mettez "" pour le masquer).
  ancienPrix: "13 000 FCFA",
  bouton: "Obtenir le guide",
  lien: avecUtm("https://ghgzolkz.mychariow.shop/prd_6eiixtwc"),
  image: "/images/couverture.png",
  imageAlt: "Couverture du guide « Créer son site web avec l’IA »",
};

// Code promo de lancement, affiché à l’arrivée puis en bandeau en haut de page.
// Le compte à rebours dure `dureeHeures` à partir de la première visite de chaque
// personne (mémorisé dans son navigateur). Pour que la limite soit réelle, réglez
// aussi le code sur Chariow : 100 utilisations maximum (et une date de fin).
// Mettez `actif: false` pour retirer l’offre de la page.
export const promo = {
  actif: true,
  code: "Y0J5O5XWFKW0",
  reduction: "50 %",
  prixAvecCode: "6 500 FCFA",
  places: 100,
  dureeHeures: 6,
};

// Les autres boutons, sous le produit (mettez-en 1 ou 2, pas plus).
export const liens = [
  { titre: "Mes vidéos TikTok", url: "https://www.tiktok.com/@istumoai" },
];

// Témoignages (bandeau à faire glisser, en bas de la page).
// Les avis marqués `exemple: true` sont FICTIFS.
// Phase « aperçu entre amis » : ils s'affichent aussi en ligne, et la page est
// masquée de Google. Avant de partager la page au public, passez cette valeur
// à false : les avis fictifs disparaissent et Google peut référencer la page.
export const apercuAmis = false;

export const temoignages: { texte: string; nom: string; activite: string; exemple?: boolean }[] = [
  {
    texte: "J’ai vendu mon premier site à un restaurant de mon quartier, deux semaines après avoir commencé le guide.",
    nom: "",
    activite: "Freelance débutant",
    exemple: true,
  },
  {
    texte: "Je n’avais jamais codé. Le site de mon salon est en ligne et mes clientes réservent sur WhatsApp.",
    nom: "",
    activite: "Salon de coiffure",
    exemple: true,
  },
  {
    texte: "Avec les prompts du guide, j’ai livré mon premier site client et je l’ai facturé.",
    nom: "",
    activite: "Graphiste freelance",
    exemple: true,
  },
  {
    texte: "J’ai créé le site de ma boutique en un week-end, sans rien payer à une agence.",
    nom: "",
    activite: "Boutique de vêtements",
    exemple: true,
  },
  {
    texte: "Mon premier site vendu a remboursé le guide plusieurs fois.",
    nom: "",
    activite: "Étudiant",
    exemple: true,
  },
];

// Adresse e-mail affichée sous le nom, pour les questions.
export const email = "nyjordan237@gmail.com";

export const seo = {
  title: "Créer son site web avec l’IA · Guide pratique itsumo",
  description:
    "Crée ton premier site vitrine avec l’IA, même si tu n’as jamais codé : 103 pages, 15 prompts et un projet Next.js prêt à ouvrir dans ton navigateur. 6 500 FCFA.",
  // Image de partage existante (couverture du guide).
  image: "/images/couverture.png",
  imageLargeur: 760,
  imageHauteur: 560,
  imageAlt: "Couverture du guide « Créer son site web avec l’IA »",
};

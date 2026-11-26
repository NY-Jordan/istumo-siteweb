/**
 * TOUTES les informations de la page sont ici.
 * Tout ce qui est marqué [À COMPLÉTER] doit être remplacé par vous.
 */

// Adresse du site en ligne (sert à l’aperçu WhatsApp).
export const siteUrl = "https://istumo-siteweb.vercel.app";

export const auteur = {
  nom: "itsumo",
  bio: "Développeur · +4 ans d’expérience",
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

// Accroche principale, en haut de la page.
export const accroche = {
  surtitre: "Guides pratiques · Édition 2026",
  titre: "L’IA, enfin simple.",
  titreAccent: "Commencez gratuitement.",
};

// 1) Le produit GRATUIT, mis en avant en premier.
export const produitGratuit = {
  titre: "Devenir AI-friendly",
  sousTitre: "L’IA au quotidien, expliquée simplement, même si vous partez de zéro.",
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

// 2) Le produit PAYANT, en dessous.
export const produit = {
  titre: "Créer son site web avec l’IA",
  sousTitre: "De l’idée à la mise en ligne, sans savoir coder et sans rien installer.",
  points: ["103 pages", "15 prompts", "Projet prêt"],
  prix: "5 500 FCFA",
  // Ancien prix affiché barré (mettez "" pour le masquer).
  ancienPrix: "8 700 FCFA",
  bouton: "Obtenir le guide",
  lien: avecUtm("https://ghgzolkz.mychariow.shop/prd_6eiixtwc"),
  image: "/images/couverture.png",
  imageAlt: "Couverture du guide « Créer son site web avec l’IA »",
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
export const apercuAmis = true;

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
  title: "itsumo · L’IA, enfin simple : guide gratuit",
  description: "Téléchargez gratuitement « Devenir AI-friendly », le guide pour utiliser l’IA au quotidien. Puis créez votre site web avec l’IA, sans savoir coder.",
  image: "/images/vignette.png", // 1080×1080, à déposer dans public/images/
};

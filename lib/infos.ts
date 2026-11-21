/**
 * TOUTES les informations de la page sont ici.
 * Tout ce qui est marqué [À COMPLÉTER] doit être remplacé par vous.
 */

// Adresse définitive du site (sert à l’aperçu WhatsApp). [À COMPLÉTER]
export const siteUrl = "http://localhost:3000";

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

// Le produit, mis en avant en grand.
export const produit = {
  titre: "Créer son site web avec l’IA",
  sousTitre: "Le guide pas à pas, sans savoir coder",
  prix: "8 700 FCFA",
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
  title: "itsumo · Développeur",
  description: "Développeur, +4 ans d’expérience. Mon guide : Créer son site web avec l’IA.",
  image: "/images/vignette.png", // 1080×1080, à déposer dans public/images/
};

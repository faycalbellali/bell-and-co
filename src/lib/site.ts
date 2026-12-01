export const site = {
  name: "Bell & Co",
  url: "https://bellandco.agency",
  tagline: "Création d’applications mobiles, logiciels & accompagnement informatique",
  description:
    "Bell & Co — agence digitale au Maroc. Création d’applications mobiles, développement de logiciels sur mesure et accompagnement informatique pour entreprises.",
  keywords: [
    "application mobile",
    "création application mobile",
    "développement application mobile Maroc",
    "développement logiciel",
    "logiciel sur mesure",
    "agence digitale Maroc",
    "agence web Maroc",
    "accompagnement informatique",
    "développement app",
    "création logiciel métier",
    "Bell & Co",
  ],
  email: "contact@bellandco.io",
  phoneDisplay: "+212 707-468720",
  phoneTel: "+212707468720",
  whatsapp: "212707468720",
  city: "Maroc",
  social: {
    linkedin: "#",
    instagram: "#",
  },
} as const;

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export const images = {
  hero: "/images/bell-hero.jpg",
  about: "/images/bell-about.jpg",
} as const;

export const services = [
  {
    slug: "apps",
    title: "Création d’applications mobiles & web",
    summary:
      "Applications mobiles et web pensées pour vos utilisateurs et vos process métier — iOS, Android et responsive.",
    image: "/images/bell-apps.jpg",
    points: [
      "Applications mobiles",
      "Apps web & interfaces",
      "Parcours utilisateur soignés",
    ],
  },
  {
    slug: "logiciels",
    title: "Développement de logiciels sur mesure",
    summary:
      "Logiciels métiers et plateformes adaptés à votre façon de travailler, de la conception à la mise en production.",
    image: "/images/bell-software.jpg",
    points: [
      "Logiciels métiers",
      "Automatisation",
      "Intégrations systèmes",
    ],
  },
  {
    slug: "accompagnement",
    title: "Accompagnement informatique",
    summary:
      "Conseil, déploiement et suivi pour faire avancer vos projets digitaux sereinement au Maroc.",
    image: "/images/bell-accompagnement.jpg",
    points: [
      "Cadrage & conseil IT",
      "Déploiement",
      "Support & évolution",
    ],
  },
] as const;

export const projects = [
  {
    slug: "si-dentaire",
    title: "SI Dentaire",
    category: "Logiciel métier",
    summary:
      "Système d’information pour cabinets dentaires — agenda, patients, schéma FDI, facturation.",
    status: "En cours",
    image: "/images/si-dentaire.png",
  },
  {
    slug: "si-ortho",
    title: "Ortho",
    category: "Logiciel métier",
    summary:
      "SI cabinet d’ophtalmologie / orthoptie — file d’attente, consultations, parcours patient.",
    status: "En cours",
    image: "/images/si-ortho.png",
  },
] as const;

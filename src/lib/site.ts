export const site = {
  name: "Bell & Co",
  tagline: "Création d’apps, logiciels & accompagnement informatique",
  description:
    "Bell & Co conçoit des applications, des logiciels et accompagne les entreprises dans leur transformation informatique.",
  email: "contact@bellandco.io",
  phoneDisplay: "06 34 47 12 78",
  phoneTel: "+212634471278",
  whatsapp: "212634471278",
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
    title: "Création d’applications",
    summary:
      "Applications web et mobiles pensées pour vos utilisateurs et vos process métier.",
    image: "/images/bell-apps.jpg",
    points: [
      "Apps web & mobile",
      "Interfaces claires et performantes",
      "Parcours utilisateur soignés",
    ],
  },
  {
    slug: "logiciels",
    title: "Logiciels sur mesure",
    summary:
      "Outils internes et plateformes métier adaptés à votre façon de travailler.",
    image: "/images/bell-software.jpg",
    points: [
      "Outils métier",
      "Automatisation",
      "Intégrations systèmes",
    ],
  },
  {
    slug: "accompagnement",
    title: "Accompagnement informatique",
    summary:
      "Conseil, mise en place et suivi pour faire avancer vos projets digitaux sereinement.",
    image: "/images/bell-accompagnement.jpg",
    points: [
      "Cadrage & conseil",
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

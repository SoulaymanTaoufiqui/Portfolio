export const profile = {
  firstName: "Soulayman",
  lastName: "Taoufiqui",
  role: "Technicien réseaux & systèmes",
  intro:
    "En alternance chez Maxi Market et en BTS SIO option SISR. Je monte des infrastructures qui tiennent, je les sécurise et je les documente. À côté, je construis mes propres produits.",
  location: "Les Lilas, 93",
  email: "soulaymantaoufiqui@gmail.com",
  linkedin: "https://www.linkedin.com/in/soulayman-taoufiqui-137799307",
  github: "https://github.com/SoulaymanTaoufiqui",
  status: "En alternance chez Maxi Market",
  about: [
    "Je suis venu à l'informatique par curiosité et j'y suis resté pour le concret : un réseau qui tient la charge, un poste qui démarre sans surprise, un service qui ne tombe pas un samedi de rush.",
    "Chez Maxi Market, un réseau de supermarchés grossistes en Île-de-France, je m'occupe du parc, de la sécurité des postes et des audits réseau des magasins, et je développe des outils pour l'entreprise. En dehors, je lance Ordya et LegalNova, je suis de près la sécurité et l'IA, et je garde un œil sur la Formule 1 et le rallye.",
  ],
  languages: [
    { name: "Français", level: "natif" },
    { name: "Anglais", level: "bilingue" },
    { name: "Arabe", level: "A2/B1" },
  ],
};

/* ───────── Épreuve E5 ───────── */

export const COMPETENCES = {
  patrimoine: "Gérer le patrimoine informatique",
  incidents: "Répondre aux incidents et aux demandes",
  presence: "Développer la présence en ligne",
  projet: "Travailler en mode projet",
  service: "Mettre à disposition un service",
  devpro: "Organiser son développement professionnel",
} as const;
export type Competence = keyof typeof COMPETENCES;

export type Realisation = {
  slug: string;
  n: number;
  title: string;
  summary: string;
  context: string;
  missions: string[];
  stack: string[];
  competences: Competence[];
  where: "Maxi Market" | "Formation";
  status: "disponible" | "en préparation" | "à réaliser";
  file?: string;
};

export const realisations: Realisation[] = [
  {
    slug: "imprimantes",
    n: 1,
    title: "Configuration et déploiement du parc d'impression",
    summary: "Laser, couleur et thermique : IP fixes, pilotes déployés par GPO, droits par service, documentation.",
    context:
      "Configurations différentes d'un poste à l'autre, adresses IP dynamiques qui coupaient les imprimantes, aucune documentation : à la caisse comme à la compta, une imprimante en panne bloque le travail. J'ai repris le parc de bout en bout.",
    missions: [
      "Inventaire complet du parc et état de chaque équipement",
      "Raccordement USB, RJ45 et Wi-Fi, adressage IP statique et réservations DHCP",
      "Déploiement des pilotes et des imprimantes par GPO depuis le serveur d'impression",
      "Files d'attente et droits d'accès par service",
      "Imprimantes thermiques de caisse Epson TM-T88 (ESC/POS)",
      "Maintenance préventive, documentation et formation des utilisateurs",
    ],
    stack: ["Windows Server", "Active Directory", "GPO", "DHCP", "Print Server", "ESC/POS"],
    competences: ["patrimoine", "incidents", "service"],
    where: "Maxi Market",
    status: "disponible",
    file: "/cr/Projet1_Imprimantes_CR.docx",
  },
  {
    slug: "maintenance",
    n: 2,
    title: "Maintenance et sécurité des postes de travail",
    summary: "Une vingtaine de postes Windows mis à jour, durcis et surveillés, des caisses jusqu'à la direction.",
    context:
      "Le parc mélange bureautique et encaissement : chaque panne touche directement l'activité, et un poste non patché suffit à ouvrir la porte à un ransomware. L'objectif était de passer d'une maintenance au cas par cas à un suivi régulier et documenté.",
    missions: [
      "Déploiement contrôlé des mises à jour Windows via WSUS",
      "Audit des pare-feux Windows et uniformisation par GPO",
      "Surveillance SMART des disques pour anticiper les pannes",
      "Suivi de Windows Defender, complété par Malwarebytes",
      "Support utilisateurs niveau 1 et 2, registre de maintenance",
    ],
    stack: ["WSUS", "Active Directory", "GPO", "PowerShell", "Windows Defender", "CrystalDiskInfo"],
    competences: ["patrimoine", "incidents", "service"],
    where: "Maxi Market",
    status: "disponible",
    file: "/cr/Projet2_Maintenance_CR.docx",
  },
  {
    slug: "maxi-family",
    n: 3,
    title: "La Maxi Family : programme de fidélité et cartes Wallet",
    summary: "Application de fidélité développée de A à Z, avec des cartes Google Wallet et Apple Wallet reliées au CRM.",
    context:
      "Les cartes plastiques se perdaient et les clients ne voyaient pas leurs points. J'ai conçu et développé La Maxi Family, une plateforme de fidélité, et intégré des cartes dématérialisées dans les téléphones des clients, synchronisées avec le CRM de l'enseigne.",
    missions: [
      "Conception et développement de l'application (Next.js, TypeScript)",
      "Base de données PostgreSQL avec Prisma",
      "Cartes Google Wallet et Apple Wallet via Google Cloud",
      "Synchronisation des points avec le CRM XL Centrale",
      "Mise en production et documentation",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Google Cloud", "Wallet API"],
    competences: ["presence", "projet", "service"],
    where: "Maxi Market",
    status: "en préparation",
  },
  {
    slug: "click-collect",
    n: 4,
    title: "Click & Collect des magasins d'Île-de-France",
    summary: "Commande en ligne, paiement, alerte du magasin et SMS au client quand la commande est prête.",
    context:
      "Maxi Market voulait permettre à ses clients de commander en ligne et de retirer leurs courses dans l'un de ses magasins d'Île-de-France (Argenteuil, Bobigny, Orly, Herblay), sans attendre en caisse.",
    missions: [
      "Catalogue, comptes clients et tunnel de commande avec retrait au plus tôt 3 h après la commande",
      "Paiement en ligne Stripe et facture",
      "Envoi de chaque commande au magasin concerné par un bot Telegram",
      "SMS au client quand la commande est prête (Twilio)",
      "Interface de suivi des commandes pour les équipes",
    ],
    stack: ["Next.js", "Stripe", "Telegram Bot API", "Twilio", "PostgreSQL"],
    competences: ["presence", "projet", "service"],
    where: "Maxi Market",
    status: "en préparation",
  },
  {
    slug: "audit-site",
    n: 5,
    title: "Audit de sécurité du site web de l'enseigne",
    summary: "Analyse des failles du site public et plan de correction.",
    context: "Le site de Maxi Market est la vitrine de l'enseigne et une porte d'entrée possible pour une attaque. J'en ai audité la sécurité.",
    missions: ["Analyse de la configuration et des en-têtes de sécurité", "Recherche de vulnérabilités connues", "Rapport et recommandations priorisées"],
    stack: ["Audit web", "HTTPS / TLS", "OWASP"],
    competences: ["presence", "incidents"],
    where: "Maxi Market",
    status: "en préparation",
  },
  {
    slug: "audit-reseau",
    n: 6,
    title: "Audit des infrastructures réseau des magasins",
    summary: "État des lieux du réseau de chaque magasin d'Île-de-France.",
    context: "Chaque magasin avait son réseau, monté au fil du temps. J'ai fait le tour des sites pour en dresser l'état et repérer les risques.",
    missions: ["Relevé des équipements et de la topologie de chaque site", "Repérage des points faibles", "Synthèse et préconisations"],
    stack: ["Cartographie réseau", "Switchs", "Routeurs", "Wi-Fi"],
    competences: ["patrimoine", "projet"],
    where: "Maxi Market",
    status: "en préparation",
  },
  {
    slug: "mises-a-jour",
    n: 7,
    title: "Mise à jour des logiciels et des composants du parc",
    summary: "Logiciels, pilotes et micrologiciels remis à jour sur l'ensemble du parc.",
    context: "Des versions anciennes et différentes d'un poste à l'autre, sources de pannes et de failles.",
    missions: ["Inventaire des versions installées", "Mise à jour des logiciels et des composants", "Suivi des interventions"],
    stack: ["Windows", "Pilotes", "Micrologiciels"],
    competences: ["patrimoine", "incidents"],
    where: "Maxi Market",
    status: "en préparation",
  },
  {
    slug: "erp",
    n: 8,
    title: "Inventaire des postes reliés à l'ERP",
    summary: "Vérification poste par poste des adresses IP et des informations de chaque machine ayant accès à l'ERP.",
    context: "Savoir précisément quelles machines accèdent à l'ERP, et avec quelle configuration, est la base de toute sécurisation.",
    missions: ["Passage sur chaque poste ayant accès à l'ERP", "Relevé et contrôle des adresses IP et des informations", "Mise à jour de l'inventaire"],
    stack: ["ERP", "Adressage IP", "Inventaire"],
    competences: ["patrimoine"],
    where: "Maxi Market",
    status: "en préparation",
  },
  {
    slug: "infra-fidelite",
    n: 9,
    title: "Infrastructure réseau du programme de fidélité",
    summary: "Réseau segmenté et sécurisé derrière la plateforme : VLAN, pare-feu, VPN.",
    context: "Pour porter La Maxi Family en production, il faut un réseau cloisonné entre les caisses, les serveurs et les invités, et des échanges chiffrés entre les sites.",
    missions: ["Segmentation en VLAN (admin, caisses, serveurs, invités)", "Pare-feu pfSense", "VPN site-à-site et chiffrement TLS"],
    stack: ["VLAN", "pfSense", "VPN", "TLS"],
    competences: ["projet", "service"],
    where: "Maxi Market",
    status: "à réaliser",
  },
  {
    slug: "portfolio",
    n: 10,
    title: "Portfolio et veille technologique",
    summary: "Ce site : conception, développement, mise en ligne et veille mise à jour chaque semaine.",
    context: "Présenter mon parcours et mes réalisations, et suivre l'actualité de mon métier.",
    missions: ["Développement en Next.js et TypeScript", "Déploiement continu sur Vercel depuis GitHub", "Veille automatique sur des sources officielles"],
    stack: ["Next.js", "TypeScript", "Vercel", "GitHub", "RSS"],
    competences: ["presence", "devpro"],
    where: "Formation",
    status: "en préparation",
  },
];

/* ───────── Projets perso ───────── */

export type Perso = { slug: string; name: string; tagline: string; built: string[]; url: string; host: string };

export const perso: Perso[] = [
  {
    slug: "ordya",
    name: "Ordya",
    tagline: "Le planning des équipes de restauration, qui trouve un remplaçant quand quelqu'un manque.",
    built: [
      "Application web de planning : semaines construites selon les besoins, les repos et les coupures",
      "Remplacement en un clic et échanges de services entre collègues, vérifiés automatiquement",
      "Suivi des heures supplémentaires avant la paie",
      "Site vitrine par métier et contenus vidéo pour les réseaux",
    ],
    url: "https://ordya.fr",
    host: "ordya.fr",
  },
  {
    slug: "legalnova",
    name: "LegalNova",
    tagline: "Créer son entreprise au Maroc à distance, 100 % en ligne.",
    built: [
      "Plateforme d'accompagnement aux démarches juridiques et administratives",
      "Parcours en ligne, de la demande jusqu'à la création de la société",
      "Identité visuelle noir, doré et blanc, et refonte de la page de présentation",
      "Mise en ligne sur Vercel avec son nom de domaine",
    ],
    url: "https://www.legalnova.ma",
    host: "legalnova.ma",
  },
];

/* ───────── Stack ───────── */

export const stack: { domain: string; tools: string[] }[] = [
  { domain: "Réseaux", tools: ["VLAN", "DHCP", "pfSense", "VPN", "Cisco"] },
  { domain: "Systèmes", tools: ["Windows Server", "Active Directory", "GPO", "WSUS", "PowerShell", "Linux"] },
  { domain: "Sécurité", tools: ["Windows Defender", "TLS", "Audit web", "RGPD"] },
  { domain: "Dev & cloud", tools: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Google Cloud", "Stripe"] },
];

/* ───────── Parcours ───────── */

export type Step = { period: string; title: string; place: string; kind: "école" | "travail"; current?: boolean };

export const path: Step[] = [
  { period: "Déc. 2025–aujourd'hui", title: "Alternant technicien réseaux & systèmes", place: "Maxi Market", kind: "travail", current: true },
  { period: "2025–2027", title: "BTS SIO, option SISR", place: "Aurlom", kind: "école", current: true },
  { period: "2024–2025", title: "BUT Réseaux et Télécommunications", place: "IUT", kind: "école" },
  { period: "Août 2024–déc. 2025", title: "Caissier, manutentionnaire, livreur", place: "Isla Food", kind: "travail" },
  { period: "2023–2024", title: "Bac spécialités maths et physique-chimie", place: "Lycée", kind: "école" },
  { period: "Été 2022", title: "Cuisinier, caissier", place: "Le Buffalo", kind: "travail" },
];

/* ───────── CV ───────── */

export const cv = {
  file: "/cv/CV_Soulayman_Taoufiqui.pdf",
  pitch:
    "Étudiant en BTS SIO option SISR en alternance, je me forme au quotidien comme technicien systèmes et réseaux chez Maxi Market : déploiement réseau, sécurisation des postes et maintenance du parc. Je vais au-delà de mes missions : j'ai conçu et développé La Maxi Family, une plateforme de fidélité, et intégré les cartes Google Wallet et Apple Wallet. Je souhaite poursuivre en alternance à l'ISCOD.",
  certification: { name: "Cisco Networking Basics", by: "Cisco Networking Academy" },
  skills: ["Windows Server, AD, GPO", "Cisco et réseaux", "Linux / Bash", "SQL, MySQL, PostgreSQL", "Next.js, TypeScript", "Google Cloud", "HTML, CSS, JS, PHP"],
  qualities: ["Autonome", "Force de proposition", "Rigoureux", "Adaptable"],
  interests: ["IA et LLM", "Formule 1 et rallye", "Musculation", "Randonnée"],
};

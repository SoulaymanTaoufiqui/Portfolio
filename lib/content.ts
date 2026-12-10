export const profile = {
  firstName: "Soulayman",
  lastName: "Taoufiqui",
  role: "Technicien réseaux & systèmes",
  intro:
    "En alternance chez Maxi Market et en BTS SIO option SISR. Je monte des infrastructures qui tiennent, je les sécurise et je les documente.",
  location: "Les Lilas, 93",
  email: "soulaymantaoufiqui@gmail.com",
  linkedin: "https://www.linkedin.com/in/soulayman-taoufiqui-137799307",
  github: "https://github.com/SoulaymanTaoufiqui",
  status: "En alternance chez Maxi Market",
  about: [
    "Je suis venu à l'informatique par curiosité et j'y suis resté pour le concret : un réseau qui tient la charge, un poste qui démarre sans surprise, un service qui ne tombe pas un samedi de rush.",
    "Chez Maxi Market, je gère le parc d'impression, la maintenance et la sécurité des postes, et j'ai participé à l'infrastructure du nouveau programme de fidélité. À côté, je lance mes propres projets, Ordya et LegalNova, je suis de près tout ce qui bouge en sécurité et en IA, et je passe pas mal de temps sur l'automobile, une autre façon de comprendre comment chaque pièce s'emboîte.",
  ],
  languages: [
    { name: "Français", level: "natif" },
    { name: "Anglais", level: "bilingue" },
    { name: "Arabe", level: "A2/B1" },
  ],
};

export type Project = {
  slug: string;
  kind: "e5" | "perso";
  label: string;
  title: string;
  summary: string;
  year: string;
  context: string;
  missions: string[];
  stack: string[];
  url?: string;
  file?: string;
};

export const projects: Project[] = [
  {
    slug: "fidelite",
    kind: "e5",
    label: "Projet 3",
    title: "Infrastructure de la carte de fidélité",
    summary:
      "Cartes de fidélité dans Google Wallet et Apple Wallet, synchronisées en temps réel avec le CRM et les caisses.",
    year: "2026",
    context:
      "Le programme de fidélité de Maxi Market reposait sur des cartes plastiques : perdues, oubliées, sans solde consultable. Le passage aux cartes dématérialisées demandait de synchroniser en temps réel le CRM XL Centrale, les terminaux de caisse et les wallets des clients, sans compromis sur la sécurité ni sur le RGPD.",
    missions: [
      "Conception de l'architecture système et réseau du programme",
      "Serveur applicatif Ubuntu Server 22.04 sur Google Cloud Platform, base MySQL 8.0 reliée au CRM",
      "Segmentation en VLAN (admin, caisses, serveurs, invités) derrière un pare-feu pfSense",
      "Chiffrement des échanges en TLS 1.3, VPN site-à-site, reverse proxy NGINX avec WAF",
      "Authentification OAuth 2.0 / JWT, données chiffrées en AES-256",
      "Conformité RGPD : consentement, droit à l'effacement, journalisation",
      "Monitoring, haute disponibilité et procédures d'exploitation",
    ],
    stack: ["VLAN", "pfSense", "VPN", "Ubuntu Server", "GCP", "MySQL", "NGINX", "TLS 1.3", "OAuth 2.0 / JWT", "RGPD"],
    file: "/cr/Projet3_Fidelite_CR.docx",
  },
  {
    slug: "maintenance",
    kind: "e5",
    label: "Projet 2",
    title: "Maintenance et sécurité des postes",
    summary:
      "Une vingtaine de postes Windows mis à jour, durcis et surveillés, des caisses jusqu'à la direction.",
    year: "2026",
    context:
      "Un poste non patché suffit à ouvrir la porte à un ransomware. Le parc de Maxi Market mélange bureautique et encaissement : chaque panne a un impact direct sur l'activité. L'objectif était de passer d'une maintenance au cas par cas à un suivi régulier, outillé et documenté.",
    missions: [
      "Déploiement contrôlé des mises à jour Windows via WSUS",
      "Mise à jour des logiciels tiers (navigateurs, lecteurs PDF, bureautique)",
      "Audit des pare-feux Windows et uniformisation par GPO",
      "Surveillance SMART des disques pour anticiper les pannes",
      "Suivi de Windows Defender, complété par Malwarebytes",
      "Support utilisateurs niveau 1 et 2, registre de maintenance",
    ],
    stack: ["WSUS", "Active Directory", "GPO", "PowerShell", "Windows Defender", "CrystalDiskInfo", "ANSSI"],
    file: "/cr/Projet2_Maintenance_CR.docx",
  },
  {
    slug: "imprimantes",
    kind: "e5",
    label: "Projet 1",
    title: "Configuration et déploiement des imprimantes",
    summary:
      "Un parc d'impression laser, couleur et thermique remis à plat : IP fixes, pilotes par GPO, documentation.",
    year: "2026",
    context:
      "Configurations différentes d'un poste à l'autre, adresses IP dynamiques qui coupaient les imprimantes, aucune documentation : à la caisse comme à la compta, une imprimante en panne bloque le travail. J'ai repris le parc de bout en bout.",
    missions: [
      "Inventaire complet du parc et état de chaque équipement",
      "Raccordement USB, RJ45 et Wi-Fi, adressage IP statique et réservations DHCP",
      "Déploiement des pilotes et des imprimantes par GPO depuis le Print Server",
      "Files d'attente et droits d'accès par service",
      "Imprimantes thermiques de caisse Epson TM-T88 (ESC/POS, format ticket)",
      "Maintenance préventive, documentation et formation des utilisateurs",
    ],
    stack: ["Windows Server", "Active Directory", "GPO", "DHCP", "Print Server", "ESC/POS"],
    file: "/cr/Projet1_Imprimantes_CR.docx",
  },
  {
    slug: "ordya",
    kind: "perso",
    label: "Projet perso",
    title: "Ordya",
    summary:
      "Le planning des équipes de restauration : il se construit tout seul et trouve un remplaçant quand quelqu'un manque.",
    year: "2026",
    context:
      "J'ai grandi dans ce milieu. Un seul absent de dernière minute peut faire tomber un service, et j'ai vu mon père remplacer lui-même un employé pour que ça tienne. Ordya est né de là : un outil pour les snacks, restaurants, boulangeries, boucheries et cafés qui veulent arrêter de refaire le planning à la main.",
    missions: [
      "Planning de la semaine construit selon les besoins, les repos et les coupures",
      "Remplacement proposé en un clic quand un salarié est absent",
      "Échanges de services entre collègues, vérifiés automatiquement",
      "Suivi des heures supplémentaires avant qu'elles arrivent sur la paie",
      "Site vitrine, application web et contenus vidéo pour les réseaux",
    ],
    stack: ["Application web", "Vercel", "Planning", "SaaS"],
    url: "https://ordya.fr",
  },
  {
    slug: "legalnova",
    kind: "perso",
    label: "Projet perso",
    title: "LegalNova",
    summary: "Créer son entreprise au Maroc à distance, 100 % en ligne, avec un accompagnement juridique et administratif.",
    year: "2026",
    context:
      "Monter une société au Maroc quand on vit en France, c'est souvent des allers-retours, des papiers et beaucoup d'attente. LegalNova accompagne les entrepreneurs dans toutes les démarches sans qu'ils aient à se déplacer.",
    missions: [
      "Plateforme de création d'entreprise entièrement en ligne",
      "Parcours d'accompagnement pour les démarches juridiques et administratives",
      "Identité visuelle noir, doré et blanc, et refonte de la page de présentation",
      "Site déployé sur Vercel avec son nom de domaine",
    ],
    stack: ["Site web", "Vercel", "Juridique", "Maroc"],
    url: "https://www.legalnova.ma",
  },
];

export const stack: { domain: string; tools: string[] }[] = [
  { domain: "Réseaux", tools: ["VLAN", "DHCP", "pfSense", "VPN", "Cisco Packet Tracer"] },
  { domain: "Systèmes", tools: ["Windows Server", "Active Directory", "GPO", "WSUS", "Ubuntu Server", "PowerShell"] },
  { domain: "Sécurité", tools: ["TLS 1.3", "OAuth 2.0 / JWT", "Windows Defender", "RGPD", "ANSSI"] },
  { domain: "Cloud & dev", tools: ["GCP", "NGINX", "MySQL", "Python", "HTML / CSS"] },
];

export type Step = { period: string; title: string; place: string; kind: "école" | "travail"; current?: boolean };

export const path: Step[] = [
  { period: "Déc. 2025–aujourd'hui", title: "Alternant technicien réseaux & systèmes", place: "Maxi Market", kind: "travail", current: true },
  { period: "2025–2027", title: "BTS SIO, option SISR", place: "Aurlom", kind: "école", current: true },
  { period: "2024–2025", title: "BUT Réseaux et Télécommunications", place: "IUT", kind: "école" },
  { period: "Août 2024–déc. 2025", title: "Caissier, manutentionnaire, livreur", place: "Isla Food", kind: "travail" },
  { period: "2023–2024", title: "Bac spécialités maths et physique-chimie", place: "Lycée", kind: "école" },
  { period: "Été 2022", title: "Cuisinier, caissier", place: "Le Buffalo", kind: "travail" },
];

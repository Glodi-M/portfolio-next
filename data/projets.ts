import type { Projet } from "@/types";

export const projets: Projet[] = [
  {
    slug: "iam-lite",
    titre: "iam-lite",
    description: "Connexion et contrôle des rôles.",
    resume: "Mon application de connexion et de contrôle des rôles.",
    technologies: ["Next.js", "TypeScript", "MongoDB"],
    couleur: "nuit",
    github: "https://github.com/Glodi-M/iam-lite",
    captures: [
      {
        src: "/images/projects/user.png",
        legende: "Le tableau de bord, ouvert à tout utilisateur connecté.",
      },
      {
        src: "/images/projects/dashboard.png",
        legende: "La page d'accueil, avec la connexion et l'inscription.",
      },
      {
        src: "/images/projects/admin.png",
        legende: "La page admin, réservée au rôle ADMIN.",
      },
    ],
    details: [
      {
        titre: "Le besoin",
        texte:
          "Chaque utilisateur ne doit voir que les pages auxquelles son rôle donne droit.",
      },
      {
        titre: "Ma solution",
        texte:
          "Avant chaque page protégée, le serveur vérifie un jeton JWT, puis le rôle de l'utilisateur.",
      },
      {
        titre: "Le résultat",
        texte:
          "Un visiteur est renvoyé vers /login. Un utilisateur sans le rôle ADMIN est renvoyé vers /dashboard.",
      },
    ],
  },
  {
    slug: "audit-web",
    titre: "Audit web",
    description: "Injections et falsification de requêtes.",
    technologies: ["Kali Linux", "Burp Suite"],
    couleur: "blanc",
  },
  {
    slug: "lab-active-directory",
    titre: "Lab Active Directory",
    description: "Domaine, groupes et stratégies GPO.",
    technologies: ["Windows Server"],
    couleur: "mauve",
  },
  {
    slug: "evento",
    titre: "Evento",
    description: "Création et gestion d'événements.",
    technologies: ["Symfony", "Twig", "MySQL"],
    couleur: "menthe",
    github: "https://github.com/Glodi-M/Events-manager",
  },
  {
    slug: "scouts-alpha",
    titre: "Scouts Alpha",
    description: "Site du groupe, en ligne et optimisé SEO.",
    technologies: ["React", "Firebase"],
    couleur: "blanc",
    lien: "https://groupescoutalpha.org",
  },
];

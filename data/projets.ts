import type { Projet } from "@/types";

export const projets: Projet[] = [
  {
    slug: "iam-lite",
    titre: "iam-lite",
    description: "Connexion et contrôle des rôles.",
    technologies: ["Next.js", "TypeScript", "MongoDB"],
    couleur: "nuit",
    github: "https://github.com/Glodi-M/iam-lite",
    lien: "#iam-lite",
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

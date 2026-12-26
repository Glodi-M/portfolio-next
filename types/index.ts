export type Projet = {
  slug: string;
  titre: string;
  description: string;
  resume?: string;
  technologies: string[];
  couleur: "nuit" | "blanc" | "menthe" | "mauve";
  github?: string;
  lien?: string;
  captures?: { src?: string; legende: string }[];
  details?: { titre: string; texte: string }[];
};

export type Experience = {
  entreprise: string;
  poste: string;
  periode: string;
  contrat: string;
  description: string;
};

export type Projet = {
  slug: string;
  titre: string;
  description: string;
  technologies: string[];
  couleur: "nuit" | "blanc" | "menthe" | "mauve";
  github?: string;
  lien?: string;
};

export type Experience = {
  entreprise: string;
  poste: string;
  periode: string;
  contrat: string;
  description: string;
};

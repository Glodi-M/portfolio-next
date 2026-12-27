import type { MetadataRoute } from "next";
import { projets } from "@/data/projets";

const site = "https://glodimietete.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site },
    ...projets.map((projet) => ({ url: `${site}/projets/${projet.slug}` })),
  ];
}
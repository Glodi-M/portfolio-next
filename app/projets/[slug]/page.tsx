import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Capture from "@/components/ui/Capture";
import Bouton from "@/components/ui/Bouton";
import { couleurs } from "@/components/ui/CarteProjet";
import IconeProjet from "@/components/ui/IconeProjet";
import { projets } from "@/data/projets";

type PageProjetProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return projets.map((projet) => ({ slug: projet.slug }));
}

export async function generateMetadata({
    params,
}: PageProjetProps): Promise<Metadata> {
    const { slug } = await params;
    const projet = projets.find((p) => p.slug === slug);

    return {
        title: projet ? `${projet.titre} | Glodi Mietete` : "Projet introuvable",
        description: projet?.resume ?? projet?.description,
    };
}

export default async function PageProjet({ params }: PageProjetProps) {
    const { slug } = await params;
    const projet = projets.find((p) => p.slug === slug);

    if (!projet) notFound();

    // Les cadres « Capture à ajouter » ne s'affichent qu'en développement
    const [principale, ...autres] = (projet.captures ?? []).filter(
        (capture) => capture.src || process.env.NODE_ENV === "development",
    );
    const suivant = projets[(projets.indexOf(projet) + 1) % projets.length];

    return (
        <main className="bg-white text-nuit">
            <header
                className={`grid items-center gap-10 px-page pt-14 lg:grid-cols-[1fr_auto] ${principale ? "pb-40 lg:pb-64" : "pb-20"
                    } ${couleurs[projet.couleur]}`}
            >
                <div>
                    <Link
                        href="/#projets"
                        className="font-semibold underline underline-offset-4"
                    >
                        Tous les projets
                    </Link>
                    <h1 className="mt-7 text-[clamp(76px,12vw,172px)] leading-[0.9] font-extrabold tracking-[-0.06em]">
                        {projet.titre}
                    </h1>
                    <p className="mt-7 max-w-2xl text-2xl">{projet.resume ?? projet.description}</p>
                    <p className="mt-4 font-bold">{projet.technologies.join(", ")}</p>
                    {(projet.lien || projet.github) && (
                        <div className="mt-8 flex flex-wrap gap-3.5">
                            {projet.lien && <Bouton href={projet.lien}>Voir le site</Bouton>}
                            {projet.github && (
                                <Bouton href={projet.github}>Voir le code sur GitHub</Bouton>
                            )}
                        </div>
                    )}
                </div>
                <IconeProjet
                    slug={projet.slug}
                    className={`size-40 lg:size-80 ${projet.couleur === "nuit" ? "text-cyan-vif" : ""
                        }`}
                />
            </header>

            {principale && (
                <div className="relative mx-auto -mt-28 max-w-5xl px-page lg:-mt-52">
                    <Capture {...principale} />
                </div>
            )}

            {projet.details && (
                <div className="grid gap-10 px-page py-20 lg:grid-cols-3">
                    {projet.details.map((detail) => (
                        <section key={detail.titre}>
                            <h2 className="mb-3 text-4xl font-extrabold tracking-tighter">
                                {detail.titre}
                            </h2>
                            <p className="text-xl">{detail.texte}</p>
                        </section>
                    ))}
                </div>
            )}

            {autres.length > 0 && (
                <div className="grid gap-8 px-page pb-20 lg:grid-cols-2">
                    {autres.map((capture) => (
                        <Capture key={capture.legende} {...capture} />
                    ))}
                </div>
            )}

            <Link
                href={`/projets/${suivant.slug}`}
                className="flex items-center justify-between gap-6 bg-cyan-vif px-page py-16"
            >
                <span>
                    <span className="block font-bold">Projet suivant</span>
                    <span className="mt-2 block text-[clamp(46px,7.4vw,106px)] leading-[0.95] font-extrabold tracking-[-0.06em]">
                        {suivant.titre}
                    </span>
                </span>
                <IconeProjet
                    slug={suivant.slug}
                    className="size-20 shrink-0 lg:size-44"
                />
            </Link>
        </main>
    );
}

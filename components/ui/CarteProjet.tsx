import Link from "next/link";
import IconeProjet from "@/components/ui/IconeProjet";
import type { Projet } from "@/types";

export const couleurs = {
    nuit: "bg-nuit text-white",
    blanc: "bg-white text-nuit",
    mauve: "bg-mauve text-nuit",
    menthe: "bg-menthe text-nuit",
};

export default function CarteProjet({ projet }: { projet: Projet }) {
    return (
        <Link
            href={`/projets/${projet.slug}`}
            className={`flex h-full flex-col rounded-3xl p-6 ${couleurs[projet.couleur]}`}
        >
            <div className={projet.couleur === "nuit" ? "text-cyan-vif" : undefined}>
                <span className="mx-auto block h-4 w-18 rounded-full bg-current" />
                <IconeProjet slug={projet.slug} />
            </div>
            <h3 className="mt-auto text-3xl font-extrabold tracking-tighter">{projet.titre}</h3>
            <p className="mt-3">{projet.description}</p>
            <p className="mt-2 text-sm font-semibold">{projet.technologies.join(", ")}</p>
        </Link>
    );
}

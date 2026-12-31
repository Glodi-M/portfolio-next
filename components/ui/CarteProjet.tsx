import IconeProjet from "@/components/ui/IconeProjet";
import type { Projet } from "@/types";

const couleurs = {
    nuit: "bg-nuit text-white",
    blanc: "bg-white text-nuit",
    mauve: "bg-mauve text-nuit",
    menthe: "bg-menthe text-nuit",
};

export default function CarteProjet({ projet }: { projet: Projet }) {
    const url = projet.lien ?? projet.github;
    const style = `flex h-full flex-col rounded-3xl p-6 ${couleurs[projet.couleur]}`;

    const contenu = (
        <>
            <div className={projet.couleur === "nuit" ? "text-cyan-vif" : undefined}>
                <span className="mx-auto block h-4 w-18 rounded-full bg-current" />
                <IconeProjet slug={projet.slug} />
            </div>
            <h3 className="mt-auto text-3xl font-extrabold tracking-tighter">{projet.titre}</h3>
            <p className="mt-3">{projet.description}</p>
            <p className="mt-2 text-sm font-semibold">{projet.technologies.join(", ")}</p>
        </>
    );

    // Sans site ni dépôt public, la carte n'est pas cliquable
    if (!url) {
        return <div className={style}>{contenu}</div>;
    }

    return (
        <a href={url} className={style}>
            {contenu}
        </a>
    );
}

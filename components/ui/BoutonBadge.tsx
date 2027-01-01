"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Etape = "attente" | "lecture" | "porte" | "ouvert";

// En millisecondes, à garder en accord avec les animations de globals.css
const DUREE_LECTURE = 800;
const PORTE_FERMEE = 700;

function allerAuxProjets() {
    const projets = document.getElementById("projets");
    projets?.scrollIntoView({ behavior: "instant" });
    // Le clavier et les lecteurs d'écran reprennent à partir des projets
    projets?.focus({ preventScroll: true });
}

export default function BoutonBadge() {
    const [etape, setEtape] = useState<Etape>("attente");
    const minuteurs = useRef<number[]>([]);

    useEffect(() => {
        const enCours = minuteurs.current;
        return () => enCours.forEach((id) => window.clearTimeout(id));
    }, []);

    function passerLeBadge() {
        if (etape === "lecture" || etape === "porte") return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setEtape("ouvert");
            allerAuxProjets();
            return;
        }

        setEtape("lecture");
        minuteurs.current.push(
            window.setTimeout(() => setEtape("porte"), DUREE_LECTURE),
            // La page change de place pendant que la porte est fermée
            window.setTimeout(allerAuxProjets, DUREE_LECTURE + PORTE_FERMEE),
        );
    }

    const accorde = etape !== "attente";

    return (
        <>
            {etape === "lecture" && <span aria-hidden="true" className="lecteur" />}

            <button
                type="button"
                onClick={passerLeBadge}
                className={`min-h-[62px] w-full cursor-pointer rounded-[14px] text-[21px] font-bold text-white transition-colors ${accorde ? "bg-sapin" : "bg-nuit"}`}
            >
                {accorde ? "Accès accordé" : "Passer le badge"}
            </button>

            {/* Dans <body> : le badge est incliné, ce qui inclinerait aussi la porte */}
            {etape === "porte" &&
                createPortal(
                    <div aria-hidden="true" className="fixed inset-0 z-50 overflow-hidden">
                        <div className="porte-gauche absolute inset-y-0 left-0 w-1/2 border-r-4 border-cyan-vif bg-nuit" />
                        <div
                            className="porte-droite absolute inset-y-0 right-0 w-1/2 border-l-4 border-cyan-vif bg-nuit"
                            onAnimationEnd={() => setEtape("ouvert")}
                        />
                        <p className="porte-texte absolute inset-0 flex items-center justify-center text-[clamp(56px,11vw,160px)] font-extrabold tracking-[-0.055em] text-white">
                            <span className="bg-nuit px-6">Entrez.</span>
                        </p>
                    </div>,
                    document.body,
                )}
        </>
    );
}

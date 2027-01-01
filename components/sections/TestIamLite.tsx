"use client";

import { useState } from "react";
import BoutonChoix from "@/components/ui/BoutonChoix";
import TitreSection from "@/components/ui/TitreSection";

const roles = ["Visiteur non connecté", "Utilisateur", "Administrateur"];
const pages = ["/dashboard", "/admin"];

function trouverRedirection(role: string, page: string) {
    if (role === "Visiteur non connecté") return "/login";
    if (page === "/admin" && role !== "Administrateur") return "/dashboard";
    return null;
}

function trouverRaison(redirection: string | null) {
    if (redirection === "/login") return "Aucun jeton valide.";
    if (redirection === "/dashboard") return "Le rôle ADMIN est requis.";
    return "Le jeton est valide et le rôle convient.";
}

export default function TestIamLite() {
    const [role, setRole] = useState("Utilisateur");
    const [page, setPage] = useState("/admin");

    const redirection = trouverRedirection(role, page);
    const refuse = redirection !== null;
    // Une clé différente à chaque choix relance les animations
    const essai = `${role}-${page}`;

    return (
        <section
            id="iam-lite"
            className={`relative isolate grid scroll-mt-16 gap-12 overflow-hidden px-page py-20 bg-menthe transition-colors duration-400 motion-reduce:transition-none lg:grid-cols-2 ${refuse ? "text-white" : "text-nuit"}`}
        >
            {/* Le fond rouge reste en place : seule son opacité change, pour le fondu */}
            <div
                aria-hidden="true"
                className={`fond-alerte absolute inset-0 -z-20 transition-opacity duration-450 motion-reduce:transition-none ${refuse ? "opacity-100" : "opacity-0"}`}
            />
            {refuse && (
                <div key={essai} aria-hidden="true" className="pulsation absolute inset-0 -z-10" />
            )}

            <div>
                <TitreSection>Testez iam-lite</TitreSection>
                <p className="mb-8 max-w-xl text-xl">
                    Mon application de gestion des accès. Avant chaque page protégée, le
                    serveur vérifie un jeton JWT, puis le rôle.
                </p>

                <p id="choix-role" className="mb-3 font-bold">Qui se présente ?</p>
                <div role="group" aria-labelledby="choix-role" className="mb-8 flex flex-wrap gap-2">
                    {roles.map((r) => (
                        <BoutonChoix key={r} actif={r === role} surAlerte={refuse} onClick={() => setRole(r)}>
                            {r}
                        </BoutonChoix>
                    ))}
                </div>

                <p id="choix-page" className="mb-3 font-bold">Quelle page demande-t-il ?</p>
                <div role="group" aria-labelledby="choix-page" className="flex flex-wrap gap-2">
                    {pages.map((p) => (
                        <BoutonChoix key={p} actif={p === page} surAlerte={refuse} onClick={() => setPage(p)}>
                            {p}
                        </BoutonChoix>
                    ))}
                </div>

                <a
                    href="https://github.com/Glodi-M/iam-lite"
                    className="mt-6 inline-block py-2.5 font-bold underline underline-offset-6"
                >
                    Voir le code sur GitHub
                </a>
            </div>

            <div aria-live="polite" className="flex">
                <div
                    key={essai}
                    className={`flex min-h-[460px] w-full flex-col justify-between gap-6 rounded-4xl p-8 ${refuse ? "secousse bg-alerte shadow-[0_0_90px_rgb(255_45_70/0.55)]" : "ouverture bg-white"}`}
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 120 120"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={10}
                        className={`-ml-2.5 size-29 ${refuse ? "text-white" : "text-sapin"}`}
                    >
                        <rect x="20" y="52" width="80" height="56" rx="10" />
                        <path
                            d={
                                refuse
                                    ? "M36 52V36a24 24 0 0 1 48 0v16M60 72v16"
                                    : "M36 52V36a24 24 0 0 1 46-9M44 80l12 11 21-23"
                            }
                        />
                    </svg>

                    <div>
                        <p className="text-6xl font-extrabold tracking-tighter sm:text-7xl lg:text-8xl">
                            {refuse ? "Refusé." : "Entrez."}
                        </p>
                        <p className="mt-4 text-xl">{trouverRaison(redirection)}</p>
                        <p className="mt-2.5 font-bold">
                            {refuse
                                ? `${page} bloquée, redirection vers ${redirection}`
                                : `${page} ouverte`}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

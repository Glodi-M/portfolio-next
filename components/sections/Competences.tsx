import CarteListe from "@/components/ui/CarteListe";
import TitreSection from "@/components/ui/TitreSection";
import { certifications, competences, formations } from "@/data/competences";

export default function Competences() {
    return (
        <section
            id="competences"
            className="scroll-mt-16 bg-white px-page py-20 text-nuit"
        >
            <TitreSection>Mon trousseau</TitreSection>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {competences.map((groupe) => (
                    <div key={groupe.titre}>
                        <h3 className="mb-2 text-2xl font-extrabold tracking-tight">
                            {groupe.titre}
                        </h3>
                        <p className="text-lg"> {groupe.outils.join(", ")}</p>
                    </div>
                ))}
            </div>

            <div className="mt-14 flex flex-wrap gap-4">
                <CarteListe
                    titre="Formation"
                    elements={formations}
                    className="bg-nuit text-white"
                />
                <CarteListe
                    titre="Certifications"
                    elements={certifications}
                    className="bg-menthe text-nuit"
                />
            </div>
        </section>
    );
}

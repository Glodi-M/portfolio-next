import CarteProjet from "@/components/ui/CarteProjet";
import TitreSection from "@/components/ui/TitreSection";
import { projets } from "@/data/projets";

export default function Projets() {
    return (
        <section
            id="projets"
            tabIndex={-1}
            className="relative -mt-12 scroll-mt-16 rounded-t-[3rem] bg-cyan-vif px-page outline-none py-20"
        >
            <TitreSection>Accès aux projets</TitreSection>

            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-5">
                {projets.map((projet, index) => (
                    <li
                        key={projet.slug}
                        className={`transition-transform duration-250 hover:-translate-y-3.5 hover:rotate-0 motion-reduce:transition-none ${index % 2 === 0 ? "-rotate-2" : "rotate-2"}`}
                    >
                        <CarteProjet projet={projet} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

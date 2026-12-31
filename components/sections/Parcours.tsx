import TitreSection from "@/components/ui/TitreSection";
import { experiences } from "@/data/experiences";

export default function Parcours() {
    return (
        <section
            id="parcours"
            className="scroll-mt-16 bg-mauve px-[clamp(20px,5vw,72px)] py-20"
        >
            <TitreSection>Où j&apos;ai badgé</TitreSection>

            <ol>
                {experiences.map((experience) => (
                    <li
                        key={experience.entreprise}
                        className="grid gap-4 border-t-3 border-nuit py-7 lg:grid-cols-[1fr_2fr_2fr] lg:gap-10"
                    >
                        <p className="font-semibold">
                            {experience.periode}
                            <br />
                            {experience.contrat}
                        </p>
                        <h3 className="text-3xl font-extrabold tracking-tighter lg:text-4xl">
                            {experience.entreprise}
                            <br />
                            {experience.poste}
                        </h3>
                        <p className="text-lg">{experience.description}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}

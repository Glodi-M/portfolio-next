import Bouton from "@/components/ui/Bouton";
import BadgeGlodi from "@/components/ui/BadgeGlodi";
import Cubes from "@/components/ui/Cubes";

export default function Accueil() {
    return (
        <header className="fond-accueil relative isolate flex flex-col items-center gap-12 overflow-hidden px-page pb-12 text-white lg:flex-row-reverse lg:items-start lg:justify-between">
            <Cubes />
            <BadgeGlodi />

            <div className="flex flex-col gap-[clamp(28px,4vw,56px)] pt-[clamp(40px,8vw,120px)] pb-[clamp(56px,6vw,88px)] lg:self-center">
                <h1 className="text-[clamp(72px,11.2vw,176px)] leading-[0.87] font-extrabold tracking-[-0.055em]">
                    Je code
                    <br />
                    <span className="text-cyan-vif">qui entre.</span>
                </h1>

                <p className="max-w-[25em] text-[clamp(20px,1.8vw,26px)] leading-[1.35] font-medium">
                    Développeur spécialisé en IAM et cybersécurité. Je
                    construis les règles qui ouvrent ou ferment l’accès aux données.
                </p>

                <div className="flex flex-wrap gap-3.5">
                    <Bouton href="#projets">Voir mes projets</Bouton>
                </div>
            </div>
        </header>
    );
}

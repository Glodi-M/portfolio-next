import Accueil from "@/components/sections/Accueil";
import Projets from "@/components/sections/Projets";
import TestIamLite from "@/components/sections/TestIamLite";
import Parcours from "@/components/sections/Parcours";
import Competences from "@/components/sections/Competences";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>

      <main>
        <Accueil />
        <Projets />
        <TestIamLite />
        <Parcours />
        <Competences />
      </main>
      <Contact />
    </>
  );
}

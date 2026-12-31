import Accueil from "@/components/sections/Accueil";
import Projets from "@/components/sections/Projets";
import TestIamLite from "@/components/sections/TestIamLite";
import Parcours from "@/components/sections/Parcours";

export default function Home() {
  return (
    <main>
      <Accueil />
      <Projets />
      <TestIamLite />
      <Parcours />
    </main>
  );
}

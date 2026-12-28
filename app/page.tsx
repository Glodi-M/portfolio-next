import Accueil from "@/components/sections/Accueil";
import Projets from "@/components/sections/Projets";
import TestIamLite from "@/components/sections/TestIamLite";

export default function Home() {
  return (
    <main>
      <Accueil />
      <Projets />
      <TestIamLite />
    </main>
  );
}

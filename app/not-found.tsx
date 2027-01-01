import Link from "next/link";

export default function PageIntrouvable() {
    return (
        <main className="fond-alerte flex min-h-screen flex-col items-start justify-center px-page text-white">
            <p className="text-xl font-bold">Erreur 404</p>
            <h1 className="mt-4 text-5xl leading-none font-extrabold tracking-tighter sm:text-7xl md:text-9xl">
                Accès introuvable.
            </h1>
            <p className="mt-6 text-xl">
                Cette page n&apos;existe pas ou a changé d&apos;adresse.
            </p>
            <Link
                href="/"
                className="mt-10 rounded-full bg-white px-7 py-4 font-bold text-nuit"
            >
                Retour à l&apos;accueil
            </Link>
        </main>
    );
}

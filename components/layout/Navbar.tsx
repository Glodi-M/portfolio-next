import Link from "next/link";

const liens = [
    { href: "/#projets", label: "Projets" },
    { href: "/#parcours", label: "Parcours" },
    { href: "/#competences", label: "Compétences" },
    { href: "/#contact", label: "Contact" }
];

export default function Navbar() {
    return (
        <nav aria-label="Navigation principale" className="relative z-10 flex flex-wrap items-center gap-x-[clamp(14px,2.4vw,34px)] bg-black px-[clamp(20px,5vw,72px)] py-2.5 text-[clamp(16px,1.25vw,18px)] font-semibold text-white">
            <ul className="flex flex-wrap gap-x-[clamp(14px,2.4vw,34px)]">
                {liens.map((lien) => (
                    <li key={lien.href}>
                        <Link href={lien.href} className="block py-[11px]">{lien.label}</Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

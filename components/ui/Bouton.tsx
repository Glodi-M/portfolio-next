type BoutonProps = {
    href: string;
    variante?: "plein" | "contour";
    children: React.ReactNode
}

const styles = {
    plein: "bg-cyan-vif px-[30px] py-[18px] text-nuit",
    contour: "border-2 border-white px-7 py-4 text-white",
};

export default function Bouton({
    href,
    variante = "plein",
    children,
}: BoutonProps) {
    return (
        <a
            href={href}
            className={`inline-block rounded-full font-bold ${styles[variante]}`}
        >
            {children}
        </a>
    );
}

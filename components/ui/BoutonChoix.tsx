type BoutonChoixProps = {
    actif: boolean;
    surAlerte: boolean;
    onClick: () => void;
    children: React.ReactNode;
};

export default function BoutonChoix({
    actif,
    surAlerte,
    onClick,
    children,
}: BoutonChoixProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={actif}
            className={`cursor-pointer rounded-full border-2 px-5 py-3 font-semibold ${surAlerte ? "border-white aria-pressed:bg-white aria-pressed:text-nuit" : "border-nuit aria-pressed:bg-nuit aria-pressed:text-white"}`}
        >
            {children}
        </button>
    );
}

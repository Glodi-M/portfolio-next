type ElementListe = {
    titre: string;
    detail: string;
    lien?: string;
};

type CarteListeProps = {
    titre: string;
    elements: ElementListe[];
    className: string;
};

export default function CarteListe({
    titre,
    elements,
    className,
}: CarteListeProps) {
    return (
        <div className={`w-full rounded-3xl p-6 sm:w-88 ${className}`}>
            <h3 className="mb-4 text-2xl font-extrabold tracking-tight">{titre}</h3>
            <ul className="space-y-3">
                {elements.map((element) => (
                    <li key={element.titre}>
                        {element.lien ? (
                            <a
                                href={element.lien}
                                className="font-bold underline underline-offset-4"
                            >
                                {element.titre}
                            </a>
                        ) : (
                            <strong>{element.titre}</strong>
                        )}
                        <br />
                        {element.detail}
                    </li>
                ))}
            </ul>
        </div>
    );
}

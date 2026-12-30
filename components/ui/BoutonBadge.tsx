"use client";

import { useState } from "react";

export default function BoutonBadge() {
    const [ouvert, setOuvert] = useState(false);

    return (
        <button
            type="button"
            aria-pressed={ouvert}
            onClick={() => setOuvert(!ouvert)}
            className={`min-h-[62px] w-full cursor-pointer rounded-[14px] text-[21px] font-bold text-white ${ouvert ? "bg-sapin" : "bg-nuit"}`}
        >
            {ouvert ? "Accès accordé" : "Passer le badge"}
        </button>
    );
}

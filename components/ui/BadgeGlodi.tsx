import Image from "next/image";
import BoutonBadge from "@/components/ui/BoutonBadge";

export default function BadgeGlodi() {
    return (
        <div className="balancement flex w-60 shrink-0 origin-top rotate-4 flex-col items-center sm:w-72 md:w-96 lg:mb-[clamp(24px,5vw,80px)]">
            {/* Le cordon */}
            <div className="h-24 w-11 bg-cyan-vif md:h-36" />
            <div className="h-8 w-18 rounded-t-lg bg-menthe" />

            {/* La carte */}
            <div className="relative w-full overflow-hidden rounded-3xl bg-white p-4 sm:p-6 text-nuit shadow-2xl">
                <div className="mx-auto mb-4 h-4 w-20 rounded-full bg-cyan-vif" />

                <Image
                    src="/images/portrait.jpg"
                    alt="Portrait de Glodi Mietete"
                    width={800}
                    height={800}
                    preload
                    className="aspect-square w-full rounded-xl object-cover object-top"
                />

                <p className="mt-5 text-[32px] sm:text-[clamp(36px,3vw,42px)] leading-[0.95] font-extrabold tracking-[-0.035em]">
                    Glodi Mietete
                </p>
                <p className="mt-2.5 mb-[18px] text-lg leading-[1.35]">
                    Mastère Cybersécurité, HETIC Paris
                </p>

                <BoutonBadge />
            </div>
        </div>
    );
}

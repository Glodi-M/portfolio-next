import Image from "next/image";

type CaptureProps = {
    src?: string;
    legende: string;
};

export default function Capture({ src, legende }: CaptureProps) {
    return (
        <figure>
            {src ? (
                <Image
                    src={src}
                    alt={legende}
                    width={1440}
                    height={900}
                    className="h-auto w-full rounded-3xl border border-nuit/20"
                />
            ) : (
                <div className="flex aspect-[16/10] items-center justify-center rounded-3xl border-3 border-dashed border-nuit bg-[#e9fbf8] p-5 text-center font-semibold">
                    Capture à ajouter
                </div>
            )}
            <figcaption className="mt-3">{legende}</figcaption>
        </figure>
    );
}

export default function Contact() {
    return (
        <footer
            id="contact"
            className="scroll-mt-16 bg-cyan-vif px-page pt-24 pb-10 text-nuit"
        >
            <h2 className="text-6xl leading-none font-extrabold tracking-tighter md:text-9xl">
                La porte
                <br />
                est ouverte.
            </h2>

            <a
                href="mailto:glodimietete@gmail.com"
                className="mt-12 inline-block rounded-full bg-nuit px-7 py-5 text-lg font-bold text-white md:px-9 md:text-2xl"
            >
                glodimietete@gmail.com
            </a>

            <div className="mt-24 flex flex-wrap justify-between gap-6 font-semibold">
                <div className="flex gap-7">
                    <a
                        href="https://www.linkedin.com/in/glodi-mietete-35379b245"
                        className="underline underline-offset-4"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com/Glodi-M"
                        className="underline underline-offset-4"
                    >
                        GitHub
                    </a>
                </div>
                <p>© Glodi Mietete</p>
            </div>
        </footer>
    );
}

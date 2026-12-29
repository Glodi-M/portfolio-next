export default function TitreSection({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <h2 className="mb-12 text-5xl font-extrabold tracking-tighter md:text-7xl">
            {children}
        </h2>
    );
}
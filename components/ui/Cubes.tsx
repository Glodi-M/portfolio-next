const plein = { cyan: "bg-cyan-vif", menthe: "bg-menthe" };
const contour = {
    cyan: "border-2 border-cyan-vif",
    menthe: "border-2 border-menthe",
};

// Position en %, taille en px, durée et décalage en secondes
const cubes = [
    { x: 4, y: 14, taille: 22, style: plein.cyan, duree: 9, decalage: 0 },
    { x: 30, y: 10, taille: 34, style: contour.menthe, duree: 12, decalage: -3 },
    { x: 52, y: 22, taille: 26, style: plein.menthe, duree: 10, decalage: -6 },
    { x: 60, y: 58, taille: 40, style: contour.cyan, duree: 14, decalage: -2 },
    { x: 48, y: 84, taille: 18, style: plein.cyan, duree: 8, decalage: -5 },
    { x: 12, y: 88, taille: 30, style: contour.menthe, duree: 13, decalage: -8 },
    { x: 94, y: 30, taille: 24, style: plein.menthe, duree: 11, decalage: -4 },
    { x: 90, y: 80, taille: 36, style: contour.cyan, duree: 15, decalage: -7 },
];

export default function Cubes() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            {cubes.map((cube) => (
                <span
                    key={`${cube.x}-${cube.y}`}
                    className={`cube absolute opacity-50 ${cube.style}`}
                    style={{
                        left: `${cube.x}%`,
                        top: `${cube.y}%`,
                        width: cube.taille,
                        height: cube.taille,
                        animationDuration: `${cube.duree}s`,
                        animationDelay: `${cube.decalage}s`,
                    }}
                />
            ))}
        </div>
    );
}

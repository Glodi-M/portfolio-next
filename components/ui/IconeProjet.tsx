const dessins: Record<string, string> = {
    "iam-lite": "M14 60a24 24 0 1 0 48 0a24 24 0 1 0-48 0M62 60h48M92 60v20M108 60v14",
    "audit-web": "M20 52a32 32 0 1 0 64 0a32 32 0 1 0-64 0M76 76l32 32M52 38v16M52 62v5",
    "lab-active-directory": "M42 12h36v28H42zM8 80h36v28H8zM76 80h36v28H76zM60 40v20M26 80V60h68v20",
    evento: "M12 24h96v84H12zM12 50h96M38 10v26M82 10v26M44 78l12 12 22-24",
    "scouts-alpha": "M60 16L10 104h100zM60 58l-20 46M60 58l20 46M60 16V6",
};

type IconeProjetProps = {
  slug: string;
  className?: string;
};

export default function IconeProjet({
  slug,
  className = "mx-auto my-8 size-32",
}: IconeProjetProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={9}
      className={className}
    >
      <path d={dessins[slug]} />
    </svg>
  );
}

type Variant = 1 | 2 | 3 | 4;

const GRADIENT: Record<Variant, string> = {
  1: "from-secondary-container via-primary-container/90 to-surface-bright",
  2: "from-tertiary-fixed/90 via-tertiary-container/55 to-surface",
  3: "from-primary-fixed via-outline-variant/55 to-surface-container-low",
  4: "from-surface-dim via-primary-container/75 to-secondary-fixed",
};

type Props = {
  variant?: Variant;
  aspectClassName?: string;
  className?: string;
};

export function ArchPlaceholder({
  variant = 1,
  aspectClassName = "aspect-[3/4]",
  className = "",
}: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-t-full rounded-b-3xl border border-surface-container-highest/50 shadow-[0px_40px_80px_rgba(45,58,49,0.12)] ${aspectClassName} ${className}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${GRADIENT[variant]}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface/45 to-transparent mix-blend-overlay" />
      <div className="absolute -bottom-10 left-1/4 h-36 w-36 rounded-full bg-tertiary/15 blur-2xl" />
      <div className="absolute right-0 top-1/3 h-24 w-24 rounded-full bg-primary-container/25 blur-xl" />
    </div>
  );
}

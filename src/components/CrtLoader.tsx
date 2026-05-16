import { useEffect, useState } from "react";

type Props = {
  onComplete: () => void;
};

export function CrtLoader({ onComplete }: Props) {
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setLeaving(true), 650);
    const t2 = window.setTimeout(() => onComplete(), 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden
      className={`crt-root fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-700 ease-out ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="crt-scanlines absolute inset-0 opacity-40" />
      <div className="absolute inset-8 rounded-xl border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.06)]" />
      <div className="relative h-[58vh] w-[88vw] max-w-lg overflow-hidden rounded-lg border border-white/15 bg-black/25 shadow-[0_25px_80px_rgba(0,0,0,0.55)]">
        <div className="crt-glow crt-animate absolute inset-x-10 top-1/2 h-[125%] -translate-y-1/2 rounded-md bg-emerald-100/30 blur-md" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.14),transparent_55%)] opacity-70" />
        <div className="absolute bottom-3 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/15" />
      </div>
    </div>
  );
}

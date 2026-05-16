import MagicRings from "@/components/magic_ring";

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-[780px] w-full max-w-7xl flex-col items-center gap-16 px-margin-mobile pb-40 pt-28 md:px-20 md:pb-32 md:pt-32 lg:flex-row lg:gap-24">
      <div className="z-10 flex w-full flex-1 flex-col items-start justify-center">
        <h1 className="mb-8 max-w-2xl font-display-lg text-4xl leading-[1.08] text-primary sm:text-5xl md:text-6xl lg:text-[5rem] lg:leading-[1.05]">
          Welcome to Bubu&apos;s{" "}
          <span className="font-light italic text-tertiary">personal</span>{" "}
          homepage
        </h1>
        <p className="mb-12 max-w-lg font-body-lg text-body-lg text-on-surface-variant">
          Designing calm interfaces, one leaf at a time. A space for curated
          thoughts and creative explorations.
        </p>
        <div className="flex flex-wrap items-center gap-6 rounded-full border border-surface-container-highest bg-surface-container/30 p-4 shadow-[0px_10px_30px_rgba(45,58,49,0.03)] backdrop-blur-sm">
          <a
            className="group flex items-center gap-2 px-3 py-1"
            href="mailto:hello@example.com"
          >
            <span
              className="material-symbols-outlined text-outline transition-colors duration-500 group-hover:text-tertiary"
              style={{ fontSize: 18 }}
            >
              mail
            </span>
            <span className="font-body-md text-label-md text-on-surface-variant transition-colors duration-500 group-hover:text-primary">
              hello@example.com
            </span>
          </a>
          <div className="hidden h-4 w-px bg-outline-variant/50 sm:block" />
          <a
            className="group flex items-center gap-2 px-3 py-1"
            href="https://github.com/bubu"
            rel="noreferrer"
            target="_blank"
          >
            <span
              className="material-symbols-outlined text-outline transition-colors duration-500 group-hover:text-tertiary"
              style={{ fontSize: 18 }}
            >
              code
            </span>
            <span className="font-body-md text-label-md text-on-surface-variant transition-colors duration-500 group-hover:text-primary">
              github.com/bubu
            </span>
          </a>
          <div className="hidden h-4 w-px bg-outline-variant/50 sm:block" />
          <div className="group flex items-center gap-2 px-3 py-1 sm:flex">
            <span
              className="material-symbols-outlined text-outline transition-colors duration-500 group-hover:text-tertiary"
              style={{ fontSize: 18 }}
            >
              forum
            </span>
            <span className="font-body-md text-label-md text-on-surface-variant transition-colors duration-500 group-hover:text-primary">
              bubu_placeholder
            </span>
          </div>
        </div>
      </div>

      <div className="relative flex w-full flex-1 justify-center lg:justify-end">
        <div className="group relative h-[min(28rem,62vh)] w-full max-w-[420px] overflow-hidden rounded-t-full rounded-b-3xl border border-surface-container-highest/50 shadow-[0px_40px_80px_rgba(45,58,49,0.12)]">
          <MagicRings
            color="#55624f"
            colorTwo="#8b4e3b"
            speed={0.85}
            ringCount={6}
            opacity={0.95}
            baseRadius={0.34}
            radiusStep={0.095}
            attenuation={11}
            noiseAmount={0.06}
            followMouse
            clickBurst
            mouseInfluence={0.18}
            parallax={0.06}
          />
          <div className="pointer-events-none absolute -bottom-12 -right-8 -z-10 h-32 w-32 rounded-full border border-primary/20" />
          <div className="pointer-events-none absolute -left-12 top-1/4 -z-10 h-16 w-16 rounded-full bg-secondary-container/30 backdrop-blur-md" />
        </div>
      </div>
    </main>
  );
}

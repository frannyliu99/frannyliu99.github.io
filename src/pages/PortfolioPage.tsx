import { ArchPlaceholder } from "@/components/ArchPlaceholder";

const projects = [
  {
    title: "Aura Branding",
    description:
      "Comprehensive visual identity and digital presence for a holistic wellness retreat.",
    tags: ["Branding", "Web design"],
    variant: 1 as const,
    stagger: false,
  },
  {
    title: "Nectar App",
    description:
      "A mindful habit-tracking application designed with organic, frictionless interactions.",
    tags: ["UI/UX", "Product"],
    variant: 2 as const,
    stagger: true,
  },
  {
    title: "Lumina Journal",
    description:
      "Editorial layout and typography system for an independent arts and culture publication.",
    tags: ["Editorial", "Typography"],
    variant: 3 as const,
    stagger: false,
    extraTop: true,
  },
  {
    title: "Vessel Platform",
    description:
      "E-commerce experience for artisanal ceramics, focusing on product storytelling.",
    tags: ["E-commerce", "Web design"],
    variant: 4 as const,
    stagger: true,
    extraTop: true,
  },
];

export function PortfolioPage() {
  return (
    <>
      <header className="mx-auto max-w-7xl px-margin-mobile pb-12 pt-28 md:px-20 md:pb-16 md:pt-32">
        <h1 className="mb-6 font-display-lg text-4xl text-primary sm:text-5xl md:text-6xl lg:text-display-lg">
          Selected works
        </h1>
        <p className="max-w-2xl font-body-lg text-body-lg text-secondary">
          A curated collection of digital experiences, blending intuitive design
          with organic forms to create deeply human interfaces.
        </p>
      </header>

      <main className="mx-auto max-w-7xl px-margin-mobile pb-32 md:px-20">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 md:gap-y-32">
          {projects.map((p) => (
            <article
              key={p.title}
              className={`group relative flex flex-col gap-6 ${
                p.stagger ? "md:translate-y-stagger-offset" : ""
              } ${p.extraTop ? "mt-12 md:mt-0" : ""}`}
            >
              <div className="w-full overflow-hidden rounded-t-full rounded-b-3xl bg-surface-container shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-transform duration-700 ease-in-out group-hover:scale-[1.02]">
                <ArchPlaceholder
                  variant={p.variant}
                  aspectClassName="aspect-[4/5] w-full"
                />
              </div>
              <div className="flex flex-col gap-4 border-l border-outline-variant pl-4 md:pl-8">
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-primary md:font-headline-lg md:text-headline-lg">
                  {p.title}
                </h2>
                <p className="font-body-md text-body-md text-secondary">
                  {p.description}
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-surface-variant px-3 py-1 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  className="inline-flex w-fit items-center gap-2 font-label-md text-label-md uppercase tracking-widest text-tertiary transition-colors duration-500 hover:text-tertiary-container"
                  href="#"
                >
                  View details
                  <span className="material-symbols-outlined text-[18px] transition-transform duration-500 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

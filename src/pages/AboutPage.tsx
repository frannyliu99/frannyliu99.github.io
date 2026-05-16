import { ArchPlaceholder } from "@/components/ArchPlaceholder";

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-margin-mobile pb-32 pt-24 md:px-20 md:pt-28">
      <header className="mb-24 md:mb-32">
        <h1 className="mb-8 font-display-lg text-4xl text-primary sm:text-5xl md:w-2/3 md:text-6xl lg:text-display-lg">
          Crafting meaningful digital landscapes.
        </h1>
      </header>

      <section className="mb-24 grid grid-cols-1 items-center gap-gutter md:mb-32 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="h-80 w-full overflow-hidden rounded-t-full rounded-b-xl border border-outline-variant/30 shadow-[0px_30px_50px_rgba(45,58,49,0.08)] md:h-96">
            <ArchPlaceholder variant={2} aspectClassName="h-full w-full min-h-[20rem]" />
          </div>
        </div>
        <div className="md:col-span-8 md:pl-16">
          <div className="mb-8 flex gap-8 border-b border-outline-variant/50 pb-6">
            <div>
              <span className="mb-1 block font-label-md text-label-md uppercase tracking-widest text-secondary">
                Gender
              </span>
              <span className="font-body-lg text-body-lg text-on-surface">
                Female
              </span>
            </div>
            <div>
              <span className="mb-1 block font-label-md text-label-md uppercase tracking-widest text-secondary">
                Age
              </span>
              <span className="font-body-lg text-body-lg text-on-surface">30</span>
            </div>
          </div>
          <div className="space-y-6 font-body-lg text-body-lg text-on-surface-variant">
            <p>
              My journey into design began not with screens, but with spatial
              architecture and tactile materials. I view digital interfaces as
              modern, inhabited spaces that require the same thoughtful
              structuring as a physical room.
            </p>
            <p>
              For me, design is an exercise in restraint and intention, paring
              back the unnecessary to reveal clear paths of interaction. Over the
              past decade, I have focused on translating complex systems into
              quiet, intuitive experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-24 md:mb-32">
        <h2 className="mb-12 border-b border-outline-variant/30 pb-4 font-headline-lg text-headline-lg text-primary md:mb-16">
          Education
        </h2>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
          <div className="rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-10 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-transform duration-500 hover:-translate-y-2 md:p-12">
            <span className="mb-6 inline-block rounded-full bg-surface-container px-4 py-1 font-label-md text-label-md uppercase tracking-widest text-primary">
              Undergraduate
            </span>
            <h3 className="mb-2 font-headline-lg text-headline-lg-mobile text-on-surface">
              Rhode Island School of Design
            </h3>
            <p className="mb-4 font-body-lg text-body-lg text-tertiary">
              BFA in Industrial Design
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Graduated with honors. Focused on tactile materiality, ergonomic
              structures, and human-centered design principles.
            </p>
          </div>
          <div className="rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-10 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-transform duration-500 hover:-translate-y-2 md:translate-y-12 md:p-12 md:hover:translate-y-10">
            <span className="mb-6 inline-block rounded-full bg-surface-container px-4 py-1 font-label-md text-label-md uppercase tracking-widest text-primary">
              Master&apos;s
            </span>
            <h3 className="mb-2 font-headline-lg text-headline-lg-mobile text-on-surface">
              Parsons School of Design
            </h3>
            <p className="mb-4 font-body-lg text-body-lg text-tertiary">
              MFA in Interaction Design
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Specialized in designing complex digital systems,
              micro-interactions, and blending physical metaphors with digital
              interfaces.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-12 border-b border-outline-variant/30 pb-4 font-headline-lg text-headline-lg text-primary md:mb-16">
          Experience
        </h2>
        <div className="relative space-y-gutter before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-outline-variant/50 before:to-transparent md:before:mx-auto md:before:translate-x-0">
          <div className="group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse">
            <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-background bg-tertiary text-on-tertiary shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <span
                className="material-symbols-outlined text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                work
              </span>
            </div>
            <div className="w-[calc(100%-4rem)] rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0px_30px_50px_rgba(45,58,49,0.1)] md:w-[calc(50%-2.5rem)]">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-headline-lg text-headline-lg-mobile text-on-surface">
                    Senior UX Designer
                  </h3>
                  <p className="font-body-lg text-body-lg text-secondary">
                    Studio Noma
                  </p>
                </div>
                <span className="font-label-md text-label-md tracking-wider text-outline">
                  2021 - Present
                </span>
              </div>
              <ul className="list-none space-y-2 font-body-md text-body-md text-on-surface-variant">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-1 text-sm text-tertiary">
                    arrow_right
                  </span>
                  Led the redesign of core enterprise tools, increasing user
                  efficiency by 40%.
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-1 text-sm text-tertiary">
                    arrow_right
                  </span>
                  Established and maintained a comprehensive design system across
                  5 product lines.
                </li>
              </ul>
            </div>
          </div>

          <div className="group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse">
            <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-background bg-surface-container-high text-primary shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <span className="material-symbols-outlined text-sm">work</span>
            </div>
            <div className="w-[calc(100%-4rem)] rounded-3xl border border-outline-variant/50 bg-surface-container-low p-8 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0px_30px_50px_rgba(45,58,49,0.1)] md:w-[calc(50%-2.5rem)]">
              <div className="mb-6 flex flex-col justify-between gap-2 border-b border-outline-variant/30 pb-6 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-headline-lg text-headline-lg-mobile text-on-surface">
                    Product Designer
                  </h3>
                  <p className="font-body-lg text-body-lg text-secondary">
                    Aura Collective
                  </p>
                </div>
                <span className="font-label-md text-label-md tracking-wider text-outline">
                  2018 - 2021
                </span>
              </div>
              <div className="mb-6">
                <h4 className="mb-4 font-label-md text-label-md uppercase tracking-widest text-primary">
                  Project experience
                </h4>
                <div className="mb-6 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-6">
                  <h5 className="mb-3 font-body-lg text-body-lg font-semibold text-on-surface">
                    Lumina Wellbeing App
                  </h5>
                  <ul className="list-none space-y-2 font-body-md text-body-md text-on-surface-variant">
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined mt-1 text-sm text-secondary">
                        done
                      </span>
                      Designed an end-to-end meditation and sleep tracking
                      application from concept to launch.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined mt-1 text-sm text-secondary">
                        done
                      </span>
                      Conducted extensive user research resulting in a calming,
                      dark-mode prioritized UI.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined mt-1 text-sm text-secondary">
                        done
                      </span>
                      Achieved over 100k downloads in the first six months with a
                      4.8-star average rating.
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-6">
                  <h5 className="mb-3 font-body-lg text-body-lg font-semibold text-on-surface">
                    EcoCommute Dashboard
                  </h5>
                  <ul className="list-none space-y-2 font-body-md text-body-md text-on-surface-variant">
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined mt-1 text-sm text-secondary">
                        done
                      </span>
                      Revamped the data visualization dashboard for a sustainable
                      transit initiative.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined mt-1 text-sm text-secondary">
                        done
                      </span>
                      Simplified complex CO2 metric charts into accessible,
                      user-friendly widgets.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="material-symbols-outlined mt-1 text-sm text-secondary">
                        done
                      </span>
                      Collaborated closely with engineering to ensure seamless,
                      performant data rendering.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse">
            <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-background bg-surface-container-high text-primary shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <span className="material-symbols-outlined text-sm">work</span>
            </div>
            <div className="w-[calc(100%-4rem)] rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0px_30px_50px_rgba(45,58,49,0.1)] md:w-[calc(50%-2.5rem)]">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-headline-lg text-headline-lg-mobile text-on-surface">
                    Junior Designer
                  </h3>
                  <p className="font-body-lg text-body-lg text-secondary">
                    Creative Form
                  </p>
                </div>
                <span className="font-label-md text-label-md tracking-wider text-outline">
                  2016 - 2018
                </span>
              </div>
              <ul className="list-none space-y-2 font-body-md text-body-md text-on-surface-variant">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-1 text-sm text-tertiary">
                    arrow_right
                  </span>
                  Assisted in the development of brand identities and marketing
                  collateral.
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-1 text-sm text-tertiary">
                    arrow_right
                  </span>
                  Prototyped interactive web experiences using HTML/CSS and early
                  JS frameworks.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

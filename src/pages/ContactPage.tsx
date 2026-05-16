export function ContactPage() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-7xl flex-grow px-margin-mobile pb-32 pt-36 md:px-20 md:pt-44">
      <div className="mb-16 max-w-3xl md:mb-24">
        <h1 className="mb-6 font-display-lg text-4xl text-primary sm:text-5xl md:text-6xl lg:text-display-lg">
          Say hello.
        </h1>
        <p className="font-body-lg text-body-lg text-secondary">
          Whether you have a project in mind, a question about my process, or
          simply want to connect, I&apos;d love to hear from you. Let&apos;s
          create something tactile and meaningful.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-gutter md:grid-cols-12 md:gap-24">
        <div className="space-y-12 md:col-span-7">
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <input
                className="peer block w-full border-0 border-b border-outline-variant bg-transparent py-4 font-body-lg text-body-lg text-on-surface placeholder-transparent transition-colors duration-500 focus:border-primary focus:ring-0"
                id="name"
                name="name"
                placeholder=" "
                type="text"
                autoComplete="name"
              />
              <label
                className="absolute left-0 top-4 -translate-y-6 font-label-md text-label-md uppercase tracking-widest text-secondary transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:font-body-lg peer-placeholder-shown:text-body-lg peer-focus:-translate-y-6 peer-focus:font-label-md peer-focus:text-label-md peer-focus:text-primary"
                htmlFor="name"
              >
                Your name
              </label>
            </div>
            <div className="relative">
              <input
                className="peer block w-full border-0 border-b border-outline-variant bg-transparent py-4 font-body-lg text-body-lg text-on-surface placeholder-transparent transition-colors duration-500 focus:border-primary focus:ring-0"
                id="email"
                name="email"
                placeholder=" "
                type="email"
                autoComplete="email"
              />
              <label
                className="absolute left-0 top-4 -translate-y-6 font-label-md text-label-md uppercase tracking-widest text-secondary transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:font-body-lg peer-placeholder-shown:text-body-lg peer-focus:-translate-y-6 peer-focus:font-label-md peer-focus:text-label-md peer-focus:text-primary"
                htmlFor="email"
              >
                Email address
              </label>
            </div>
            <div className="relative">
              <textarea
                className="peer block w-full resize-none border-0 border-b border-outline-variant bg-transparent py-4 font-body-lg text-body-lg text-on-surface placeholder-transparent transition-colors duration-500 focus:border-primary focus:ring-0"
                id="message"
                name="message"
                placeholder=" "
                rows={4}
              />
              <label
                className="absolute left-0 top-4 -translate-y-6 font-label-md text-label-md uppercase tracking-widest text-secondary transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:font-body-lg peer-placeholder-shown:text-body-lg peer-focus:-translate-y-6 peer-focus:font-label-md peer-focus:text-label-md peer-focus:text-primary"
                htmlFor="message"
              >
                Your message
              </label>
            </div>
            <div className="pt-4">
              <button
                className="rounded-full bg-tertiary px-10 py-4 font-label-md text-label-md uppercase tracking-widest text-on-tertiary transition-all duration-500 ease-in-out hover:bg-tertiary-container hover:text-on-tertiary-container"
                type="submit"
              >
                Send message
              </button>
            </div>
          </form>
        </div>

        <div className="relative mt-12 md:col-span-5 md:mt-0">
          <div className="pointer-events-none absolute -right-12 -top-12 z-0 h-64 w-64 rounded-full bg-surface-container opacity-50 mix-blend-multiply blur-3xl" />
          <div className="relative z-10 mt-stagger-offset flex flex-col gap-6">
            <a
              className="group flex items-center gap-6 rounded-3xl bg-surface-container-lowest p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1"
              href="#wechat"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary transition-colors duration-500 group-hover:bg-primary-container group-hover:text-on-primary-container">
                <span
                  className="material-symbols-outlined text-3xl"
                  style={{
                    fontVariationSettings:
                      "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24",
                  }}
                >
                  chat_bubble
                </span>
              </div>
              <div>
                <p className="mb-1 font-label-md text-label-md uppercase tracking-widest text-secondary">
                  WeChat
                </p>
                <p className="font-body-lg text-body-lg text-on-surface">
                  bubu_placeholder
                </p>
              </div>
            </a>
            <a
              className="group flex items-center gap-6 rounded-3xl bg-surface-container-lowest p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 md:ml-8"
              href="mailto:hello@example.com"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary transition-colors duration-500 group-hover:bg-primary-container group-hover:text-on-primary-container">
                <span
                  className="material-symbols-outlined text-3xl"
                  style={{
                    fontVariationSettings:
                      "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24",
                  }}
                >
                  mail
                </span>
              </div>
              <div>
                <p className="mb-1 font-label-md text-label-md uppercase tracking-widest text-secondary">
                  Email
                </p>
                <p className="font-body-lg text-body-lg text-on-surface">
                  hello@example.com
                </p>
              </div>
            </a>
            <a
              className="group flex items-center gap-6 rounded-3xl bg-surface-container-lowest p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1"
              href="https://github.com/bubu"
              rel="noreferrer"
              target="_blank"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary transition-colors duration-500 group-hover:bg-primary-container group-hover:text-on-primary-container">
                <span
                  className="material-symbols-outlined text-3xl"
                  style={{
                    fontVariationSettings:
                      "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24",
                  }}
                >
                  code
                </span>
              </div>
              <div>
                <p className="mb-1 font-label-md text-label-md uppercase tracking-widest text-secondary">
                  GitHub
                </p>
                <p className="font-body-lg text-body-lg text-on-surface">
                  github.com/bubu
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

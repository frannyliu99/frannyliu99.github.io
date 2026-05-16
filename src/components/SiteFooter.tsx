const footerLinks = [
  { label: "Journal", href: "#" },
  { label: "Archive", href: "#" },
  { label: "Privacy", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 border-t border-outline-variant bg-background px-margin-mobile py-stagger-offset md:flex-row md:px-20">
      <div className="font-display-md mr-auto text-2xl text-primary md:mr-0">Bubu</div>
      <p className="font-body-md text-body-md order-3 text-secondary md:order-2">
        © {new Date().getFullYear()} Bubu. Crafted with intention.
      </p>
      <ul className="order-2 flex items-center gap-8 font-body-md text-body-md md:order-3">
        {footerLinks.map((l) => (
          <li key={l.label}>
            <a
              className="text-secondary-fixed-dim opacity-80 transition-colors duration-500 hover:text-tertiary hover:opacity-100"
              href={l.href}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

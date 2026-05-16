import { useState } from "react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About", end: false },
  { to: "/portfolio", label: "Portfolio", end: false },
  { to: "/contact", label: "Contact", end: false },
] as const;

function navClassName(isActive: boolean) {
  const base =
    "transition-colors duration-500 ease-in-out hover:text-tertiary text-on-surface-variant";
  return isActive
    ? `${base} border-b border-tertiary pb-1 font-bold text-tertiary`
    : base;
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <nav className="fixed top-4 right-4 z-[70] hidden items-center gap-6 rounded-full border border-outline-variant/20 bg-surface-container-low/50 px-6 py-3 shadow-[0px_30px_50px_rgba(45,58,49,0.08)] backdrop-blur-xl transition-all duration-700 ease-in-out hover:scale-[1.02] md:right-20 md:flex md:gap-8">
        <NavLink
          to="/"
          className="font-display-md mr-2 text-2xl text-primary md:mr-6"
          end
          onClick={close}
        >
          Bubu
        </NavLink>
        <ul className="flex items-center gap-8 font-body-md text-label-md uppercase tracking-widest">
          {items.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) => navClassName(isActive)}
                onClick={close}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <nav className="fixed left-4 right-4 top-4 z-[70] flex items-center justify-between rounded-full border border-outline-variant/20 bg-surface/90 px-5 py-3 shadow-[0px_30px_50px_rgba(45,58,49,0.08)] backdrop-blur-md md:hidden">
        <NavLink
          to="/"
          className="font-headline-lg-mobile text-headline-lg-mobile text-primary"
          onClick={close}
        >
          Bubu
        </NavLink>
        <button
          type="button"
          className="text-primary transition-colors hover:text-tertiary"
          aria-expanded={open}
          aria-controls="mobile-nav-sheet"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="material-symbols-outlined">
            {open ? "close" : "menu"}
          </span>
        </button>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-[65] md:hidden" id="mobile-nav-sheet">
          <button
            type="button"
            className="absolute inset-0 bg-inverse-surface/35 backdrop-blur-sm"
            aria-label="Close navigation"
            onClick={close}
          />
          <div
            className="absolute left-4 right-4 top-24 rounded-3xl border border-outline-variant/30 bg-surface/95 p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.12)] backdrop-blur-md"
            style={{ animation: "fadeSlide 420ms ease-out both" }}
          >
            <ul className="flex flex-col gap-4 font-body-md text-label-md uppercase tracking-widest">
              {items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      isActive
                        ? "font-bold text-tertiary"
                        : "text-on-surface-variant"
                    }
                    onClick={close}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}

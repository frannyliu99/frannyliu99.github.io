import { Outlet, useLocation } from "react-router-dom";
import { PaperGrain } from "@/components/PaperGrain";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export function SiteLayout() {
  const { pathname } = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-surface text-on-surface selection:bg-tertiary-fixed selection:text-on-tertiary-fixed">
      <PaperGrain />
      <SiteNav />
      <div key={pathname} className="route-fade-in flex-1">
        <Outlet />
      </div>
      <SiteFooter />
    </div>
  );
}

import { Navigate, Outlet, useLocation, useSearchParams } from "react-router-dom";
import { CURRENT_SEASON, withSeason } from "@/api/jolpica/utils/season";
import { useSeason } from "@/hooks/useSeason";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileNavbar } from "./MobileNavbar";

export function Layout() {
  const { isInvalid } = useSeason();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();

  if (isInvalid) {
    const search = withSeason(searchParams, CURRENT_SEASON).toString();
    return <Navigate to={{ pathname, search }} replace />;
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="mx-auto min-h-dvh outline-none w-full max-w-310 flex-1 px-4 py-8 md:px-10 md:py-10 md:pb-16">
        <Outlet />
      </main>
      <Footer />
      <MobileNavbar />
    </div>
  );
}

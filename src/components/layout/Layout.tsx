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
      <Header />
      <main className="mx-auto w-full max-w-310 flex-1 px-4 py-8 md:px-10 md:py-10 md:pb-16">
        <Outlet />
      </main>
      <Footer />
      <MobileNavbar />
    </div>
  );
}

import { Link } from "react-router-dom";
import { navItems } from "@/components/layout/navItems";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useSeason } from "@/hooks/useSeason";
import { pageTitle } from "@/lib/pageTitle";

export function NotFound() {
  const { pathFor } = useSeason();
  useDocumentTitle(pageTitle("Page not found"));

  return (
    <div className="flex flex-col gap-6 md:gap-7">
      <div className="flex flex-col gap-1.5">
        <p className="font-heading text-xs font-semibold tracking-[0.2em] text-primary uppercase">Error 404</p>
        <h1 className="font-heading text-4xl leading-none font-bold tracking-wide uppercase md:text-6xl">
          Off the track
        </h1>
      </div>
      <div className="flex flex-col gap-5 rounded-xl border border-dashed border-border px-5 py-8 md:px-8">
        <p className="max-w-xl text-muted-foreground">
          This page doesn't exist. The link may be broken or the address mistyped. Pick up from one of these:
        </p>
        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <Link
                to={pathFor(to)}
                className="flex min-h-12 items-center gap-3 rounded-[10px] bg-secondary px-4 font-semibold transition-colors hover:text-primary"
              >
                <Icon className="size-5 text-primary" aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

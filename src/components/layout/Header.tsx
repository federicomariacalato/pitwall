import { Link } from "react-router-dom";
import { Navbar } from "./Navbar";
import { SeasonSelect } from "./SeasonSelect";
import { useSeason } from "@/hooks/useSeason";

export function Header() {
  const { pathFor } = useSeason();

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-15 max-w-310 items-center justify-between gap-x-6 px-4 md:h-17 md:px-10">
        <Link to={pathFor("/")} className="flex items-center gap-2.5 py-3">
          <img src="/favicon.svg" alt="" className="size-8" />
          <span className="font-heading text-[28px] leading-none font-bold tracking-[0.08em] uppercase">
            Pitwall
          </span>
        </Link>
        <Navbar />

        <SeasonSelect />
      </div>
    </header>
  );
}

import { NavLink } from "react-router-dom";
import { navItems } from "./navItems";
import { useSeason } from "@/hooks/useSeason";

export function Navbar() {
  const { pathFor } = useSeason();

  return (
    <nav aria-label="Main" className="hidden gap-1 self-stretch md:flex lg:gap-2">
      {navItems.map(({ to, label }) => (
        <NavLink
          key={to}
          to={pathFor(to)}
          end={to === "/"}
          className={({ isActive }) =>
            `flex items-center border-b-2 px-2.5 text-base font-medium whitespace-nowrap transition-colors lg:px-3.5 ${
              isActive
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

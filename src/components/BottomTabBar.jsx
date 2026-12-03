import { NavLink } from "react-router-dom";
import { Home, Atom, FlaskConical, BookOpen, Trophy } from "lucide-react";

const TABS = [
  { to: "/", label: "Inicio", icon: Home, end: true },
  { to: "/explora", label: "Explora", icon: Atom },
  { to: "/laboratorio", label: "Labo", icon: FlaskConical },
  { to: "/aprendizaje", label: "Aprende", icon: BookOpen },
  { to: "/retos", label: "Retos", icon: Trophy },
];

export default function BottomTabBar() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/90 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-around">
        {TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `flex h-14 min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 transition-colors ${
                isActive ? "text-foreground" : "text-muted-foreground"
              }`
            }
          >
            <tab.icon className="h-5 w-5" />
            <span className="font-mono text-[9px] tracking-wider">{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
import { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation, Link, useNavigate } from "react-router-dom";
import { Menu, X, Atom, ArrowLeft } from "lucide-react";
import BottomTabBar from "@/components/BottomTabBar";
import PullToRefresh from "@/components/PullToRefresh";

const TAB_ITEMS = [
  { to: "/", label: "INICIO", end: true },
  { to: "/explora", label: "EXPLORA" },
  { to: "/laboratorio", label: "LABORATORIO" },
  { to: "/aprendizaje", label: "APRENDIZAJE" },
  { to: "/retos", label: "RETOS" },
];

const MENU_ITEMS = [
  { to: "/guia", label: "GUÍA" },
  { to: "/atomo-3d", label: "ÁTOMO 3D" },
  { to: "/constructor", label: "CONSTRUCTOR" },
  { to: "/moleculas", label: "MOLÉCULAS" },
  { to: "/herramientas", label: "HERRAMIENTAS" },
  { to: "/fabrica", label: "FÁBRICA" },
];

const ALL_ITEMS = [...TAB_ITEMS, ...MENU_ITEMS];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isRoot = location.pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Back button (non-root) or Logo (root) */}
          {isRoot ? (
            <Link to="/" className="group flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary text-foreground transition-all group-hover:border-white/40 group-hover:bg-accent">
                <Atom className="h-5 w-5" />
              </span>
              <div className="leading-none">
                <span className="block font-mono text-sm font-bold tracking-[0.2em]">QUIMIA</span>
                <span className="block text-[10px] tracking-widest text-muted-foreground">LAB · v1.0</span>
              </div>
            </Link>
          ) : (
            <button
              onClick={() => navigate(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-secondary text-foreground transition-all hover:border-white/40 hover:bg-accent"
              aria-label="Volver"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {ALL_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-md px-2.5 py-2 font-mono text-[11px] tracking-wider transition-colors ${
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            aria-label="Menú"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile nav (hamburger) */}
        {open && (
          <nav
            className="border-t border-border bg-background px-4 pt-2 lg:hidden"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
          >
            <div className="grid grid-cols-2 gap-1.5">
              {MENU_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3 font-mono text-xs tracking-wider transition-colors ${
                      isActive
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Page content */}
      <main className="mx-auto max-w-7xl py-8 safe-area-x sm:py-10">
        <PullToRefresh onRefresh={() => Promise.resolve()}>
          <Outlet />
        </PullToRefresh>
      </main>

      {/* Footer */}
      <footer
        className="border-t border-border"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="font-mono text-[11px] tracking-widest text-muted-foreground">
              QUIMIA · NO MEMORICES QUÍMICA. CONSTRÚYELA.
            </p>
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground/70">
              LABORATORIO CIENTÍFICO DIGITAL
            </p>
          </div>

          {/* Créditos */}
          <div className="mt-8 border-t border-border pt-6">
            <p className="mb-4 text-center font-mono text-[11px] tracking-[0.3em] text-muted-foreground">
              CRÉDITOS
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Juan Luis Flores Razo",
                "Bayron Jason Leonel Guevara Rodríguez",
                "Luis Angel Rodríguez Banda",
                "Kamila Abigail Tapia Téllez",
              ].map((name) => (
                <p
                  key={name}
                  className="text-center text-xs text-muted-foreground/80 sm:text-left"
                >
                  {name}
                </p>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Spacer for bottom tab bar on mobile */}
      <div className="lg:hidden" style={{ height: "calc(3.5rem + env(safe-area-inset-bottom))" }} />

      {/* Bottom tab bar (mobile only) */}
      <BottomTabBar />
    </div>
  );
}
import { useMemo, useState } from "react";
import { ELEMENTS, CATEGORIES, STATES, BLOCKS } from "@/data/elements";
import { FILTER_GROUPS, SYNTHETIC_NUMBERS, CATEGORY_STYLES } from "./periodicStyles";
import ElementCell from "./ElementCell";
import { Search, X, Filter } from "lucide-react";

const SHELL_LABELS = ["K", "L", "M", "N", "O", "P", "Q"];

export default function PeriodicTable({ onSelect }) {
  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      ELEMENTS.filter((e) => {
        if (!q) return true;
        return (
          e.name.toLowerCase().includes(q) ||
          e.symbol.toLowerCase() === q ||
          e.symbol.toLowerCase().startsWith(q) ||
          String(e.number) === q
        );
      }).map((e) => e.number)
    );
  }, [query]);

  const filterMatches = useMemo(() => {
    if (activeFilters.length === 0) return null;
    const set = new Set();
    ELEMENTS.forEach((e) => {
      for (const f of activeFilters) {
        if (f.startsWith("block-")) {
          if (e.block === f.slice(6)) { set.add(e.number); break; }
        } else if (f.startsWith("state-")) {
          if (e.state === f.slice(6)) { set.add(e.number); break; }
        } else if (f === "natural") {
          if (!SYNTHETIC_NUMBERS.has(e.number)) { set.add(e.number); break; }
        } else if (f === "synthetic") {
          if (SYNTHETIC_NUMBERS.has(e.number)) { set.add(e.number); break; }
        } else {
          if (e.category === f) { set.add(e.number); break; }
        }
      }
    });
    return set;
  }, [activeFilters]);

  const isDimmed = (el) => {
    if (!query && activeFilters.length === 0) return false;
    if (query && !matches.has(el.number)) return true;
    if (filterMatches && !filterMatches.has(el.number)) return true;
    return false;
  };

  const isHighlighted = (el) => {
    if (query && matches.has(el.number)) return true;
    if (filterMatches && filterMatches.has(el.number)) return true;
    return false;
  };

  const toggleFilter = (key) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const clearAll = () => {
    setQuery("");
    setActiveFilters([]);
  };

  const main = ELEMENTS.filter((e) => e.ypos <= 7);
  const lanthanides = ELEMENTS.filter((e) => e.category === "lanthanide");
  const actinides = ELEMENTS.filter((e) => e.category === "actinide");

  const cellFor = (el) => (
    <ElementCell
      key={el.number}
      element={el}
      onSelect={onSelect}
      dimmed={isDimmed(el)}
      highlighted={isHighlighted(el)}
    />
  );

  return (
    <div>
      {/* Controles */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, símbolo o número atómico…"
            className="w-full rounded-md border border-border bg-card py-2.5 pl-10 pr-9 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-white/50 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 font-mono text-xs tracking-widest text-foreground transition-colors hover:border-white/40"
        >
          <Filter className="h-4 w-4" />
          FILTROS
          {activeFilters.length > 0 && (
            <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-black">
              {activeFilters.length}
            </span>
          )}
        </button>
        {(query || activeFilters.length > 0) && (
          <button
            onClick={clearAll}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2.5 font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            LIMPIAR
          </button>
        )}
      </div>

      {/* Panel de filtros */}
      {showFilters && (
        <div className="mb-5 grid grid-cols-1 gap-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          {FILTER_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">
                {group.label.toUpperCase()}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const active = activeFilters.includes(item.key);
                  return (
                    <button
                      key={item.key}
                      onClick={() => toggleFilter(item.key)}
                      className={`rounded border px-2 py-1 font-mono text-[10px] tracking-wide transition-colors ${
                        active
                          ? "border-white bg-white text-black"
                          : "border-border bg-background text-muted-foreground hover:border-white/40 hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Leyenda */}
      <div className="mb-4 flex flex-wrap gap-2">
        {Object.entries(CATEGORIES).map(([key, cat]) => {
          const s = CATEGORY_STYLES[key];
          return (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 rounded border border-border bg-card px-2 py-1 font-mono text-[9px] tracking-wide text-muted-foreground"
            >
              <span className={`h-2 w-2 rounded-sm border ${s.border} ${s.bg}`} />
              {cat.short}
            </span>
          );
        })}
      </div>

      {/* Tabla — scroll horizontal en móvil */}
      <div className="overflow-x-auto scrollbar-thin pb-2">
        <div className="min-w-[760px]">
          {/* Cuadrícula 18 columnas */}
          <div className="grid grid-cols-18 gap-[3px]" style={{ gridTemplateColumns: "repeat(18, minmax(0, 1fr))" }}>
            {Array.from({ length: 7 * 18 }, (_, i) => {
              const col = (i % 18) + 1;
              const row = Math.floor(i / 18) + 1;
              const el = main.find((e) => e.xpos === col && e.ypos === row);
              if (el) return cellFor(el);
              // Marcador de lantánidos/actínidos
              if (col === 3 && row === 6) {
                return (
                  <div key={`m-${i}`} className="flex aspect-square min-w-[34px] items-center justify-center rounded-[3px] border border-dashed border-white/20 bg-background font-mono text-[8px] text-muted-foreground">
                    57-71
                  </div>
                );
              }
              if (col === 3 && row === 7) {
                return (
                  <div key={`m-${i}`} className="flex aspect-square min-w-[34px] items-center justify-center rounded-[3px] border border-dashed border-white/20 bg-background font-mono text-[8px] text-muted-foreground">
                    89-103
                  </div>
                );
              }
              return <div key={`e-${i}`} className="aspect-square min-w-[34px]" />;
            })}
          </div>

          {/* Espacio */}
          <div className="h-3" />

          {/* Lantánidos y actínidos */}
          <div className="grid gap-[3px] pl-[calc(2*(100%/18)+6px)]" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
            {lanthanides.map(cellFor)}
          </div>
          <div className="mt-[3px] grid gap-[3px] pl-[calc(2*(100%/18)+6px)]" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
            {actinides.map(cellFor)}
          </div>
        </div>
      </div>

      <p className="mt-4 font-mono text-[10px] tracking-wider text-muted-foreground">
        Desliza horizontalmente para ver la tabla completa en móvil.
      </p>
    </div>
  );
}
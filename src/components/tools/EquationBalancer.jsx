import { useState } from "react";
import { balanceEquation } from "@/lib/chemistry";
import { Check, AlertTriangle, Plus, ArrowRight, X, Trash2 } from "lucide-react";

// Compuestos comunes para el constructor visual
const COMMON_COMPOUNDS = [
  "H2", "O2", "N2", "Cl2", "H2O", "CO2", "CO", "NaCl", "NaOH", "HCl",
  "H2SO4", "HNO3", "CaCO3", "CH4", "C2H6", "C3H8", "C2H5OH", "NH3",
  "Fe2O3", "Al2O3", "SO2", "SO3", "NO2", "NaHCO3", "KNO3", "CaO",
  "MgO", "CuO", "ZnO", "C6H12O6", "C12H22O11", "H3PO4", "KOH", "Ca(OH)2",
];

function CompoundSlot({ formula, onRemove }) {
  if (!formula) return <span className="text-muted-foreground/40">—</span>;
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-border bg-secondary px-2.5 py-1.5 font-mono text-sm">
      {formula}
      <button onClick={onRemove} className="text-muted-foreground hover:text-foreground">
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  );
}

export default function EquationBalancer() {
  const [reactants, setReactants] = useState(["H2", "O2"]);
  const [products, setProducts] = useState(["H2O"]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const addReactant = (formula) => {
    if (formula && !reactants.includes(formula)) setReactants([...reactants, formula]);
  };
  const addProduct = (formula) => {
    if (formula && !products.includes(formula)) setProducts([...products, formula]);
  };
  const removeReactant = (i) => setReactants(reactants.filter((_, j) => j !== i));
  const removeProduct = (i) => setProducts(products.filter((_, j) => j !== i));

  const buildEquation = () => {
    return `${reactants.join(" + ")} -> ${products.join(" + ")}`;
  };

  const run = () => {
    try {
      setError("");
      setResult(balanceEquation(buildEquation()));
    } catch (e) {
      setError(e.message || "No se pudo procesar la ecuación");
      setResult(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Constructor visual de la ecuación */}
      <div className="rounded-lg border border-border bg-card p-4">
        <p className="mb-3 font-mono text-[10px] tracking-widest text-muted-foreground">ECUACIÓN</p>

        {/* Reactivos */}
        <div className="mb-2">
          <p className="mb-1.5 font-mono text-[9px] tracking-widest text-muted-foreground">REACTIVOS</p>
          <div className="flex flex-wrap items-center gap-2">
            {reactants.map((r, i) => (
              <div key={i} className="flex items-center gap-2">
                {i > 0 && <Plus className="h-4 w-4 text-muted-foreground" />}
                <CompoundSlot formula={r} onRemove={() => removeReactant(i)} />
              </div>
            ))}
            {reactants.length === 0 && <span className="text-muted-foreground/40 text-sm">Añade reactivos…</span>}
          </div>
        </div>

        {/* Flecha */}
        <div className="flex items-center gap-2 py-2">
          <div className="h-px flex-1 bg-border" />
          <ArrowRight className="h-5 w-5 text-muted-foreground" />
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Productos */}
        <div>
          <p className="mb-1.5 font-mono text-[9px] tracking-widest text-muted-foreground">PRODUCTOS</p>
          <div className="flex flex-wrap items-center gap-2">
            {products.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                {i > 0 && <Plus className="h-4 w-4 text-muted-foreground" />}
                <CompoundSlot formula={p} onRemove={() => removeProduct(i)} />
              </div>
            ))}
            {products.length === 0 && <span className="text-muted-foreground/40 text-sm">Añade productos…</span>}
          </div>
        </div>
      </div>

      {/* Selectores de compuestos */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="mb-2 font-mono text-[9px] tracking-widest text-muted-foreground">AÑADIR REACTIVO</p>
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto scrollbar-thin">
            {COMMON_COMPOUNDS.filter((c) => !reactants.includes(c)).map((c) => (
              <button key={c} onClick={() => addReactant(c)} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground hover:border-white/40 hover:text-foreground">
                + {c}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="mb-2 font-mono text-[9px] tracking-widest text-muted-foreground">AÑADIR PRODUCTO</p>
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto scrollbar-thin">
            {COMMON_COMPOUNDS.filter((c) => !products.includes(c)).map((c) => (
              <button key={c} onClick={() => addProduct(c)} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground hover:border-white/40 hover:text-foreground">
                + {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button onClick={run} className="rounded-md bg-primary px-4 py-2.5 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90">
        BALANCEAR
      </button>

      {error && (
        <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2.5 text-sm text-foreground">
          <AlertTriangle className="h-4 w-4" /> {error}
        </div>
      )}

      {result && (
        <div className="space-y-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">ECUACIÓN BALANCEADA</p>
            <p className="font-display text-base font-bold sm:text-lg">
              {result.reactants} <span className="mx-2 text-muted-foreground">→</span> {result.products}
            </p>
            <div className={`mt-3 inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[10px] tracking-widest ${result.balanced ? "bg-white text-black" : "border border-border text-foreground"}`}>
              {result.balanced ? <><Check className="h-3 w-3" /> BALANCEADA</> : "NO BALANCEADA"}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">CONTEO POR ELEMENTO</p>
            <div className="space-y-1">
              {result.elemList.map((e) => (
                <div key={e} className="flex justify-between border-b border-border py-1 font-mono text-[11px]">
                  <span className="font-bold">{e}</span>
                  <span>Reactivos: {result.counts[e].reactants} · Productos: {result.counts[e].products}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <p className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground">EXPLICACIÓN</p>
            <p className="text-xs leading-relaxed text-foreground/90">
              {result.balanced
                ? "La ecuación está balanceada: hay la misma cantidad de cada elemento a ambos lados de la flecha. La masa se conserva, como establece la ley de Lavoisier."
                : "La ecuación no se pudo balancear. Verifica que los reactivos y productos sean correctos."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
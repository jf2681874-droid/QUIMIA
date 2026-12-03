import { useState } from "react";
import { molarMass, subscript } from "@/lib/chemistry";
import { COMPOUND_NAMES } from "@/data/compounds";

const EXAMPLES = ["H2O", "CO2", "NaCl", "CaCO3", "H2SO4", "C6H12O6", "C2H5OH"];

// Resuelve el input: si es un nombre conocido, lo convierte a fórmula.
function resolveInput(input) {
  const trimmed = input.trim();
  if (!trimmed) return trimmed;
  // Si contiene mayúsculas y números, probablemente es una fórmula
  if (/[A-Z]/.test(trimmed) && /\d|[A-Z][a-z]/.test(trimmed)) {
    return trimmed;
  }
  // Intentar resolver como nombre
  const key = trimmed.toLowerCase();
  if (COMPOUND_NAMES[key]) {
    return COMPOUND_NAMES[key];
  }
  return trimmed;
}

export default function MolarMassCalculator() {
  const [input, setInput] = useState("H2O");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [resolvedName, setResolvedName] = useState("");

  const run = () => {
    try {
      setError("");
      setResolvedName("");
      const resolved = resolveInput(input);
      if (resolved !== input.trim() && COMPOUND_NAMES[input.trim().toLowerCase()]) {
        setResolvedName(`${input.trim()} → ${resolved}`);
      }
      setResult(molarMass(resolved));
    } catch (e) {
      setError(e.message || "Fórmula no reconocida");
      setResult(null);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block font-mono text-[10px] tracking-widest text-muted-foreground">FÓRMULA O NOMBRE</label>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && run()}
          placeholder="Ej: H2O o 'agua' o 'sal de mesa'"
          className="w-full rounded-md border border-border bg-card px-3 py-2.5 font-mono text-sm focus:border-white/50 focus:outline-none"
        />
        <p className="mt-1 font-mono text-[10px] text-muted-foreground">
          Puedes escribir una fórmula (H2O, CO2) o un nombre (agua, sal de mesa, vinagre).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button key={ex} onClick={() => { setInput(ex); setResult(null); setError(""); setResolvedName(""); }} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground hover:border-white/40 hover:text-foreground">
            {ex}
          </button>
        ))}
      </div>

      <button onClick={run} className="rounded-md bg-primary px-4 py-2.5 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90">
        CALCULAR
      </button>

      {resolvedName && (
        <div className="rounded-md border border-border bg-secondary px-3 py-2 font-mono text-[11px] text-muted-foreground">
          {resolvedName}
        </div>
      )}

      {error && (
        <div className="rounded-md border border-border bg-card px-3 py-2.5 text-sm text-foreground">{error}</div>
      )}

      {result && (
        <div className="space-y-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground">MASA MOLAR TOTAL</p>
            <p className="font-display text-3xl font-bold">{result.total.toFixed(3)} <span className="text-base font-normal text-muted-foreground">g/mol</span></p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">DESGLOSE</p>
            <div className="space-y-1">
              {result.breakdown.map((b) => (
                <div key={b.symbol} className="flex items-center justify-between border-b border-border py-1.5 font-mono text-[11px]">
                  <span className="font-bold">{b.symbol}{subscript(b.count)}</span>
                  <span className="text-muted-foreground">{b.count} × {b.mass} = {b.contribution.toFixed(3)} g/mol</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
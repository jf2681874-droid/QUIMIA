import { useState } from "react";
import { CATIONS, ANIONS, solubilityOf, SOLUBILITY_LABEL, SOLUBILITY_RULES } from "@/data/solubility";
import BottomSheetSelect from "@/components/BottomSheetSelect";

export default function SolubilityTable() {
  const [cation, setCation] = useState("Ca²⁺");
  const [anion, setAnion] = useState("Cl⁻");
  const result = solubilityOf(cation, anion);
  const label = SOLUBILITY_LABEL[result];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block font-mono text-[10px] tracking-widest text-muted-foreground">CATIÓN</label>
          <BottomSheetSelect
            value={cation}
            onChange={setCation}
            label="Seleccionar catión"
            options={CATIONS.map((c) => ({ value: c.symbol, label: `${c.symbol} — ${c.name}` }))}
          />
        </div>
        <div>
          <label className="mb-1.5 block font-mono text-[10px] tracking-widest text-muted-foreground">ANIÓN</label>
          <BottomSheetSelect
            value={anion}
            onChange={setAnion}
            label="Seleccionar anión"
            options={ANIONS.map((a) => ({ value: a.symbol, label: `${a.symbol} — ${a.name}` }))}
          />
        </div>
      </div>

      <div className={`rounded-lg px-4 py-3 font-mono text-sm tracking-widest ${label.style}`}>
        {cation} + {anion} → {label.label.toUpperCase()}
      </div>

      <div className="rounded-lg border border-border bg-card p-4">
        <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">REGLAS GENERALES</p>
        <ul className="space-y-1.5">
          {SOLUBILITY_RULES.map((r, i) => (
            <li key={i} className="flex gap-2 text-xs leading-relaxed text-foreground/90">
              <span className="font-mono text-muted-foreground">{i + 1}.</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">TABLA RÁPIDA</p>
        <table className="w-full border-collapse text-center font-mono text-[10px]">
          <thead>
            <tr>
              <th className="border border-border bg-card p-1.5"></th>
              {ANIONS.map((a) => (
                <th key={a.symbol} className="border border-border bg-card p-1.5">{a.symbol}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CATIONS.map((c) => (
              <tr key={c.symbol}>
                <td className="border border-border bg-card p-1.5 font-bold">{c.symbol}</td>
                {ANIONS.map((a) => {
                  const s = solubilityOf(c.symbol, a.symbol);
                  const l = SOLUBILITY_LABEL[s];
                  return (
                    <td key={a.symbol} className={`border border-border p-1.5 ${l.style}`}>
                      {s === "soluble" ? "S" : s === "slight" ? "≈" : "✕"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 flex gap-3 font-mono text-[9px] text-muted-foreground">
          <span>S = soluble</span><span>≈ = ligeramente</span><span>✕ = insoluble</span>
        </div>
      </div>
    </div>
  );
}
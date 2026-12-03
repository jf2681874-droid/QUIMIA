import { useState } from "react";

// Simulación de cambios de estado: calienta o enfría una sustancia.
export default function StateChangeSimulator() {
  const [temp, setTemp] = useState(20); // °C
  const state = temp < 0 ? "Sólido" : temp < 100 ? "Líquido" : "Gas";
  const stateIcon = state === "Sólido" ? "■" : state === "Líquido" ? "≈" : "○";

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-sm">Temperatura: {temp}°C</span>
          <span className="font-mono text-xs tracking-widest text-muted-foreground">{state.toUpperCase()}</span>
        </div>
        <input type="range" min="-50" max="150" value={temp} onChange={(e) => setTemp(+e.target.value)} className="w-full accent-white" />
        <div className="mt-2 flex justify-between font-mono text-[9px] text-muted-foreground">
          <span>-50°C</span><span>0°C (fusión)</span><span>100°C (ebullición)</span><span>150°C</span>
        </div>
      </div>

      <div className="relative h-48 overflow-hidden rounded-lg border border-border bg-card">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-5 gap-1">
            {Array.from({ length: 25 }, (_, i) => (
              <span key={i} className="text-2xl text-foreground/70 transition-all" style={{ transform: state === "Gas" ? `translate(${(Math.random() - 0.5) * 40}px, ${(Math.random() - 0.5) * 40}px)` : "none" }}>
                {stateIcon}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">¿QUÉ PASA?</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">{state === "Sólido" ? "Las partículas están fijas en una estructura ordenada." : state === "Líquido" ? "Las partículas se mueven pero permanecen juntas." : "Las partículas se mueven libremente y se separan."}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">¿POR QUÉ?</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">La temperatura es energía cinética. Más calor = más movimiento de partículas, venciendo las fuerzas de cohesión.</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">CONCEPTO</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">Cambios de estado: fusión (sólido→líquido), vaporización (líquido→gas). El agua funde a 0°C y hierve a 100°C (1 atm).</p>
        </div>
      </div>
    </div>
  );
}
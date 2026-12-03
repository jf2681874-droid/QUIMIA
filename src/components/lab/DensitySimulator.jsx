import { useState } from "react";
import BottomSheetSelect from "@/components/BottomSheetSelect";

// Simulación de densidad: objetos que flotan o se hunden según su densidad.
export default function DensitySimulator() {
  const OBJECTS = [
    { name: "Corcho", density: 0.24, color: "#8a8a8a" },
    { name: "Madera (pino)", density: 0.42, color: "#777" },
    { name: "Madera (roble)", density: 0.75, color: "#666" },
    { name: "Hielo", density: 0.92, color: "#ccc" },
    { name: "Aceite", density: 0.92, color: "#999" },
    { name: "Goma", density: 1.1, color: "#555" },
    { name: "Plástico (PVC)", density: 1.4, color: "#888" },
    { name: "Vidrio", density: 2.5, color: "#aaa" },
    { name: "Cerámica", density: 2.3, color: "#999" },
    { name: "Aluminio", density: 2.7, color: "#777" },
    { name: "Hierro", density: 7.87, color: "#555" },
    { name: "Cobre", density: 8.96, color: "#666" },
    { name: "Plomo", density: 11.34, color: "#444" },
    { name: "Oro", density: 19.3, color: "#333" },
    { name: "Platino", density: 21.45, color: "#3a3a3a" },
  ];
  const LIQUIDS = [
    { name: "Gasolina", density: 0.74 },
    { name: "Alcohol etílico", density: 0.79 },
    { name: "Aceite", density: 0.92 },
    { name: "Agua dulce", density: 1.0 },
    { name: "Agua salada", density: 1.03 },
    { name: "Glicerina", density: 1.26 },
    { name: "Miel", density: 1.42 },
    { name: "Mercurio", density: 13.6 },
  ];
  const [objIdx, setObjIdx] = useState(0);
  const [liqIdx, setLiqIdx] = useState(0);
  const obj = OBJECTS[objIdx];
  const liq = LIQUIDS[liqIdx];
  const floats = obj.density < liq.density;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">OBJETO</p>
          <BottomSheetSelect
            value={objIdx}
            onChange={(v) => setObjIdx(Number(v))}
            label="Seleccionar objeto"
            options={OBJECTS.map((o, i) => ({ value: i, label: `${o.name} (${o.density} g/cm³)` }))}
          />
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">LÍQUIDO</p>
          <BottomSheetSelect
            value={liqIdx}
            onChange={(v) => setLiqIdx(Number(v))}
            label="Seleccionar líquido"
            options={LIQUIDS.map((l, i) => ({ value: i, label: `${l.name} (${l.density} g/cm³)` }))}
          />
        </div>
      </div>

      <div className="relative h-56 overflow-hidden rounded-lg border border-border bg-card">
        <div className="absolute inset-x-0 bottom-0 h-44" style={{ background: "linear-gradient(to top, #1a1a1a, #2a2a2a)" }} />
        <div
          className="absolute left-1/2 h-10 w-10 -translate-x-1/2 rounded transition-all duration-500"
          style={{
            background: obj.color,
            top: floats ? "40%" : "calc(100% - 56px)",
          }}
        />
        <span className="absolute bottom-2 left-3 font-mono text-[10px] text-muted-foreground">{liq.name}</span>
        <span className="absolute right-3 top-2 font-mono text-[10px] tracking-widest" style={{ color: floats ? "#fff" : "#fff" }}>
          {floats ? "FLOTA" : "SE HUNDE"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">¿QUÉ PASA?</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">{floats ? `El objeto flota porque su densidad es menor que la del líquido.` : `El objeto se hunde porque su densidad es mayor que la del líquido.`}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">¿POR QUÉ?</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">El empuje del líquido (principio de Arquímedes) iguala el peso del fluido desplazado. Si el objeto es menos denso, flota.</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">CONCEPTO</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">Densidad = masa / volumen. Compara la densidad del objeto con la del fluido para predecir si flota.</p>
        </div>
      </div>
    </div>
  );
}
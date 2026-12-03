import { useState } from "react";
import BottomSheetSelect from "@/components/BottomSheetSelect";

// Simulador de pH: selecciona una sustancia y observa su pH.
// Base de datos ampliada con muchos ácidos y bases educativos.
const SUBSTANCES = [
  { name: "Agua pura", formula: "H₂O", type: "Neutro", ph: 7.0, strength: "neutro", explanation: "El agua pura tiene pH 7. Ni ácida ni básica. Es la referencia de la escala pH." },
  // Ácidos fuertes
  { name: "Ácido clorhídrico (HCl)", formula: "HCl", type: "Ácido fuerte", ph: 0.5, strength: "acido-fuerte", explanation: "Ácido fuerte que se disocia completamente. Presente en el estómago para la digestión." },
  { name: "Ácido sulfúrico (H₂SO₄)", formula: "H₂SO₄", type: "Ácido fuerte", ph: 0.3, strength: "acido-fuerte", explanation: "Uno de los ácidos más fuertes e importantes de la industria. Se usa en baterías de coche." },
  { name: "Ácido nítrico (HNO₃)", formula: "HNO₃", type: "Ácido fuerte", ph: 0.4, strength: "acido-fuerte", explanation: "Ácido fuerte oxidante. Se usa en fertilizantes y explosivos." },
  { name: "Ácido perclórico (HClO₄)", formula: "HClO₄", type: "Ácido fuerte", ph: 0.2, strength: "acido-fuerte", explanation: "Uno de los ácidos más fuertes conocidos. Muy reactivo y oxidante." },
  // Ácidos débiles
  { name: "Ácido acético (Vinagre)", formula: "CH₃COOH", type: "Ácido débil", ph: 2.4, strength: "acido-debil", explanation: "Ácido débil que se disocia parcialmente. Es el componente principal del vinagre (4-7%)." },
  { name: "Ácido fosfórico (H₃PO₄)", formula: "H₃PO₄", type: "Ácido débil", ph: 2.1, strength: "acido-debil", explanation: "Ácido débil presente en refrescos y fertilizantes. Da sabor ácido a los refrescos." },
  { name: "Ácido carbónico (H₂CO₃)", formula: "H₂CO₃", type: "Ácido débil", ph: 4.7, strength: "acido-debil", explanation: "Ácido débil del agua con gas. Inestable, se descompone en agua y CO₂." },
  { name: "Ácido sulfhídrico (H₂S)", formula: "H₂S", type: "Ácido débil", ph: 4.0, strength: "acido-debil", explanation: "Ácido débil, gas tóxico con característico olor a huevo podrido." },
  { name: "Ácido fluorhídrico (HF)", formula: "HF", type: "Ácido débil", ph: 3.2, strength: "acido-debil", explanation: "Ácido débil pero extremadamente corrosivo. Ataca el vidrio y disuelve huesos." },
  { name: "Ácido cítrico (Limón)", formula: "C₆H₈O₇", type: "Ácido débil", ph: 3.1, strength: "acido-debil", explanation: "Ácido débil natural presente en limones, naranjas y otros cítricos." },
  { name: "Ácido láctico (Yogur)", formula: "C₃H₆O₃", type: "Ácido débil", ph: 3.5, strength: "acido-debil", explanation: "Ácido débil producido por bacterias en el yogur y durante el ejercicio muscular." },
  // Bases fuertes
  { name: "Hidróxido de sodio (NaOH)", formula: "NaOH", type: "Base fuerte", ph: 13.5, strength: "base-fuerte", explanation: "Base fuerte (sosa cáustica). Se disocia completamente. Usada en detergentes e industria." },
  { name: "Hidróxido de potasio (KOH)", formula: "KOH", type: "Base fuerte", ph: 13.6, strength: "base-fuerte", explanation: "Base fuerte (potasa cáustica). Se usa en jabones y baterías alcalinas." },
  { name: "Hidróxido de calcio (Ca(OH)₂)", formula: "Ca(OH)₂", type: "Base fuerte", ph: 12.4, strength: "base-fuerte", explanation: "Base fuerte (cal apagada). Se usa en construcción y agricultura." },
  // Bases débiles
  { name: "Amoníaco (NH₃)", formula: "NH₃", type: "Base débil", ph: 11.6, strength: "base-debil", explanation: "Base débil, gas irritante. Se usa en productos de limpieza y fertilizantes." },
  { name: "Bicarbonato de sodio (NaHCO₃)", formula: "NaHCO₃", type: "Base débil", ph: 8.3, strength: "base-debil", explanation: "Base débil (bicarbonato). Antiácido, levadura y limpiador casero." },
  { name: "Leche de magnesia (Mg(OH)₂)", formula: "Mg(OH)₂", type: "Base débil", ph: 10.5, strength: "base-debil", explanation: "Base débil. Antiácido y laxante. Neutraliza el exceso de ácido estomacal." },
];

const TYPE_LABELS = {
  "acido-fuerte": "ÁCIDO FUERTE",
  "acido-debil": "ÁCIDO DÉBIL",
  "neutro": "NEUTRO",
  "base-debil": "BASE DÉBIL",
  "base-fuerte": "BASE FUERTE",
};

export default function PhSimulator() {
  const [idx, setIdx] = useState(0);
  const sub = SUBSTANCES[idx];

  // Color en escala de grises según pH (oscuro = ácido, claro = base)
  const shade = Math.round((sub.ph / 14) * 255);
  const liquidColor = `rgb(${shade}, ${shade}, ${shade})`;
  const textColor = shade > 128 ? "#000" : "#fff";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Visual del líquido */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="mb-3 flex h-40 items-end justify-center overflow-hidden rounded-md border border-border transition-colors duration-500" style={{ background: liquidColor }}>
            <span className="pb-3 font-mono text-2xl font-bold transition-colors" style={{ color: textColor }}>
              pH {sub.ph.toFixed(1)}
            </span>
          </div>
          <p className="text-center font-mono text-xs tracking-widest text-muted-foreground">{TYPE_LABELS[sub.strength]}</p>
        </div>

        {/* Selector de sustancia */}
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">SUSTANCIA</p>
          <BottomSheetSelect
            value={idx}
            onChange={(v) => setIdx(Number(v))}
            label="Seleccionar sustancia"
            options={SUBSTANCES.map((s, i) => ({ value: i, label: `${s.name} · pH ${s.ph.toFixed(1)}` }))}
          />
          <div className="mt-3 space-y-1 font-mono text-[11px] text-foreground/90">
            <p><span className="text-muted-foreground">Fórmula: </span>{sub.formula}</p>
            <p><span className="text-muted-foreground">Tipo: </span>{sub.type}</p>
            <p><span className="text-muted-foreground">pH: </span>{sub.ph.toFixed(1)}</p>
          </div>
        </div>
      </div>

      {/* Paneles educativos */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">¿QUÉ PASA?</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">
            {sub.strength === "neutro" ? "El agua pura tiene pH 7, ni ácida ni básica." : sub.strength.startsWith("acido") ? "La sustancia libera iones H⁺ en disolución, bajando el pH." : "La sustancia libera iones OH⁻ en disolución, subiendo el pH."}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">¿POR QUÉ?</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">
            {sub.strength.endsWith("fuerte") ? "Los ácidos/bases fuertes se disocian completamente en agua, liberando todos sus iones." : sub.strength === "neutro" ? "El agua se disocia mínimamente en H⁺ y OH⁻ en igual proporción." : "Los ácidos/bases débiles se disocian parcialmente, liberando solo algunos iones."}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">EXPLICACIÓN</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">{sub.explanation}</p>
        </div>
      </div>

      {/* Escala de pH */}
      <div className="rounded-lg border border-border bg-card p-4">
        <p className="mb-3 font-mono text-[10px] tracking-widest text-muted-foreground">ESCALA pH</p>
        <div className="flex h-8 overflow-hidden rounded">
          {Array.from({ length: 14 }, (_, i) => {
            const s = Math.round((i / 13) * 255);
            return (
              <div key={i} className="flex-1" style={{ background: `rgb(${s}, ${s}, ${s})` }} title={`pH ${i}`} />
            );
          })}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-muted-foreground">
          <span>0 ÁCIDO</span>
          <span>7 NEUTRO</span>
          <span>14 BASE</span>
        </div>
      </div>
    </div>
  );
}
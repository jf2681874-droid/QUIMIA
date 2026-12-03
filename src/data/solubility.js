// QUIMIA — Reglas de solubilidad químicamente correctas (simplificadas, educativas).
// No inventa reglas: se basan en las reglas generales estándar de solubilidad.

export const CATIONS = [
  { symbol: "Na⁺", name: "Sodio", charge: "+1" },
  { symbol: "K⁺", name: "Potasio", charge: "+1" },
  { symbol: "NH₄⁺", name: "Amonio", charge: "+1" },
  { symbol: "Ag⁺", name: "Plata", charge: "+1" },
  { symbol: "Ca²⁺", name: "Calcio", charge: "+2" },
  { symbol: "Ba²⁺", name: "Bario", charge: "+2" },
  { symbol: "Mg²⁺", name: "Magnesio", charge: "+2" },
  { symbol: "Fe²⁺", name: "Hierro (II)", charge: "+2" },
  { symbol: "Cu²⁺", name: "Cobre (II)", charge: "+2" },
  { symbol: "Zn²⁺", name: "Zinc", charge: "+2" },
  { symbol: "Pb²⁺", name: "Plomo", charge: "+2" },
  { symbol: "Al³⁺", name: "Aluminio", charge: "+3" },
];

export const ANIONS = [
  { symbol: "NO₃⁻", name: "Nitrato", charge: "-1" },
  { symbol: "Cl⁻", name: "Cloruro", charge: "-1" },
  { symbol: "SO₄²⁻", name: "Sulfato", charge: "-2" },
  { symbol: "CO₃²⁻", name: "Carbonato", charge: "-2" },
  { symbol: "OH⁻", name: "Hidróxido", charge: "-1" },
  { symbol: "S²⁻", name: "Sulfuro", charge: "-2" },
  { symbol: "PO₄³⁻", name: "Fosfato", charge: "-3" },
  { symbol: "CH₃COO⁻", name: "Acetato", charge: "-1" },
];

// Excepciones: clave "catión|anión" -> "insoluble" | "slight"
const EXCEPTIONS = {
  "Ag⁺|Cl⁻": "insoluble",
  "Pb²⁺|Cl⁻": "slight",
  "Ca²⁺|SO₄²⁻": "slight",
  "Ba²⁺|SO₄²⁻": "insoluble",
  "Pb²⁺|SO₄²⁻": "insoluble",
  "Ag⁺|SO₄²⁻": "slight",
  // Carbonatos: solo grupo 1 y NH4 son solubles
  "Ca²⁺|CO₃²⁻": "insoluble",
  "Ba²⁺|CO₃²⁻": "insoluble",
  "Mg²⁺|CO₃²⁻": "insoluble",
  "Fe²⁺|CO₃²⁻": "insoluble",
  "Cu²⁺|CO₃²⁻": "insoluble",
  "Zn²⁺|CO₃²⁻": "insoluble",
  "Pb²⁺|CO₃²⁻": "insoluble",
  "Ag⁺|CO₃²⁻": "insoluble",
  "Al³⁺|CO₃²⁻": "insoluble",
  // Hidróxidos: grupo 1 y NH4 solubles; Ca/Ba/Sr ligeramente
  "Ca²⁺|OH⁻": "slight",
  "Ba²⁺|OH⁻": "slight",
  "Mg²⁺|OH⁻": "insoluble",
  "Fe²⁺|OH⁻": "insoluble",
  "Cu²⁺|OH⁻": "insoluble",
  "Zn²⁺|OH⁻": "insoluble",
  "Pb²⁺|OH⁻": "insoluble",
  "Ag⁺|OH⁻": "insoluble",
  "Al³⁺|OH⁻": "insoluble",
  // Sulfuros
  "Ca²⁺|S²⁻": "slight",
  "Ba²⁺|S²⁻": "slight",
  "Mg²⁺|S²⁻": "slight",
  "Fe²⁺|S²⁻": "insoluble",
  "Cu²⁺|S²⁻": "insoluble",
  "Zn²⁺|S²⁻": "insoluble",
  "Pb²⁺|S²⁻": "insoluble",
  "Ag⁺|S²⁻": "insoluble",
  "Al³⁺|S²⁻": "insoluble",
  // Fosfatos
  "Ca²⁺|PO₄³⁻": "insoluble",
  "Ba²⁺|PO₄³⁻": "insoluble",
  "Mg²⁺|PO₄³⁻": "insoluble",
  "Fe²⁺|PO₄³⁻": "insoluble",
  "Cu²⁺|PO₄³⁻": "insoluble",
  "Zn²⁺|PO₄³⁻": "insoluble",
  "Pb²⁺|PO₄³⁻": "insoluble",
  "Ag⁺|PO₄³⁻": "insoluble",
  "Al³⁺|PO₄³⁻": "insoluble",
};

const ALWAYS_SOLUBLE_CATIONS = new Set(["Na⁺", "K⁺", "NH₄⁺"]);
const ALWAYS_SOLUBLE_ANIONS = new Set(["NO₃⁻", "CH₃COO⁻"]);

export function solubilityOf(cation, anion) {
  if (ALWAYS_SOLUBLE_CATIONS.has(cation) || ALWAYS_SOLUBLE_ANIONS.has(anion)) return "soluble";
  const key = `${cation}|${anion}`;
  if (EXCEPTIONS[key]) return EXCEPTIONS[key];
  // Regla por defecto según anión
  if (anion === "Cl⁻" || anion === "SO₄²⁻") return "soluble";
  if (anion === "CO₃²⁻" || anion === "PO₄³⁻" || anion === "S²⁻" || anion === "OH⁻") return "insoluble";
  return "soluble";
}

export const SOLUBILITY_LABEL = {
  soluble: { label: "Soluble", style: "bg-white text-black" },
  slight: { label: "Ligeramente soluble", style: "border border-border bg-secondary text-foreground" },
  insoluble: { label: "Insoluble", style: "border border-dashed border-border bg-background text-muted-foreground" },
};

export const SOLUBILITY_RULES = [
  "Todas las sales de nitrato (NO₃⁻) y acetato (CH₃COO⁻) son solubles.",
  "Todas las sales de Na⁺, K⁺ y NH₄⁺ son solubles.",
  "Todos los cloruros son solubles, excepto Ag⁺, Pb²⁺ y Hg₂²⁺.",
  "Todos los sulfatos son solubles, excepto Ba²⁺ y Pb²⁺ (Ca²⁺ y Ag⁺ son ligeramente solubles).",
  "La mayoría de los carbonatos, fosfatos, sulfuros e hidróxidos son insolubles, excepto los de grupo 1 y NH₄⁺.",
];
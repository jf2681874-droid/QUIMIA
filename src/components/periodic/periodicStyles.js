import { CATEGORIES } from "@/data/elements";

// Estilos por categoría — solo negro/blanco/gris, diferenciados por tono y borde
export const CATEGORY_STYLES = {
  "alkali-metal": { bg: "bg-secondary", border: "border-white/70", dot: "bg-white" },
  "alkaline-earth": { bg: "bg-secondary", border: "border-white/50", dot: "bg-white/80" },
  "transition-metal": { bg: "bg-card", border: "border-white/35", dot: "bg-white/60" },
  "post-transition": { bg: "bg-card", border: "border-white/25", dot: "bg-white/45" },
  "metalloid": { bg: "bg-card", border: "border-dashed border-white/45", dot: "bg-white/55" },
  "nonmetal": { bg: "bg-background", border: "border-white/55", dot: "bg-white" },
  "halogen": { bg: "bg-background", border: "border-white/40", dot: "bg-white/70" },
  "noble-gas": { bg: "bg-background", border: "border-dashed border-white/30", dot: "bg-white/40" },
  "lanthanide": { bg: "bg-secondary/60", border: "border-white/20", dot: "bg-white/35" },
  "actinide": { bg: "bg-secondary/40", border: "border-dashed border-white/20", dot: "bg-white/30" },
  "unknown": { bg: "bg-background", border: "border-dashed border-white/15", dot: "bg-white/20" },
};

export const FILTER_GROUPS = [
  {
    label: "Categoría",
    items: [
      { key: "alkali-metal", label: CATEGORIES["alkali-metal"].label },
      { key: "alkaline-earth", label: CATEGORIES["alkaline-earth"].label },
      { key: "transition-metal", label: CATEGORIES["transition-metal"].label },
      { key: "post-transition", label: CATEGORIES["post-transition"].label },
      { key: "metalloid", label: CATEGORIES["metalloid"].label },
      { key: "nonmetal", label: CATEGORIES["nonmetal"].label },
      { key: "halogen", label: CATEGORIES["halogen"].label },
      { key: "noble-gas", label: CATEGORIES["noble-gas"].label },
      { key: "lanthanide", label: CATEGORIES["lanthanide"].label },
      { key: "actinide", label: CATEGORIES["actinide"].label },
    ],
  },
  {
    label: "Bloque",
    items: [
      { key: "block-s", label: "Bloque s" },
      { key: "block-p", label: "Bloque p" },
      { key: "block-d", label: "Bloque d" },
      { key: "block-f", label: "Bloque f" },
    ],
  },
  {
    label: "Estado (STP)",
    items: [
      { key: "state-solid", label: "Sólidos" },
      { key: "state-liquid", label: "Líquidos" },
      { key: "state-gas", label: "Gases" },
      { key: "state-unknown", label: "Desconocido" },
    ],
  },
  {
    label: "Tipo",
    items: [
      { key: "natural", label: "Naturales" },
      { key: "synthetic", label: "Sintéticos" },
    ],
  },
];

// Elementos naturales (Z <= 92, excepto Tc, Pm, Np, Pu que son principalmente sintéticos/radiactivos)
export const SYNTHETIC_NUMBERS = new Set([43, 61, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118]);
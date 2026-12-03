import { useState } from "react";
import { motion } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import PhSimulator from "@/components/lab/PhSimulator";
import DensitySimulator from "@/components/lab/DensitySimulator";
import StateChangeSimulator from "@/components/lab/StateChangeSimulator";
import ContextualHelp from "@/components/ContextualHelp";

const MODULES = [
  { key: "ph", label: "pH y ácidos", component: PhSimulator },
  { key: "density", label: "Densidad", component: DensitySimulator },
  { key: "states", label: "Cambios de estado", component: StateChangeSimulator },
];

export default function Laboratorio() {
  const [tab, setTab] = useState("ph");
  const Active = MODULES.find((m) => m.key === tab).component;

  return (
    <SectionShell
      code="SECCIÓN · 14"
      title="Laboratorio Virtual"
      tagline="SIMULACIONES QUÍMICAS"
      description="Experimentos simulados de pH, ácidos y bases, densidad y cambios de estado. Cada experiencia explica qué pasa, por qué pasa y qué concepto se aprende. Simulación educativa, no instrucciones para experimentos reales."
    >
      <ContextualHelp
        sectionId="laboratorio"
        title="Laboratorio Virtual"
        text="Este es el Laboratorio. Aquí puedes experimentar con simulaciones de pH (ácidos y bases), densidad (flotar y hundirse) y cambios de estado. Cada simulación explica qué pasa, por qué pasa y qué concepto químico estás aprendiendo."
      />
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {MODULES.map((m) => (
            <button
              key={m.key}
              onClick={() => setTab(m.key)}
              className={`rounded-md px-3 py-2 font-mono text-[11px] tracking-widest transition-colors ${
                tab === m.key ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {m.label.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-border bg-background p-4 sm:p-6">
          <Active />
        </div>
        <p className="mt-4 rounded border border-dashed border-border bg-card p-3 font-mono text-[10px] leading-relaxed text-muted-foreground">
          QUIMIA es una simulación educativa. No proporciona instrucciones para realizar experimentos reales. Consulta siempre a un profesional y la normativa de seguridad antes de manipular sustancias.
        </p>
      </motion.div>
    </SectionShell>
  );
}
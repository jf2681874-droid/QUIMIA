import { useState } from "react";
import { motion } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import EquationBalancer from "@/components/tools/EquationBalancer";
import MolarMassCalculator from "@/components/tools/MolarMassCalculator";
import SolubilityTable from "@/components/tools/SolubilityTable";
import IonsInfo from "@/components/tools/IonsInfo";
import ContextualHelp from "@/components/ContextualHelp";
import { Link } from "react-router-dom";
import { Scale, Calculator, Beaker, Atom, Boxes, Microscope } from "lucide-react";

const TABS = [
  { key: "balance", label: "Balanceador", component: EquationBalancer },
  { key: "mass", label: "Masa molar", component: MolarMassCalculator },
  { key: "solubility", label: "Solubilidad", component: SolubilityTable },
  { key: "ions", label: "Iones", component: IonsInfo },
];

const LINKS = [
  { to: "/explora", icon: Atom, label: "Tabla periódica" },
  { to: "/atomo-3d", icon: Microscope, label: "Visor de átomos" },
  { to: "/moleculas", icon: Boxes, label: "Visor de moléculas" },
];

export default function Herramientas() {
  const [tab, setTab] = useState("balance");
  const Active = TABS.find((t) => t.key === tab).component;

  return (
    <SectionShell
      code="SECCIÓN · 15"
      title="Herramientas Químicas"
      tagline="UTILIDAD QUÍMICA FUNCIONAL"
      description="Balanceador de ecuaciones, calculadora de masa molar, tabla de solubilidad e información de iones. Más herramientas en otras secciones."
    >
      <ContextualHelp
        sectionId="herramientas"
        title="Herramientas Químicas"
        text="Aquí encontrarás herramientas útiles: el balanceador de ecuaciones (construye la ecuación visualmente), la calculadora de masa molar (acepta fórmulas y nombres), la tabla de solubilidad y la información de iones. Cambia entre pestañas para usar cada herramienta."
      />
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        {/* Enlaces a herramientas externas */}
        <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="group flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-white/30 hover:bg-accent">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary">
                <l.icon className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs tracking-widest">{l.label.toUpperCase()}</span>
            </Link>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-md px-3 py-2 font-mono text-[11px] tracking-widest transition-colors ${
                tab === t.key ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-border bg-background p-4 sm:p-6">
          <Active />
        </div>
      </motion.div>
    </SectionShell>
  );
}
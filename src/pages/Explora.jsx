import { useState } from "react";
import { motion } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import PeriodicTable from "@/components/periodic/PeriodicTable";
import ElementDetail from "@/components/periodic/ElementDetail";
import ContextualHelp from "@/components/ContextualHelp";

export default function Explora() {
  const [selected, setSelected] = useState(null);

  return (
    <SectionShell
      code="SECCIÓN · 07"
      title="Explora"
      tagline="TABLA PERIÓDICA INTERACTIVA · 118 ELEMENTOS"
      description="Una tabla periódica completa con los 118 elementos reales, organizada por grupos, períodos y bloques. Busca por nombre, símbolo o número atómico y filtra por categoría, bloque, estado y tipo."
    >
      <ContextualHelp
        sectionId="explora"
        title="Tabla Periódica"
        text="Esta es la tabla periódica con los 118 elementos reales. Busca por nombre, símbolo o número atómico. Filtra por categoría, bloque o estado. Toca cualquier elemento para ver su información completa con un modelo atómico animado."
      />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <PeriodicTable onSelect={setSelected} />
      </motion.div>
      <ElementDetail element={selected} onClose={() => setSelected(null)} />
    </SectionShell>
  );
}
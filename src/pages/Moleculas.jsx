import { motion } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import MoleculeBuilder from "@/components/molecule/MoleculeBuilder";
import ContextualHelp from "@/components/ContextualHelp";

export default function Moleculas() {
  const params = new URLSearchParams(window.location.search);
  const el = params.get("el") || "H";

  return (
    <SectionShell
      code="SECCIÓN · 13"
      title="Moléculas"
      tagline="CONSTRUCTOR Y VISOR DE MOLÉCULAS"
      description="Combina elementos libremente para formar moléculas. Cuando se identifica un compuesto conocido, se muestra fórmula, nombre, composición, enlaces y un modelo 3D simplificado y educativo."
    >
      <ContextualHelp
        sectionId="moleculas"
        title="Moléculas"
        text="Aquí puedes crear moléculas combinando elementos. Selecciona un elemento y añade átomos para construir una molécula. Si la combinación coincide con un compuesto conocido, QUIMIA mostrará su nombre, fórmula y un modelo 3D."
      />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <MoleculeBuilder initialEl={el} />
      </motion.div>
    </SectionShell>
  );
}
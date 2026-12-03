import { motion } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import AtomBuilder from "@/components/atom/AtomBuilder";
import ContextualHelp from "@/components/ContextualHelp";

export default function Constructor() {
  const params = new URLSearchParams(window.location.search);
  const z = parseInt(params.get("z") || "6", 10);

  return (
    <SectionShell
      code="SECCIÓN · 12"
      title="Constructor de Átomos"
      tagline="CONSTRUCCIÓN LIBRE"
      description="Añade o quita protones, neutrones y electrones libremente. Cálculo en tiempo real de número atómico, número másico, carga eléctrica y elemento correspondiente. Detección de átomos neutros, cationes, aniones e isótopos."
    >
      <ContextualHelp
        sectionId="constructor"
        title="Constructor de Átomos"
        text="Aquí puedes construir átomos libremente. Usa los botones + y − para añadir o quitar protones, neutrones y electrones. Observa en tiempo real cómo cambia el elemento, la masa, la carga y el tipo de especie (neutro, catión, anión o isótopo)."
      />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <AtomBuilder initialZ={z} />
      </motion.div>
    </SectionShell>
  );
}
import { motion } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import FactoryGame from "@/components/fabrica/FactoryGame";

export default function Fabrica() {
  return (
    <SectionShell
      code="SECCIÓN · 25"
      title="Modo Fábrica / Planeta"
      tagline="QUÍMICA AMBIENTAL"
      description="Administra una fábrica durante 8 rondas. Cada proceso industrial genera contaminación: elige tratamientos químicos para reducir el impacto. Equilibra presupuesto, producción y salud ambiental."
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <FactoryGame />
      </motion.div>
    </SectionShell>
  );
}
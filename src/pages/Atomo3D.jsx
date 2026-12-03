import { motion } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import Atom3DViewer from "@/components/atom/Atom3DViewer";
import ContextualHelp from "@/components/ContextualHelp";

export default function Atomo3D() {
  const params = new URLSearchParams(window.location.search);
  const z = parseInt(params.get("z") || "6", 10);

  return (
    <SectionShell
      code="SECCIÓN · 11"
      title="Átomo 3D"
      tagline="VISUALIZADOR ATÓMICO INTERACTIVO"
      description="Visualizador atómico en tres dimensiones con rotación, zoom y capas electrónicas K, L, M, N, O, P, Q. Protones, neutrones y electrones representados con una nota educativa sobre el modelo simplificado."
    >
      <ContextualHelp
        sectionId="atomo-3d"
        title="Átomo 3D"
        text="Este es el Átomo 3D. Aquí puedes observar de forma simplificada cómo se distribuyen los electrones alrededor del núcleo. Arrastra para rotar, usa la rueda del ratón o pellizca para hacer zoom, y toca una capa para ver su información."
      />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Atom3DViewer initialZ={z} />
      </motion.div>
    </SectionShell>
  );
}
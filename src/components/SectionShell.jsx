import { motion } from "framer-motion";

/**
 * Estructura común para las secciones de QUIMIA durante la Fase 1.
 * Cada sección muestra encabezado, descripción y una zona preparada
 * para el contenido que se implementará en fases posteriores.
 */
export default function SectionShell({ code, title, tagline, description, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative"
    >
      <div className="mb-8 border-b border-border pb-6">
        <div className="mb-2 flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-widest text-muted-foreground">
            {code}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {tagline && (
          <p className="mt-1 font-mono text-xs tracking-widest text-muted-foreground">
            {tagline}
          </p>
        )}
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      {children}
    </motion.section>
  );
}
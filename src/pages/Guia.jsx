import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import GuiaModule from "@/components/guia/GuiaModule";
import { GUIDE_MODULES } from "@/data/guia";
import { ArrowRight, Atom, Compass, Microscope, Boxes, FlaskConical, Calculator, BookOpen, Trophy, Factory, GraduationCap, Lightbulb } from "lucide-react";

const ICONS = { Atom, Compass, Microscope, Boxes, FlaskConical, Calculator, BookOpen, Trophy, Factory, GraduationCap, Lightbulb };

export default function Guia() {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = GUIDE_MODULES.length;

  if (activeIndex !== null) {
    const module = GUIDE_MODULES[activeIndex];
    return (
      <SectionShell
        code="SECCIÓN · 30"
        title="Guía de QUIMIA"
        tagline="TUTORIAL INTERACTIVO"
      >
        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <GuiaModule
                module={module}
                index={activeIndex}
                total={total}
                onPrev={() => setActiveIndex((i) => Math.max(0, i - 1))}
                onNext={() => setActiveIndex((i) => Math.min(total - 1, i + 1))}
                onBack={() => setActiveIndex(null)}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </SectionShell>
    );
  }

  return (
    <SectionShell
      code="SECCIÓN · 30"
      title="Guía de QUIMIA"
      tagline="APRENDE A USAR QUIMIA"
      description="Aprende a utilizar QUIMIA y descubre todo lo que puedes hacer. Cada módulo explica una parte de la plataforma con ejemplos y enlaces para practicar."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDE_MODULES.map((m, i) => {
          const Icon = ICONS[m.icon] || Atom;
          return (
            <motion.button
              key={m.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              onClick={() => setActiveIndex(i)}
              className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 text-left transition-all hover:border-white/30 hover:bg-accent"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-secondary text-foreground transition-colors group-hover:border-white/40">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  MÓDULO {m.number}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold">{m.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {m.short}
              </p>
              <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-muted-foreground transition-colors group-hover:text-foreground">
                ABRIR
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </SectionShell>
  );
}
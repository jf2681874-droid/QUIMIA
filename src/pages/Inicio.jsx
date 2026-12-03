import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Atom, FlaskConical, Boxes, Calculator, BookOpen, Trophy, Factory, Microscope, GraduationCap } from "lucide-react";
import Particles from "@/components/Particles";

const FEATURES = [
  { to: "/guia", icon: GraduationCap, title: "Guía de QUIMIA", desc: "Tutorial interactivo: aprende a usar cada herramienta paso a paso." },
  { to: "/explora", icon: Atom, title: "Explora", desc: "Tabla periódica interactiva con los 118 elementos reales." },
  { to: "/atomo-3d", icon: Microscope, title: "Átomo 3D", desc: "Visualizador atómico con capas y electrones animados." },
  { to: "/constructor", icon: Atom, title: "Constructor", desc: "Construye átomos libremente y observa cargas e isótopos." },
  { to: "/moleculas", icon: Boxes, title: "Moléculas", desc: "Combina elementos y descubre compuestos conocidos." },
  { to: "/laboratorio", icon: FlaskConical, title: "Laboratorio", desc: "Simulaciones de pH, reacciones, solubilidad y más." },
  { to: "/herramientas", icon: Calculator, title: "Herramientas", desc: "Balanceador, masa molar, solubilidad e iones." },
  { to: "/aprendizaje", icon: BookOpen, title: "Aprendizaje", desc: "Práctica por tema, dificultad y número de preguntas." },
  { to: "/retos", icon: Trophy, title: "Retos", desc: "Desafíos químicos con puntos, racha y temporizador." },
  { to: "/fabrica", icon: Factory, title: "Fábrica", desc: "Química ambiental: decisiones, consecuencias y ecología." },
];

export default function Inicio() {
  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative -mx-4 -mt-8 overflow-hidden border-b border-border sm:-mx-6 sm:-mt-10">
        <div className="absolute inset-0 bg-grid bg-grid-fade" />
        <Particles density={70} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
              LABORATORIO CIENTÍFICO DIGITAL
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-6xl font-bold tracking-tight text-glow sm:text-8xl"
          >
            QUIMIA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 font-mono text-sm tracking-widest text-foreground/90 sm:text-base"
          >
            NO MEMORICES QUÍMICA. CONSTRÚYELA.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Explora átomos, descubre elementos, experimenta y aprende química
            de una manera diferente.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              to="/explora"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-mono text-sm font-semibold tracking-widest text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] glow-soft sm:w-auto"
            >
              COMENZAR
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/explora"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-secondary/40 px-6 py-3 font-mono text-sm font-semibold tracking-widest text-foreground transition-all hover:border-white/40 hover:bg-secondary active:scale-[0.98] sm:w-auto"
            >
              EXPLORAR
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16">
        <div className="mb-10 flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-widest text-muted-foreground">
            MÓDULOS
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.to}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <Link
                to={f.to}
                className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all hover:border-white/30 hover:bg-accent"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-border bg-secondary text-foreground transition-colors group-hover:border-white/40">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
                <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-muted-foreground transition-colors group-hover:text-foreground">
                  ABRIR
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MANIFIESTO */}
      <section className="rounded-lg border border-border bg-card p-8 sm:p-12">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-widest text-muted-foreground">
            MANIFIESTO
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <p className="max-w-3xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
          QUIMIA integra <span className="font-semibold">exploración</span>,{" "}
          <span className="font-semibold">construcción</span>,{" "}
          <span className="font-semibold">simulación</span>,{" "}
          <span className="font-semibold">herramientas</span>,{" "}
          <span className="font-semibold">aprendizaje</span>,{" "}
          <span className="font-semibold">retos</span> y{" "}
          <span className="font-semibold">química ambiental</span> en una sola
          plataforma.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          La exploración es libre: accede a la tabla periódica, al átomo 3D, al
          constructor, a las moléculas y al laboratorio sin completar misiones.
          Los objetivos y la progresión viven solo en el espacio de aprendizaje,
          los retos y el modo fábrica.
        </p>
      </section>
    </div>
  );
}
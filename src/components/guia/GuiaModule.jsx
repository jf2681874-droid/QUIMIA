import { Link } from "react-router-dom";
import { ArrowRight, Atom, Compass, Microscope, Boxes, FlaskConical, Calculator, BookOpen, Trophy, Factory, GraduationCap, Lightbulb, ArrowLeft, ChevronRight } from "lucide-react";

const ICONS = { Atom, Compass, Microscope, Boxes, FlaskConical, Calculator, BookOpen, Trophy, Factory, GraduationCap, Lightbulb };

export default function GuiaModule({ module, index, total, onPrev, onNext, onBack }) {
  const Icon = ICONS[module.icon] || Atom;
  const hasPrev = index > 0;
  const hasNext = index < total - 1;

  return (
    <div className="space-y-6">
      {/* Encabezado del módulo */}
      <div className="flex items-center gap-4 border-b border-border pb-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-secondary">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">
            MÓDULO {module.number} DE {total}
          </p>
          <h2 className="font-display text-xl font-bold sm:text-2xl">{module.title}</h2>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="h-1 w-full overflow-hidden rounded bg-border">
        <div
          className="h-full bg-white transition-all"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      {/* Contenido */}
      <div className="space-y-4">
        {module.sections.map((section, i) => {
          if (section.type === "paragraph") {
            return (
              <p key={i} className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                {section.text}
              </p>
            );
          }
          if (section.type === "callout") {
            return (
              <div key={i} className="rounded-lg border border-white/20 bg-secondary p-4">
                <p className="text-sm font-medium leading-relaxed text-foreground sm:text-base">
                  {section.text}
                </p>
              </div>
            );
          }
          if (section.type === "list") {
            return (
              <div key={i} className="rounded-lg border border-border bg-card p-4">
                {section.title && (
                  <p className="mb-3 font-mono text-[10px] tracking-widest text-muted-foreground">
                    {section.title.toUpperCase()}
                  </p>
                )}
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex gap-2 text-sm text-foreground/90">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          }
          if (section.type === "steps") {
            return (
              <div key={i} className="space-y-2">
                {section.items.map((step, j) => (
                  <Link
                    key={j}
                    to={step.to}
                    className="group flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-all hover:border-white/30 hover:bg-accent"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background font-mono text-xs font-bold">
                      {j + 1}
                    </span>
                    <span className="flex-1 text-sm text-foreground/90">{step.text}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            );
          }
          if (section.type === "formula") {
            return (
              <div key={i} className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                <span className="font-display text-2xl font-bold sm:text-3xl">{section.formula}</span>
                <span className="flex-1 text-sm text-muted-foreground">{section.caption}</span>
              </div>
            );
          }
          if (section.type === "concept") {
            return (
              <div key={i} className="rounded-lg border border-border bg-card p-4">
                <p className="font-display text-base font-semibold text-foreground">{section.term}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">DEFINICIÓN: </span>
                  {section.definition}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">EJEMPLO: </span>
                  {section.example}
                </p>
              </div>
            );
          }
          if (section.type === "tryIt") {
            return (
              <Link
                key={i}
                to={section.to}
                className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-xs tracking-widest text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] glow-soft"
              >
                {section.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            );
          }
          return null;
        })}
      </div>

      {/* Navegación */}
      <div className="flex items-center justify-between border-t border-border pt-5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> VOLVER A LA GUÍA
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className="inline-flex h-11 items-center gap-1.5 rounded-md border border-border bg-card px-4 font-mono text-[10px] tracking-widest text-foreground transition-colors hover:border-white/40 hover:bg-accent disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> ANTERIOR
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="inline-flex h-11 items-center gap-1.5 rounded-md bg-primary px-4 font-mono text-[10px] tracking-widest text-primary-foreground transition-all hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            SIGUIENTE <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
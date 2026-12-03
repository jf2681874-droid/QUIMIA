import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES, STATES } from "@/data/elements";
import { ELEMENT_INFO } from "@/data/elementInfo";
import { commonIonsFor, neutronsFor, valenceElectronsFor } from "./elementHelpers";
import BohrModel from "./BohrModel";
import { Link } from "react-router-dom";
import { X, Atom, Boxes, Microscope } from "lucide-react";

const SHELL_LABELS = ["K", "L", "M", "N", "O", "P", "Q"];

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-border py-1.5">
      <span className="font-mono text-[11px] tracking-wide text-muted-foreground">{label}</span>
      <span className="text-right font-mono text-[11px] text-foreground">{value ?? "No establecido"}</span>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="mb-3 font-mono text-[10px] tracking-widest text-muted-foreground">{title}</p>
      {children}
    </div>
  );
}

export default function ElementDetail({ element, onClose }) {
  if (!element) return null;
  const el = element;
  const cat = CATEGORIES[el.category];
  const neutrons = neutronsFor(el);
  const valence = valenceElectronsFor(el);
  const ions = commonIonsFor(el);
  const info = ELEMENT_INFO[el.number] || {};

  return (
    <Dialog open={!!el} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto border-border bg-background p-0 scrollbar-thin">
        <DialogHeader className="sr-only">
          <DialogTitle>{el.name}</DialogTitle>
        </DialogHeader>

        {/* Botón X — siempre visible, bien posicionado */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-50 flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background/90 backdrop-blur-sm text-foreground transition-colors hover:bg-accent"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Cabecera visual con modelo atómico animado */}
        <div className="relative flex flex-col items-center border-b border-border bg-card px-4 pb-6 pt-8">
          <span className="font-mono text-xs tracking-widest text-muted-foreground">
            NÚMERO ATÓMICO {el.number}
          </span>

          <div className="my-3">
            <BohrModel element={el} size={230} />
          </div>

          <span className="font-display text-5xl font-bold leading-none">{el.symbol}</span>
          <span className="mt-1.5 text-lg text-foreground/90">{el.name}</span>

          <span className="mt-2 font-mono text-xs tracking-widest text-muted-foreground">
            MASA ATÓMICA {el.mass} u
          </span>

          <p className="mt-3 text-center font-mono text-[10px] tracking-widest text-muted-foreground">
            {cat.label.toUpperCase()} · {STATES[el.state]?.label.toUpperCase()} · GRUPO {el.group} · PERÍODO {el.period} · BLOQUE {el.block.toUpperCase()}
          </p>
        </div>

        {/* Botones de acción */}
        <div className="grid grid-cols-1 gap-2 border-b border-border p-4 sm:grid-cols-3">
          <Link
            to={`/atomo-3d?z=${el.number}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-secondary px-3 font-mono text-[11px] tracking-widest transition-colors hover:border-white/40 hover:bg-accent"
          >
            <Microscope className="h-4 w-4" /> VER ÁTOMO 3D
          </Link>
          <Link
            to={`/constructor?z=${el.number}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-secondary px-3 font-mono text-[11px] tracking-widest transition-colors hover:border-white/40 hover:bg-accent"
          >
            <Atom className="h-4 w-4" /> CONSTRUIR ÁTOMO
          </Link>
          <Link
            to={`/moleculas?el=${el.symbol}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-secondary px-3 font-mono text-[11px] tracking-widest transition-colors hover:border-white/40 hover:bg-accent"
          >
            <Boxes className="h-4 w-4" /> CREAR MOLÉCULA
          </Link>
        </div>

        {/* Secciones organizadas */}
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
          <Section title="IDENTIDAD">
            <Row label="Nombre" value={el.name} />
            <Row label="Símbolo" value={el.symbol} />
            <Row label="Número atómico (Z)" value={el.number} />
            <Row label="Masa atómica (u)" value={el.mass} />
            <Row label="Protones" value={el.number} />
            <Row label="Electrones (átomo neutro)" value={el.number} />
            <Row label="Neutrones (isótopo rep.)" value={`${neutrons} (de ${Math.round(el.mass)})`} />
            <Row label="Grupo" value={el.group} />
            <Row label="Período" value={el.period} />
            <Row label="Bloque" value={el.block.toUpperCase()} />
            <Row label="Categoría" value={cat.label} />
            <Row label="Estado físico (STP)" value={STATES[el.state]?.label} />
          </Section>

          <Section title="ESTRUCTURA ELECTRÓNICA">
            <Row label="Configuración abreviada" value={el.config} />
            <Row label="Electrones de valencia" value={valence} />
            <Row label="Bloque" value={`${el.block.toUpperCase()} (s/p/d/f)`} />
            <div className="mt-3">
              <p className="mb-2 font-mono text-[10px] tracking-wide text-muted-foreground">Distribución por niveles:</p>
              <div className="flex flex-wrap gap-1.5">
                {el.shells.map((count, i) => (
                  <span key={i} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px]">
                    {SHELL_LABELS[i]} = {count}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-2 font-mono text-[9px] leading-relaxed text-muted-foreground">
              Neutrones = número másico − protones. El valor corresponde a un isótopo representativo.
            </p>
          </Section>

          <Section title="PROPIEDADES">
            <Row label="Electronegatividad (Pauling)" value={el.electronegativity} />
            <Row label="Energía de ionización (kJ/mol)" value={el.ionizationEnergy} />
            <Row label="Radio atómico (pm)" value={el.atomicRadius} />
            <Row label="Densidad (g/cm³)" value={el.density} />
            <Row label="Punto de fusión (K)" value={el.melt} />
            <Row label="Punto de ebullición (K)" value={el.boil} />
          </Section>

          <Section title="QUÍMICA">
            <p className="mb-2 font-mono text-[10px] tracking-wide text-muted-foreground">Iones / estados de oxidación comunes:</p>
            <div className="flex flex-wrap gap-1.5">
              {ions.map((ion, i) => (
                <span key={i} className="rounded border border-border bg-background px-2 py-1 font-mono text-[11px]">
                  {ion}
                </span>
              ))}
            </div>
            <p className="mt-3 font-mono text-[9px] leading-relaxed text-muted-foreground">
              Los estados de oxidación dependen del compuesto. Los mostrados son los más comunes para elementos representativos. Los metales de transición y lantánidos/actínidos tienen estados variables.
            </p>
          </Section>

          <Section title="USOS">
            <p className="text-sm leading-relaxed text-foreground/90">{el.uses}</p>
          </Section>

          <Section title="SEGURIDAD">
            <p className="text-sm leading-relaxed text-foreground/90">{info.safety || "Consulta siempre la ficha de seguridad (SDS) del compuesto específico. QUIMIA es una herramienta educativa y no sustituye las normas de laboratorio."}</p>
          </Section>

          <Section title="HISTORIA">
            <p className="text-sm leading-relaxed text-foreground/90">{info.history || "No hay información histórica disponible para este elemento."}</p>
          </Section>

          <Section title="DESCUBRIMIENTO">
            <Row label="Año" value={el.discovered} />
            <Row label="Descubridor" value={info.discoverer || "No establecido"} />
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">{info.discoveryContext || ""}</p>
          </Section>

          <div className="sm:col-span-2">
            <Section title="DATOS INTERESANTES">
              <p className="text-sm leading-relaxed text-foreground/90">{info.trivia || el.facts}</p>
              {info.trivia && el.facts && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{el.facts}</p>
              )}
            </Section>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
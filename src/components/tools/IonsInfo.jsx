import { useState } from "react";
import { BY_SYMBOL } from "@/data/elements";

// QUIMIA — Iones comunes con datos correctos (base ampliada).
export const IONS = [
  // Cationes monovalentes
  { symbol: "Na⁺", name: "Catión sodio", charge: "+1", element: "Na", electrons: 10, explanation: "El sodio pierde 1 electrón para tener configuración de gas noble (Neón). Presente en sal de mesa y fluidos corporales." },
  { symbol: "K⁺", name: "Catión potasio", charge: "+1", element: "K", electrons: 18, explanation: "El potasio pierde 1 electrón para estabilizarse como el argón. Esencial para nervios y músculos." },
  { symbol: "Li⁺", name: "Catión litio", charge: "+1", element: "Li", electrons: 2, explanation: "El litio pierde 1 electrón. Se usa en baterías y en medicamentos psiquiátricos." },
  { symbol: "Ag⁺", name: "Catión plata", charge: "+1", element: "Ag", electrons: 46, explanation: "La plata forma habitualmente el catión monovalente. Usado en fotografía y antisépticos." },
  { symbol: "H⁺", name: "Catión hidrógeno (protón)", charge: "+1", element: "H", electrons: 0, explanation: "El hidrógeno sin su electrón; define el pH en disolución. Los ácidos lo liberan." },
  { symbol: "Cs⁺", name: "Catión cesio", charge: "+1", element: "Cs", electrons: 54, explanation: "El cesio pierde 1 electrón. Se usa en relojes atómicos de alta precisión." },
  { symbol: "Cu⁺", name: "Catión cobre (I)", charge: "+1", element: "Cu", electrons: 28, explanation: "Estado de oxidación +1 del cobre, menos común que el Cu²⁺." },
  { symbol: "NH₄⁺", name: "Catión amonio", charge: "+1", element: "N", electrons: null, explanation: "Ion poliatómico positivo de compuestos de amoníaco. Presente en fertilizantes." },
  // Cationes divalentes
  { symbol: "Ca²⁺", name: "Catión calcio", charge: "+2", element: "Ca", electrons: 18, explanation: "El calcio pierde 2 electrones de su capa de valencia. Esencial para huesos y dientes." },
  { symbol: "Mg²⁺", name: "Catión magnesio", charge: "+2", element: "Mg", electrons: 10, explanation: "El magnesio pierde 2 electrones para alcanzar la configuración del neón. Clorofila." },
  { symbol: "Ba²⁺", name: "Catión bario", charge: "+2", element: "Ba", electrons: 54, explanation: "El bario pierde 2 electrones. El sulfato de bario es seguro para rayos X digestivos." },
  { symbol: "Sr²⁺", name: "Catión estroncio", charge: "+2", element: "Sr", electrons: 36, explanation: "El estroncio pierde 2 electrones. Da color rojo a los fuegos artificiales." },
  { symbol: "Zn²⁺", name: "Catión zinc", charge: "+2", element: "Zn", electrons: 28, explanation: "El zinc casi siempre forma el catión +2. Esencial para el sistema inmunitario." },
  { symbol: "Cu²⁺", name: "Catión cobre (II)", charge: "+2", element: "Cu", electrons: 27, explanation: "Forma iónica más estable y común del cobre. Da color azul a disoluciones." },
  { symbol: "Fe²⁺", name: "Catión hierro (II)", charge: "+2", element: "Fe", electrons: 24, explanation: "El hierro puede formar iones con cargas variables (también Fe³⁺). Presente en hemoglobina." },
  { symbol: "Pb²⁺", name: "Catión plomo (II)", charge: "+2", element: "Pb", electrons: 78, explanation: "El plomo pierde 2 electrones. Tóxico; daña el sistema nervioso." },
  { symbol: "Ni²⁺", name: "Catión níquel (II)", charge: "+2", element: "Ni", electrons: 26, explanation: "El níquel forma el catión +2. Causa alergias de contacto en algunas personas." },
  { symbol: "Co²⁺", name: "Catión cobalto (II)", charge: "+2", element: "Co", electrons: 25, explanation: "El cobalto forma el catión +2. Esencial para la vitamina B₁₂." },
  { symbol: "Mn²⁺", name: "Catión manganeso (II)", charge: "+2", element: "Mn", electrons: 23, explanation: "El manganeso forma el catión +2. Esencial para enzimas y huesos." },
  { symbol: "Sn²⁺", name: "Catión estaño (II)", charge: "+2", element: "Sn", electrons: 48, explanation: "El estaño forma el catión +2. Se usa en soldaduras electrónicas." },
  { symbol: "Hg²⁺", name: "Catión mercurio (II)", charge: "+2", element: "Hg", electrons: 78, explanation: "El mercurio forma el catión +2. Extremadamente tóxico." },
  // Cationes trivalententes
  { symbol: "Al³⁺", name: "Catión aluminio", charge: "+3", element: "Al", electrons: 10, explanation: "El aluminio pierde sus 3 electrones de valencia. El metal más abundante de la corteza." },
  { symbol: "Fe³⁺", name: "Catión hierro (III)", charge: "+3", element: "Fe", electrons: 23, explanation: "Estado de oxidación +3 del hierro, muy común en óxidos y herrumbre." },
  { symbol: "Cr³⁺", name: "Catión cromo (III)", charge: "+3", element: "Cr", electrons: 21, explanation: "El cromo forma el catión +3. Esencial en pequeñas cantidades; tóxico en exceso." },
  // Aniones monovalentes
  { symbol: "Cl⁻", name: "Anión cloruro", charge: "-1", element: "Cl", electrons: 18, explanation: "El cloro gana 1 electrón para completar su capa de valencia. Presente en sal de mesa." },
  { symbol: "F⁻", name: "Anión fluoruro", charge: "-1", element: "F", electrons: 10, explanation: "El flúor, el más electronegativo, gana 1 electrón. Protege el esmalte dental." },
  { symbol: "Br⁻", name: "Anión bromuro", charge: "-1", element: "Br", electrons: 36, explanation: "El bromo gana 1 electrón, igual que el cloro. Se usa en fotografía y medicina." },
  { symbol: "I⁻", name: "Anión yoduro", charge: "-1", element: "I", electrons: 54, explanation: "El yodo gana 1 electrón. Esencial para la tiroides; la sal yodada previene el bocio." },
  { symbol: "OH⁻", name: "Anión hidróxido", charge: "-1", element: "O", electrons: null, explanation: "Ion poliatómico presente en bases. Las bases fuertes lo liberan en disolución." },
  { symbol: "NO₃⁻", name: "Anión nitrato", charge: "-1", element: "N", electrons: null, explanation: "Ion poliatómico muy común en fertilizantes y explosivos." },
  { symbol: "NO₂⁻", name: "Anión nitrito", charge: "-1", element: "N", electrons: null, explanation: "Ion poliatómico usado como conservante de alimentos (E250)." },
  { symbol: "HCO₃⁻", name: "Anión bicarbonato", charge: "-1", element: "C", electrons: null, explanation: "Ion poliatómico que regula el pH de la sangre y el agua." },
  { symbol: "HSO₄⁻", name: "Anión bisulfato", charge: "-1", element: "S", electrons: null, explanation: "Ion poliatómico intermediario del ácido sulfúrico." },
  { symbol: "ClO₃⁻", name: "Anión clorato", charge: "-1", element: "Cl", electrons: null, explanation: "Ion poliatómico oxidante, usado en cerillas y explosivos." },
  { symbol: "ClO₄⁻", name: "Anión perclorato", charge: "-1", element: "Cl", electrons: null, explanation: "Ion poliatómico oxidante fuerte, usado en cohetería." },
  { symbol: "CN⁻", name: "Anión cianuro", charge: "-1", element: "C", electrons: null, explanation: "Ion poliatómico extremadamente tóxico. Bloquea la respiración celular." },
  { symbol: "CH₃COO⁻", name: "Anión acetato", charge: "-1", element: "C", electrons: null, explanation: "Ion poliatómico del ácido acético (vinagre)." },
  { symbol: "MnO₄⁻", name: "Anión permanganato", charge: "-1", element: "Mn", electrons: null, explanation: "Ion poliatómico oxidante fuerte, color violeta intenso." },
  // Aniones divalentes
  { symbol: "O²⁻", name: "Anión óxido", charge: "-2", element: "O", electrons: 10, explanation: "El oxígeno gana 2 electrones para estabilizarse. Base de todos los óxidos." },
  { symbol: "S²⁻", name: "Anión sulfuro", charge: "-2", element: "S", electrons: 18, explanation: "El azufre gana 2 electrones en sus compuestos iónicos. Olor a huevo podrido." },
  { symbol: "SO₄²⁻", name: "Anión sulfato", charge: "-2", element: "S", electrons: null, explanation: "Ion poliatómico presente en ácido sulfúrico y yeso." },
  { symbol: "CO₃²⁻", name: "Anión carbonato", charge: "-2", element: "C", electrons: null, explanation: "Ion poliatómico de rocas, conchas y caliza." },
  { symbol: "SO₃²⁻", name: "Anión sulfito", charge: "-2", element: "S", electrons: null, explanation: "Ion poliatómico, conservante de alimentos (E221)." },
  { symbol: "CrO₄²⁻", name: "Anión cromato", charge: "-2", element: "Cr", electrons: null, explanation: "Ion poliatómico amarillo, oxidante y pigmento." },
  { symbol: "Cr₂O₇²⁻", name: "Anión dicromato", charge: "-2", element: "Cr", electrons: null, explanation: "Ion poliatómico naranja, oxidante fuerte y carcinógeno." },
  { symbol: "S₂O₃²⁻", name: "Anión tiosulfato", charge: "-2", element: "S", electrons: null, explanation: "Ion poliatómico, antídoto contra cianuro y fijador fotográfico." },
  // Aniones trivalentes
  { symbol: "PO₄³⁻", name: "Anión fosfato", charge: "-3", element: "P", electrons: null, explanation: "Ion poliatómico esencial en ADN, huesos y fertilizantes." },
];

export default function IonsInfo() {
  const [q, setQ] = useState("");
  const filtered = IONS.filter((i) => {
    if (!q) return true;
    const s = q.toLowerCase();
    return i.name.toLowerCase().includes(s) || i.symbol.toLowerCase().includes(s);
  });

  return (
    <div className="space-y-4">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar ión por nombre o símbolo…"
        className="w-full rounded-md border border-border bg-card px-3 py-2.5 font-mono text-sm focus:border-white/50 focus:outline-none"
      />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {filtered.map((ion) => {
          const el = BY_SYMBOL[ion.element];
          return (
            <div key={ion.symbol} className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold">{ion.symbol}</span>
                <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px]">Carga {ion.charge}</span>
              </div>
              <p className="mt-1 text-sm font-medium">{ion.name}</p>
              <div className="mt-2 space-y-0.5 font-mono text-[10px] text-muted-foreground">
                <p>Elemento relacionado: {el ? `${el.name} (${el.symbol})` : "Poliatómico"}</p>
                <p>Electrones: {ion.electrons ?? "Estructura molecular"}</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-foreground/90">{ion.explanation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
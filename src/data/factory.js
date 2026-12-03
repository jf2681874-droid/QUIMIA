// QUIMIA — Datos del Modo Fábrica (Química Ambiental).
// Procesos industriales, tratamientos químicos y su impacto ambiental.

export const PROCESSES = [
  {
    id: "combustion",
    name: "Combustión Industrial",
    icon: "Flame",
    description: "Generación de energía mediante combustión de combustibles fósiles.",
    pollutants: { air: 25, water: 0, soil: 0 },
    treatments: [
      {
        id: "no-filter",
        name: "Sin filtro",
        desc: "Emisiones directas a la atmósfera.",
        cost: 0,
        reduction: { air: 0, water: 0, soil: 0 },
        co2: 30,
        note: "CO₂ y SO₂ se liberan libremente.",
      },
      {
        id: "scrubber",
        name: "Depurador húmedo (scrubber)",
        desc: "Lava gases con una solución de Ca(OH)₂ para captar SO₂.",
        cost: 40,
        reduction: { air: 18, water: 0, soil: 0 },
        co2: 22,
        note: "Reacción: SO₂ + Ca(OH)₂ → CaSO₃ + H₂O",
      },
      {
        id: "catalytic",
        name: "Convertidor catalítico",
        desc: "Reduce NOx y CO usando catalizadores de Pt/Pd.",
        cost: 60,
        reduction: { air: 22, water: 0, soil: 0 },
        co2: 18,
        note: "2CO + 2NO → 2CO₂ + N₂",
      },
    ],
  },
  {
    id: "water",
    name: "Tratamiento de Aguas",
    icon: "Droplets",
    description: "Gestión del agua residual industrial antes de su vertido.",
    pollutants: { air: 0, water: 30, soil: 0 },
    treatments: [
      {
        id: "direct-discharge",
        name: "Vertido directo",
        desc: "Descarga sin tratamiento al río.",
        cost: 0,
        reduction: { air: 0, water: 0, soil: 0 },
        co2: 0,
        note: "Metales pesados y ácidos llegan al ecosistema.",
      },
      {
        id: "neutralization",
        name: "Neutralización ácido-base",
        desc: "Ajusta pH con Ca(OH)₂ antes del vertido.",
        cost: 30,
        reduction: { air: 0, water: 15, soil: 0 },
        co2: 2,
        note: "H⁺ + OH⁻ → H₂O",
      },
      {
        id: "coagulation",
        name: "Coagulación + floculación",
        desc: "Remueve metales pesados con Al₂(SO₄)₃ y filtración.",
        cost: 55,
        reduction: { air: 0, water: 25, soil: 0 },
        co2: 3,
        note: "Al³⁺ precipita metales disueltos.",
      },
    ],
  },
  {
    id: "chemical",
    name: "Producción Química",
    icon: "FlaskConical",
    description: "Síntesis de productos químicos y gestión de subproductos.",
    pollutants: { air: 10, water: 15, soil: 10 },
    treatments: [
      {
        id: "dump-waste",
        name: "Residuo al vertedero",
        desc: "Desechos químicos sin clasificar al vertedero.",
        cost: 0,
        reduction: { air: 0, water: 0, soil: 0 },
        co2: 5,
        note: "Sustancias tóxicas filtran al suelo.",
      },
      {
        id: "recycle",
        name: "Reciclaje de solventes",
        desc: "Recupera y reutiliza solventes por destilación.",
        cost: 35,
        reduction: { air: 5, water: 8, soil: 6 },
        co2: 2,
        note: "Destilación fraccionada de solventes.",
      },
      {
        id: "incineration",
        name: "Incineración controlada",
        desc: "Combustión a alta temperatura con captura de gases.",
        cost: 50,
        reduction: { air: 8, water: 12, soil: 8 },
        co2: 8,
        note: "Destrucción térmica de residuos peligrosos.",
      },
    ],
  },
  {
    id: "waste",
    name: "Gestión de Residuos",
    icon: "Trash2",
    description: "Disposición final de residuos sólidos industriales.",
    pollutants: { air: 5, water: 10, soil: 25 },
    treatments: [
      {
        id: "landfill",
        name: "Vertedero sin control",
        desc: "Acumulación a cielo abierto.",
        cost: 0,
        reduction: { air: 0, water: 0, soil: 0 },
        co2: 10,
        note: "Lixiviados contaminan suelo y mantos acuíferos.",
      },
      {
        id: "sealed-landfill",
        name: "Vertedero sellado",
        desc: "Celda con geomembrana y captura de lixiviados.",
        cost: 25,
        reduction: { air: 3, water: 6, soil: 15 },
        co2: 5,
        note: "Impermeabilización con HDPE + tratamiento de lixiviados.",
      },
      {
        id: "plasma",
        name: "Gasificación por plasma",
        desc: "Convierte residuos en gas de síntesis (CO + H₂).",
        cost: 70,
        reduction: { air: 4, water: 8, soil: 20 },
        co2: 1,
        note: "Pirolysis a >3000°C, residuo vitrificado inerte.",
      },
    ],
  },
];

export const MAX_ROUNDS = 8;
export const INITIAL_BUDGET = 300;
export const ENV_HEALTH_MAX = 100;

export function getInitialEnvHealth() {
  return { air: 100, water: 100, soil: 100 };
}

// Calcula el impacto de una ronda dado el tratamiento elegido por proceso
export function calculateRoundImpact(process, treatmentId) {
  const treatment = process.treatments.find((t) => t.id === treatmentId);
  if (!treatment) return { air: 0, water: 0, soil: 0, cost: 0, co2: 0, note: "" };

  const remaining = {
    air: Math.max(0, process.pollutants.air - treatment.reduction.air),
    water: Math.max(0, process.pollutants.water - treatment.reduction.water),
    soil: Math.max(0, process.pollutants.soil - treatment.reduction.soil),
  };

  return {
    ...remaining,
    cost: treatment.cost,
    co2: treatment.co2,
    note: treatment.note,
    treatmentName: treatment.name,
  };
}

export function getEnvStatus(health) {
  const avg = (health.air + health.water + health.soil) / 3;
  if (avg >= 75) return { label: "Saludable", color: "text-foreground", bar: "bg-white" };
  if (avg >= 50) return { label: "Degradado", color: "text-muted-foreground", bar: "bg-white/60" };
  if (avg >= 25) return { label: "Crítico", color: "text-foreground", bar: "bg-white/40" };
  return { label: "Colapso", color: "text-foreground", bar: "bg-white/20" };
}
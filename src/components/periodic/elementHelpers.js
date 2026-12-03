import { CATEGORIES, STATES, BLOCKS } from "@/data/elements";

// Derivación de iones comunes para elementos representativos.
// No inventa datos: para transiciones y lantánidos/actínidos indica múltiples.
export function commonIonsFor(el) {
  const g = el.group;
  if (el.category === "noble-gas") return ["No forma iones estables (gas noble)"];
  if (el.category === "transition-metal" || el.category === "lanthanide" || el.category === "actinide") {
    return ["Múltiples estados de oxidación (variable)"];
  }
  const ions = [];
  if (g === 1) ions.push("+1");
  if (g === 2) ions.push("+2");
  if (g === 13) ions.push("+3");
  if (g === 15) ions.push("-3");
  if (g === 16) ions.push("-2");
  if (g === 17) ions.push("-1");
  return ions.length ? ions : ["No establecido"];
}

export function neutronsFor(el) {
  return Math.round(el.mass) - el.number;
}

export function valenceElectronsFor(el) {
  const shells = el.shells;
  return shells[shells.length - 1];
}

export function fullConfigFor(el) {
  // La configuración abreviada ya está en el.config; la mostramos tal cual.
  return el.config;
}
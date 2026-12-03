import { BY_SYMBOL } from "@/data/elements";

// QUIMIA — Utilidades de química funcional.
// Parser de fórmulas químicas, masa molar y balanceo de ecuaciones.

// Parsea una fórmula como "H2O", "Ca(OH)2", "H2SO4", "C6H12O6" a un conteo {H:2, O:1}
export function parseFormula(formula) {
  const clean = formula.replace(/\s+/g, "").replace(/[·•]/g, "");
  if (!clean) throw new Error("Fórmula vacía");
  const counts = {};
  let i = 0;
  const n = clean.length;

  const parseGroup = (depth) => {
    const local = {};
    while (i < n) {
      const ch = clean[i];
      if (ch === "(" || ch === "[") {
        i++;
        const sub = parseGroup(depth + 1);
        // multiplicador
        let num = "";
        while (i < n && /[0-9]/.test(clean[i])) { num += clean[i]; i++; }
        const mult = num ? parseInt(num, 10) : 1;
        for (const [k, v] of Object.entries(sub)) local[k] = (local[k] || 0) + v * mult;
      } else if (ch === ")" || ch === "]") {
        i++;
        return local;
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        if (i < n && /[a-z]/.test(clean[i])) { sym += clean[i]; i++; }
        let num = "";
        while (i < n && /[0-9]/.test(clean[i])) { num += clean[i]; i++; }
        const mult = num ? parseInt(num, 10) : 1;
        if (!BY_SYMBOL[sym]) throw new Error(`Símbolo desconocido: ${sym}`);
        local[sym] = (local[sym] || 0) + mult;
      } else {
        throw new Error(`Carácter inesperado: ${ch}`);
      }
    }
    return local;
  };

  const result = parseGroup(0);
  return result;
}

// Masa molar de una fórmula (g/mol)
export function molarMass(formula) {
  const counts = parseFormula(formula);
  let total = 0;
  const breakdown = [];
  for (const [sym, n] of Object.entries(counts)) {
    const el = BY_SYMBOL[sym];
    if (!el) throw new Error(`Símbolo desconocido: ${sym}`);
    const contribution = el.mass * n;
    total += contribution;
    breakdown.push({ symbol: sym, count: n, mass: el.mass, contribution });
  }
  return { total, breakdown, counts };
}

// Formatea una fórmula con subíndices para mostrar
export function formatFormula(formula) {
  return formula.replace(/([A-Za-z\]\)])(\d+)/g, (_, a, b) => `${a}₂₃₄₅₆₇₈₉₀₁`.includes(b) ? a : a + sub(b));
}
function sub(n) {
  const map = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
  return String(n).split("").map((d) => map[d]).join("");
}
export function subscript(n) { return sub(n); }

// --- Balanceador de ecuaciones ---
// Divide en reactivos/productos, construye matriz de elementos, busca espacio nulo.

export function parseEquation(eq) {
  const parts = eq.split(/->|→|=/);
  if (parts.length !== 2) throw new Error("Usa -> para separar reactivos y productos");
  const reactants = parts[0].split("+").map((s) => s.trim()).filter(Boolean);
  const products = parts[1].split("+").map((s) => s.trim()).filter(Boolean);
  if (!reactants.length || !products.length) throw new Error("Especifica reactivos y productos");
  return { reactants, products };
}

// Matriz de elementos: cada fila un elemento, cada columna un compuesto.
// Reactivos con signo +, productos con signo -.
function buildMatrix(reactants, products) {
  const all = [...reactants, ...products];
  const parsed = all.map(parseFormula);
  // Elementos presentes
  const elements = new Set();
  parsed.forEach((p) => Object.keys(p).forEach((e) => elements.add(e)));
  const elemList = [...elements];
  const matrix = elemList.map((e) =>
    all.map((_, ci) => {
      const count = parsed[ci][e] || 0;
      return ci < reactants.length ? count : -count;
    })
  );
  return { matrix, elemList, all };
}

// Eliminación de Gauss-Jordan para encontrar el espacio nulo (vector racional).
function nullSpaceInteger(matrix) {
  // Trabajo con fracciones [num, den]
  const rows = matrix.length;
  const cols = matrix[0].length;
  // Copiar
  const m = matrix.map((r) => r.slice());
  const frac = m.map((r) => r.map((v) => [v, 1]));
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; };
  const norm = (f) => { const g = gcd(f[0], f[1]); return [f[0] / g, f[1] / g]; };
  const mul = (f, s) => norm([f[0] * s[0], f[1] * s[1]]);
  const sub = (f1, f2) => norm([f1[0] * f2[1] - f2[0] * f1[1], f1[1] * f2[1]]);
  const isZero = (f) => f[0] === 0;

  // Pivoteo
  let pivotCols = [];
  let r = 0;
  for (let c = 0; c < cols && r < rows; c++) {
    // buscar pivote
    let piv = -1;
    for (let i = r; i < rows; i++) if (!isZero(frac[i][c])) { piv = i; break; }
    if (piv === -1) continue;
    [frac[r], frac[piv]] = [frac[piv], frac[r]];
    // normalizar fila r
    const pv = frac[r][c];
    frac[r] = frac[r].map((f) => mul(f, [pv[1], pv[0]]));
    for (let i = 0; i < rows; i++) {
      if (i === r) continue;
      if (!isZero(frac[i][c])) {
        const factor = frac[i][c];
        frac[i] = frac[i].map((f, j) => sub(f, mul(factor, frac[r][j])));
      }
    }
    pivotCols.push(c);
    r++;
  }
  // Variables libres: las columnas sin pivote
  const freeCols = [];
  for (let c = 0; c < cols; c++) if (!pivotCols.includes(c)) freeCols.push(c);
  if (freeCols.length === 0) {
    // Solo solución trivial — no balanceable con coefs no triviales
    return null;
  }
  // Tomar la primera variable libre = 1
  const sol = new Array(cols).fill([0, 1]);
  const fc = freeCols[0];
  sol[fc] = [1, 1];
  // Para cada fila pivote, sol[pivotCol] = -sum(frac[row][freeCol]*sol[freeCol])
  for (let i = 0; i < rows; i++) {
    const pc = pivotCols[i];
    if (pc === undefined) continue;
    let acc = [0, 1];
    for (const fcol of freeCols) {
      const term = mul(frac[i][fcol], sol[fcol]);
      acc = sub(acc, term);
    }
    sol[pc] = acc;
  }
  // Convertir a enteros: MCM de los denominadores, ajustando signos para positivos
  const dens = sol.map((f) => Math.abs(f[1]));
  const lcm = dens.reduce((a, b) => (a * b) / gcd(a, b), 1);
  let ints = sol.map((f) => (f[0] * lcm) / f[1]);
  // Asegurar positivos (reactivos y productos deben ser positivos)
  if (ints.some((v) => v < 0)) ints = ints.map((v) => -v);
  // Simplificar por MCD
  const g = ints.reduce((a, b) => gcd(a, b), 0);
  if (g > 1) ints = ints.map((v) => v / g);
  return ints;
}

export function balanceEquation(eq) {
  const { reactants, products } = parseEquation(eq);
  const { matrix, all } = buildMatrix(reactants, products);
  const coefs = nullSpaceInteger(matrix);
  if (!coefs) throw new Error("No se pudo balancear la ecuación");
  // Verificar balance
  const elemSet = new Set();
  all.forEach((f) => Object.keys(parseFormula(f)).forEach((e) => elemSet.add(e)));
  let balanced = true;
  const counts = {};
  for (const e of elemSet) {
    let r = 0, p = 0;
    all.forEach((f, i) => {
      const c = parseFormula(f)[e] || 0;
      if (i < reactants.length) r += c * coefs[i]; else p += c * coefs[i];
    });
    counts[e] = { reactants: r, products: p };
    if (r !== p) balanced = false;
  }
  const rStr = reactants.map((f, i) => `${coefs[i] > 1 ? coefs[i] : ""}${f}`).join(" + ");
  const pStr = products.map((f, i) => `${coefs[reactants.length + i] > 1 ? coefs[reactants.length + i] : ""}${f}`).join(" + ");
  return { balanced, coefficients: coefs, reactants: rStr, products: pStr, counts, elemList: [...elemSet], all };
}
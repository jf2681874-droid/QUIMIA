import { ELEMENTS, BY_NUMBER, BY_SYMBOL, CATEGORIES } from "@/data/elements";

// QUIMIA — Generador dinámico de preguntas de química.
// Tipos variados: selección de elemento, selección de fórmula, numérico, identificación.

const COMMON_NUMBERS = [1, 2, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 26, 29, 30, 47, 79, 80, 82];
const MID_NUMBERS = [3, 4, 5, 22, 23, 24, 25, 27, 28, 31, 32, 33, 34, 35, 36, 37, 38, 53, 54, 55, 56];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return arr.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((v) => v[1]); }
function sample(arr, n) { return shuffle(arr).slice(0, n); }

const poolFor = (difficulty) => {
  if (difficulty === "facil") return COMMON_NUMBERS.map((n) => BY_NUMBER[n]);
  if (difficulty === "normal") return [...COMMON_NUMBERS, ...MID_NUMBERS].map((n) => BY_NUMBER[n]);
  return ELEMENTS; // dificil / experto: todos
};

const TYPES = ["symbol-from-name", "name-from-symbol", "number-from-symbol", "category", "valence", "group"];

export function generateQuestion(difficulty) {
  const pool = poolFor(difficulty);
  const el = pick(pool);
  const type = pick(TYPES);
  const q = { type, element: el };

  if (type === "symbol-from-name") {
    q.prompt = `¿Cuál es el símbolo del elemento "${el.name}"?`;
    q.answer = el.symbol;
    q.options = shuffle([el.symbol, ...sample(pool.filter((e) => e.symbol !== el.symbol), 3).map((e) => e.symbol)]);
    q.kind = "choice";
  } else if (type === "name-from-symbol") {
    q.prompt = `¿Qué elemento tiene el símbolo "${el.symbol}"?`;
    q.answer = el.name;
    q.options = shuffle([el.name, ...sample(pool.filter((e) => e.name !== el.name), 3).map((e) => e.name)]);
    q.kind = "choice";
  } else if (type === "number-from-symbol") {
    q.prompt = `¿Cuál es el número atómico de "${el.symbol}"?`;
    q.answer = String(el.number);
    q.options = shuffle([String(el.number), ...sample(pool.filter((e) => e.number !== el.number), 3).map((e) => String(e.number))]);
    q.kind = "choice";
  } else if (type === "category") {
    q.prompt = `¿A qué categoría pertenece "${el.name}"?`;
    q.answer = CATEGORIES[el.category].label;
    const cats = Object.values(CATEGORIES).map((c) => c.label);
    q.options = shuffle([CATEGORIES[el.category].label, ...sample(cats.filter((c) => c !== CATEGORIES[el.category].label), 3)]);
    q.kind = "choice";
  } else if (type === "valence") {
    const valence = el.shells[el.shells.length - 1];
    q.prompt = `¿Cuántos electrones de valencia tiene "${el.name}" (${el.symbol})?`;
    q.answer = String(valence);
    q.options = shuffle([String(valence), ...sample(["1", "2", "3", "4", "5", "6", "7", "8"].filter((v) => v !== String(valence)), 3)]);
    q.kind = "choice";
  } else if (type === "group") {
    q.prompt = `¿A qué grupo pertenece "${el.name}"?`;
    q.answer = String(el.group);
    q.options = shuffle([String(el.group), ...sample([1, 2, 13, 14, 15, 16, 17, 18].filter((g) => g !== el.group).map(String), 3)]);
    q.kind = "choice";
  }
  return q;
}

export function generateQuiz(difficulty, count) {
  const quiz = [];
  const used = new Set();
  let attempts = 0;
  while (quiz.length < count && attempts < count * 10) {
    attempts++;
    const q = generateQuestion(difficulty);
    const key = q.prompt;
    if (used.has(key)) continue;
    used.add(key);
    quiz.push(q);
  }
  return quiz;
}
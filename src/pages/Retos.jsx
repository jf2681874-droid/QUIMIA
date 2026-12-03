import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import { ELEMENTS, BY_NUMBER, CATEGORIES } from "@/data/elements";
import { COMPOUNDS } from "@/data/compounds";
import { balanceEquation } from "@/lib/chemistry";
import { Trophy, Flame, Clock, Check, X, RotateCcw, ArrowLeft } from "lucide-react";

const MODES = [
  { key: "element", label: "¿Qué elemento soy?", desc: "Identifica el elemento por sus pistas." },
  { key: "formula", label: "Encuentra la fórmula", desc: "Nombra el compuesto por su fórmula." },
  { key: "balance", label: "Balancea la ecuación", desc: "Escribe los coeficientes correctos." },
  { key: "symbol", label: "Detective químico", desc: "Adivina el símbolo por el número atómico." },
];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return arr.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((v) => v[1]); }
function sample(arr, n) { return shuffle(arr).slice(0, n); }

export default function Retos() {
  const [mode, setMode] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => setTime((t) => t + 1), 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => timerRef.current && clearInterval(timerRef.current);
  }, [running]);

  const startMode = (m) => {
    setMode(m);
    setScore(0);
    setStreak(0);
    setTime(0);
    setRunning(true);
  };

  const exit = () => {
    setMode(null);
    setRunning(false);
  };

  const onResult = (correct, points) => {
    if (correct) {
      setScore((s) => s + points);
      setStreak((s) => {
        const ns = s + 1;
        setBest((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setStreak(0);
    }
  };

  const fmtTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  if (!mode) {
    return (
      <SectionShell
        code="SECCIÓN · 24"
        title="Retos Químicos"
        tagline="DESAFÍOS CON PUNTUACIÓN"
        description="¿Qué elemento soy?, encuentra la fórmula, balancea la ecuación y detective químico. Aquí sí hay objetivos, puntos, racha y temporizador."
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MODES.map((m) => (
            <button key={m.key} onClick={() => startMode(m.key)} className="group rounded-lg border border-border bg-card p-5 text-left transition-all hover:border-white/30 hover:bg-accent">
              <h3 className="font-display text-lg font-semibold">{m.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{m.desc}</p>
              <p className="mt-3 font-mono text-[10px] tracking-widest text-muted-foreground group-hover:text-foreground">JUGAR →</p>
            </button>
          ))}
        </div>
      </SectionShell>
    );
  }

  return (
    <SectionShell code="SECCIÓN · 24" title={MODES.find((m) => m.key === mode).label} tagline="RETO ACTIVO">
      <div className="mx-auto max-w-2xl space-y-4">
        {/* HUD */}
        <div className="grid grid-cols-4 gap-2">
          <div className="rounded-lg border border-border bg-card p-3 text-center">
            <Trophy className="mx-auto h-4 w-4 text-muted-foreground" />
            <p className="mt-1 font-display text-lg font-bold">{score}</p>
            <p className="font-mono text-[9px] tracking-widest text-muted-foreground">PUNTOS</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 text-center">
            <Flame className="mx-auto h-4 w-4 text-muted-foreground" />
            <p className="mt-1 font-display text-lg font-bold">{streak}</p>
            <p className="font-mono text-[9px] tracking-widest text-muted-foreground">RACHA</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 text-center">
            <p className="font-display text-lg font-bold">★</p>
            <p className="font-display text-lg font-bold">{best}</p>
            <p className="font-mono text-[9px] tracking-widest text-muted-foreground">MEJOR</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 text-center">
            <Clock className="mx-auto h-4 w-4 text-muted-foreground" />
            <p className="mt-1 font-display text-lg font-bold">{fmtTime(time)}</p>
            <p className="font-mono text-[9px] tracking-widest text-muted-foreground">TIEMPO</p>
          </div>
        </div>

        <button onClick={exit} className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3 w-3" /> SALIR
        </button>

        <AnimatePresence mode="wait">
          <motion.div key={mode + score + streak} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {mode === "element" && <ElementChallenge onResult={onResult} />}
            {mode === "formula" && <FormulaChallenge onResult={onResult} />}
            {mode === "balance" && <BalanceChallenge onResult={onResult} />}
            {mode === "symbol" && <SymbolChallenge onResult={onResult} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}

function Feedback({ correct, answer, onNext }) {
  return (
    <div className="space-y-3">
      <div className={`flex items-center gap-2 rounded-md px-4 py-3 font-mono text-sm ${correct ? "bg-white text-black" : "border border-border bg-background text-foreground"}`}>
        {correct ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
        {correct ? "¡Correcto! +10 puntos" : `Incorrecto. Respuesta: ${answer}`}
      </div>
      <button onClick={onNext} className="rounded-md bg-primary px-5 py-2.5 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90">
        SIGUIENTE RETO
      </button>
    </div>
  );
}

function ElementChallenge({ onResult }) {
  const [q, setQ] = useState(() => makeElementQ());
  const [done, setDone] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  function makeElementQ() {
    const el = pick(ELEMENTS);
    const clues = [
      `Número atómico: ${el.number}`,
      `Categoría: ${CATEGORIES[el.category].label}`,
      `Grupo: ${el.group}, Período: ${el.period}`,
      `Estado (STP): ${el.state}`,
    ];
    const options = shuffle([el.name, ...sample(ELEMENTS.filter((e) => e.name !== el.name), 3).map((e) => e.name)]);
    return { el, clues, options, answer: el.name };
  }

  const choose = (opt) => {
    if (done) return;
    const correct = opt === q.answer;
    setWasCorrect(correct);
    onResult(correct, 10);
    setDone(true);
  };
  const next = () => { setQ(makeElementQ()); setDone(false); setWasCorrect(false); };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-card p-5">
        <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">PISTAS</p>
        <ul className="space-y-1.5">
          {q.clues.map((c, i) => <li key={i} className="text-sm text-foreground/90">• {c}</li>)}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {q.options.map((opt) => {
          let cls = "border-border bg-card hover:border-white/40";
          if (done) {
            if (opt === q.answer) cls = "border-white bg-white text-black";
            else cls = "border-border bg-background opacity-50";
          }
          return <button key={opt} onClick={() => choose(opt)} disabled={done} className={`rounded-md border px-3 py-2.5 font-mono text-sm transition-all ${cls}`}>{opt}</button>;
        })}
      </div>
      {done && <Feedback correct={wasCorrect} answer={q.answer} onNext={next} />}
      {done && q.el.name === q.answer && <div className="hidden">{null}</div>}
    </div>
  );
}

function FormulaChallenge({ onResult }) {
  const [q, setQ] = useState(() => makeFormulaQ());
  const [done, setDone] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  function makeFormulaQ() {
    const c = pick(COMPOUNDS);
    const options = shuffle([c.name, ...sample(COMPOUNDS.filter((x) => x.name !== c.name), 3).map((x) => x.name)]);
    return { formula: c.formula, answer: c.name, options };
  }
  const choose = (opt) => { if (done) return; setWasCorrect(opt === q.answer); onResult(opt === q.answer, 10); setDone(true); };
  const next = () => { setQ(makeFormulaQ()); setDone(false); setWasCorrect(false); };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-card p-6 text-center">
        <p className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground">FÓRMULA</p>
        <p className="font-display text-3xl font-bold">{q.formula}</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {q.options.map((opt) => {
          let cls = "border-border bg-card hover:border-white/40";
          if (done) {
            if (opt === q.answer) cls = "border-white bg-white text-black";
            else cls = "border-border bg-background opacity-50";
          }
          return <button key={opt} onClick={() => choose(opt)} disabled={done} className={`rounded-md border px-3 py-2.5 text-sm transition-all ${cls}`}>{opt}</button>;
        })}
      </div>
      {done && <Feedback correct={wasCorrect} answer={q.answer} onNext={next} />}
    </div>
  );
}

function BalanceChallenge({ onResult }) {
  const [q, setQ] = useState(() => makeBalanceQ());
  const [input, setInput] = useState("");
  const [done, setDone] = useState(false);
  const [result, setResult] = useState(null);

  function makeBalanceQ() {
    const examples = ["H2 + O2 -> H2O", "N2 + H2 -> NH3", "Fe + O2 -> Fe2O3", "CH4 + O2 -> CO2 + H2O", "Al + O2 -> Al2O3"];
    const eq = pick(examples);
    try {
      const res = balanceEquation(eq);
      return { eq, balanced: res.reactants + " -> " + res.products, answer: res.reactants + " -> " + res.products };
    } catch {
      return makeBalanceQ();
    }
  }
  const check = () => {
    if (done) return;
    const res = balanceEquation(q.eq);
    const userNorm = input.replace(/\s+/g, " ").trim();
    const correctNorm = (res.reactants + " -> " + res.products).replace(/\s+/g, " ").trim();
    const correct = userNorm === correctNorm || userNorm === (res.reactants + "->" + res.products);
    onResult(correct, 15);
    setResult(res);
    setDone(true);
  };
  const next = () => { setQ(makeBalanceQ()); setInput(""); setDone(false); setResult(null); };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-card p-5 text-center">
        <p className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground">BALANCEA</p>
        <p className="font-display text-xl font-bold">{q.eq}</p>
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && check()}
        placeholder="Ej: 2H2 + O2 -> 2H2O"
        className="w-full rounded-md border border-border bg-card px-3 py-2.5 font-mono text-sm focus:border-white/50 focus:outline-none"
      />
      {!done && <button onClick={check} className="rounded-md bg-primary px-4 py-2.5 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90">COMPROBAR</button>}
      {done && (
        <div className="space-y-3">
          <div className={`rounded-md px-4 py-3 font-mono text-sm ${input.replace(/\s+/g,"").trim() === (result.reactants + result.products).replace(/\s+/g,"") ? "bg-white text-black" : "border border-border bg-background"}`}>
            {input.replace(/\s+/g,"").trim() === (result.reactants + result.products).replace(/\s+/g,"") ? "¡Correcto! +15 puntos" : `Respuesta: ${result.reactants} -> ${result.products}`}
          </div>
          <button onClick={next} className="rounded-md bg-primary px-5 py-2.5 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90">SIGUIENTE RETO</button>
        </div>
      )}
    </div>
  );
}

function SymbolChallenge({ onResult }) {
  const [q, setQ] = useState(() => makeSymbolQ());
  const [done, setDone] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  function makeSymbolQ() {
    const el = pick(ELEMENTS.slice(0, 60));
    const options = shuffle([el.symbol, ...sample(ELEMENTS.filter((e) => e.symbol !== el.symbol), 3).map((e) => e.symbol)]);
    return { number: el.number, answer: el.symbol, options, name: el.name };
  }
  const choose = (opt) => { if (done) return; setWasCorrect(opt === q.answer); onResult(opt === q.answer, 10); setDone(true); };
  const next = () => { setQ(makeSymbolQ()); setDone(false); setWasCorrect(false); };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-card p-6 text-center">
        <p className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground">NÚMERO ATÓMICO</p>
        <p className="font-display text-4xl font-bold">{q.number}</p>
        <p className="mt-1 font-mono text-[10px] text-muted-foreground">¿Qué símbolo tiene este elemento?</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {q.options.map((opt) => {
          let cls = "border-border bg-card hover:border-white/40";
          if (done) {
            if (opt === q.answer) cls = "border-white bg-white text-black";
            else cls = "border-border bg-background opacity-50";
          }
          return <button key={opt} onClick={() => choose(opt)} disabled={done} className={`rounded-md border px-3 py-3 font-display text-lg font-bold transition-all ${cls}`}>{opt}</button>;
        })}
      </div>
      {done && <Feedback correct={wasCorrect} answer={`${q.answer} (${q.name})`} onNext={next} />}
    </div>
  );
}
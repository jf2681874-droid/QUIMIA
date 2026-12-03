import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionShell from "@/components/SectionShell";
import { generateQuiz } from "@/lib/quiz";
import { Check, X, RotateCcw, Trophy } from "lucide-react";

const TOPICS = [
  { key: "tabla", label: "Tabla periódica" },
  { key: "estructura", label: "Estructura atómica" },
  { key: "configuracion", label: "Configuración electrónica" },
  { key: "iones", label: "Iones" },
  { key: "moleculas", label: "Moléculas" },
  { key: "masa", label: "Masa molar" },
  { key: "balanceo", label: "Balanceo" },
  { key: "propiedades", label: "Propiedades" },
  { key: "clasificacion", label: "Clasificación" },
  { key: "combinados", label: "Combinados" },
];

const DIFFICULTIES = [
  { key: "facil", label: "FÁCIL" },
  { key: "normal", label: "NORMAL" },
  { key: "dificil", label: "DIFÍCIL" },
  { key: "experto", label: "EXPERTO" },
];

const COUNTS = [5, 10, 15, 20, 25];

export default function Aprendizaje() {
  const [stage, setStage] = useState("setup"); // setup | quiz | results
  const [topic, setTopic] = useState("tabla");
  const [difficulty, setDifficulty] = useState("facil");
  const [count, setCount] = useState(10);
  const [quiz, setQuiz] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);

  const start = () => {
    setQuiz(generateQuiz(difficulty, count));
    setIdx(0);
    setAnswers([]);
    setSelected(null);
    setStage("quiz");
  };

  const answer = (opt) => {
    if (selected) return;
    setSelected(opt);
    const correct = opt === quiz[idx].answer;
    setAnswers((a) => [...a, { q: quiz[idx], chosen: opt, correct }]);
  };

  const next = () => {
    if (idx + 1 < quiz.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setStage("results");
    }
  };

  const restart = () => {
    setStage("setup");
    setQuiz([]);
    setAnswers([]);
    setSelected(null);
  };

  const correctCount = answers.filter((a) => a.correct).length;
  const pct = quiz.length ? Math.round((correctCount / quiz.length) * 100) : 0;
  const grade = (pct / 100 * 10).toFixed(1);

  if (stage === "setup") {
    return (
      <SectionShell
        code="SECCIÓN · 21"
        title="Espacio de Aprendizaje"
        tagline="PRÁCTICA PERSONALIZADA"
        description="Selecciona tema, dificultad y número de preguntas. Las preguntas se generan dinámicamente con formatos variados."
      >
        <div className="space-y-6">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">TEMA</p>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button key={t.key} onClick={() => setTopic(t.key)} className={`rounded-md border px-3 py-2 font-mono text-[11px] tracking-wide transition-colors ${topic === t.key ? "border-white bg-white text-black" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">DIFICULTAD</p>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTIES.map((d) => (
                <button key={d.key} onClick={() => setDifficulty(d.key)} className={`rounded-md border px-3 py-2 font-mono text-[11px] tracking-widest transition-colors ${difficulty === d.key ? "border-white bg-white text-black" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">NÚMERO DE PREGUNTAS</p>
            <div className="flex flex-wrap gap-2">
              {COUNTS.map((c) => (
                <button key={c} onClick={() => setCount(c)} className={`rounded-md border px-3 py-2 font-mono text-sm transition-colors ${count === c ? "border-white bg-white text-black" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <button onClick={start} className="rounded-md bg-primary px-6 py-3 font-mono text-sm tracking-widest text-primary-foreground hover:opacity-90">
            COMENZAR
          </button>
        </div>
      </SectionShell>
    );
  }

  if (stage === "quiz") {
    const q = quiz[idx];
    return (
      <SectionShell code="SECCIÓN · 21" title="Aprendizaje" tagline={`PREGUNTA ${idx + 1} DE ${quiz.length}`}>
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="h-1 w-full overflow-hidden rounded bg-border">
            <div className="h-full bg-white transition-all" style={{ width: `${((idx) / quiz.length) * 100}%` }} />
          </div>
          <motion.div key={idx} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="rounded-lg border border-border bg-card p-6">
            <p className="text-lg font-medium sm:text-xl">{q.prompt}</p>
          </motion.div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {q.options.map((opt) => {
              const isCorrect = opt === q.answer;
              const isChosen = opt === selected;
              let cls = "border-border bg-card hover:border-white/40";
              if (selected) {
                if (isCorrect) cls = "border-white bg-white text-black";
                else if (isChosen) cls = "border-border bg-background text-muted-foreground line-through";
                else cls = "border-border bg-background text-muted-foreground opacity-50";
              }
              return (
                <button key={opt} onClick={() => answer(opt)} disabled={!!selected} className={`flex items-center justify-between rounded-md border px-4 py-3 text-left font-mono text-sm transition-all ${cls}`}>
                  <span>{opt}</span>
                  {selected && isCorrect && <Check className="h-4 w-4" />}
                  {selected && isChosen && !isCorrect && <X className="h-4 w-4" />}
                </button>
              );
            })}
          </div>
          {selected && (
            <div className="flex justify-end">
              <button onClick={next} className="rounded-md bg-primary px-5 py-2.5 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90">
                {idx + 1 < quiz.length ? "SIGUIENTE" : "VER RESULTADOS"}
              </button>
            </div>
          )}
        </div>
      </SectionShell>
    );
  }

  // results
  return (
    <SectionShell code="SECCIÓN · 21" title="Resultados" tagline="RESUMEN DE LA SESIÓN">
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-4 text-center">
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground">ACIERTOS</p>
            <p className="font-display text-2xl font-bold">{correctCount}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 text-center">
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground">ERRORES</p>
            <p className="font-display text-2xl font-bold">{answers.length - correctCount}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 text-center">
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground">PORCENTAJE</p>
            <p className="font-display text-2xl font-bold">{pct}%</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 text-center">
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground">CALIFICACIÓN</p>
            <p className="font-display text-2xl font-bold">{grade}</p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-3 font-mono text-[10px] tracking-widest text-muted-foreground">REVISIÓN</p>
          <div className="space-y-2">
            {answers.map((a, i) => (
              <div key={i} className={`rounded-md border p-3 ${a.correct ? "border-white/30 bg-secondary" : "border-border bg-background"}`}>
                <div className="flex items-start gap-2">
                  {a.correct ? <Check className="mt-0.5 h-4 w-4 shrink-0" /> : <X className="mt-0.5 h-4 w-4 shrink-0" />}
                  <div className="flex-1">
                    <p className="text-sm">{a.q.prompt}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      Correcta: <span className="text-foreground">{a.q.answer}</span>
                      {!a.correct && <> · Tu respuesta: {a.chosen}</>}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={restart} className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 font-mono text-xs tracking-widest hover:border-white/40">
          <RotateCcw className="h-4 w-4" /> NUEVA SESIÓN
        </button>
      </div>
    </SectionShell>
  );
}
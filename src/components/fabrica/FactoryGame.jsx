import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Droplets, FlaskConical, Trash2, RotateCcw, Leaf, DollarSign, Wind, Mountain, AlertTriangle, Check, ChevronRight, Trophy } from "lucide-react";
import { PROCESSES, MAX_ROUNDS, INITIAL_BUDGET, getInitialEnvHealth, calculateRoundImpact, getEnvStatus } from "@/data/factory";

const ICONS = { Flame, Droplets, FlaskConical, Trash2 };

function HealthBar({ label, value, icon: Icon }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-muted-foreground">
          <Icon className="h-3 w-3" /> {label}
        </span>
        <span className="font-mono text-xs font-bold">{Math.round(pct)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="h-full rounded-full bg-white"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}

export default function FactoryGame() {
  const [round, setRound] = useState(1);
  const [budget, setBudget] = useState(INITIAL_BUDGET);
  const [envHealth, setEnvHealth] = useState(getInitialEnvHealth());
  const [choices, setChoices] = useState({});
  const [roundResults, setRoundResults] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [co2Total, setCo2Total] = useState(0);

  const envStatus = useMemo(() => getEnvStatus(envHealth), [envHealth]);
  const allChosen = PROCESSES.every((p) => choices[p.id]);

  const selectTreatment = (processId, treatmentId) => {
    if (roundResults) return;
    setChoices((c) => ({ ...c, [processId]: treatmentId }));
  };

  const applyRound = () => {
    if (!allChosen || roundResults) return;
    let totalCost = 0;
    let totalCO2 = 0;
    const impacts = { air: 0, water: 0, soil: 0 };

    PROCESSES.forEach((p) => {
      const impact = calculateRoundImpact(p, choices[p.id]);
      totalCost += impact.cost;
      totalCO2 += impact.co2;
      impacts.air += impact.air;
      impacts.water += impact.water;
      impacts.soil += impact.soil;
    });

    if (totalCost > budget) {
      setRoundResults({ error: "Presupuesto insuficiente para estas decisiones." });
      return;
    }

    const newHealth = {
      air: Math.max(0, envHealth.air - impacts.air),
      water: Math.max(0, envHealth.water - impacts.water),
      soil: Math.max(0, envHealth.soil - impacts.soil),
    };

    setEnvHealth(newHealth);
    setBudget((b) => b - totalCost + 50);
    setCo2Total((c) => c + totalCO2);
    setRoundResults({ totalCost, totalCO2, impacts, newHealth });
  };

  const nextRound = () => {
    if (round >= MAX_ROUNDS || envStatus.label === "Colapso") {
      setGameOver(true);
      return;
    }
    setRound((r) => r + 1);
    setChoices({});
    setRoundResults(null);
  };

  const restart = () => {
    setRound(1);
    setBudget(INITIAL_BUDGET);
    setEnvHealth(getInitialEnvHealth());
    setChoices({});
    setRoundResults(null);
    setGameOver(false);
    setCo2Total(0);
  };

  // --- GAME OVER SCREEN ---
  if (gameOver) {
    const avg = (envHealth.air + envHealth.water + envHealth.soil) / 3;
    const score = Math.round(avg * 10 + budget * 0.5 - co2Total * 2);
    const rating = score >= 700 ? "INDUSTRIA LIMPIA" : score >= 400 ? "INDUSTRIA ACEPTABLE" : score >= 200 ? "INDUSTRIA CONTAMINANTE" : "DESASTRE AMBIENTAL";
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-lg space-y-6 text-center">
        <div className="rounded-lg border border-border bg-card p-8">
          <Trophy className="mx-auto h-12 w-12 text-foreground" />
          <h2 className="mt-4 font-display text-2xl font-bold">Reporte Final</h2>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-muted-foreground">{rating}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-md border border-border bg-background p-4">
              <p className="font-display text-3xl font-bold">{score}</p>
              <p className="font-mono text-[9px] tracking-widest text-muted-foreground">PUNTUACIÓN</p>
            </div>
            <div className="rounded-md border border-border bg-background p-4">
              <p className="font-display text-3xl font-bold">${budget}</p>
              <p className="font-mono text-[9px] tracking-widest text-muted-foreground">PRESUPUESTO</p>
            </div>
            <div className="rounded-md border border-border bg-background p-4">
              <p className="font-display text-3xl font-bold">{Math.round(avg)}%</p>
              <p className="font-mono text-[9px] tracking-widest text-muted-foreground">SALUD AMBIENTAL</p>
            </div>
            <div className="rounded-md border border-border bg-background p-4">
              <p className="font-display text-3xl font-bold">{co2Total}</p>
              <p className="font-mono text-[9px] tracking-widest text-muted-foreground">CO₂ TOTAL</p>
            </div>
          </div>
        </div>
        <button onClick={restart} className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90">
          <RotateCcw className="h-4 w-4" /> REINICIAR FÁBRICA
        </button>
      </motion.div>
    );
  }

  // --- MAIN GAME ---
  return (
    <div className="space-y-5">
      {/* HUD */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-border bg-card p-3 text-center">
          <p className="font-mono text-[9px] tracking-widest text-muted-foreground">RONDA</p>
          <p className="font-display text-xl font-bold">{round}/{MAX_ROUNDS}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3 text-center">
          <DollarSign className="mx-auto h-3.5 w-3.5 text-muted-foreground" />
          <p className="font-display text-xl font-bold">${budget}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-3 text-center">
          <Leaf className="mx-auto h-3.5 w-3.5 text-muted-foreground" />
          <p className="font-display text-sm font-bold">{envStatus.label}</p>
        </div>
      </div>

      {/* ENVIRONMENT HEALTH */}
      <div className="rounded-lg border border-border bg-card p-4 space-y-3">
        <p className="font-mono text-[10px] tracking-widest text-muted-foreground">SALUD AMBIENTAL</p>
        <HealthBar label="AIRE" value={envHealth.air} icon={Wind} />
        <HealthBar label="AGUA" value={envHealth.water} icon={Droplets} />
        <HealthBar label="SUELO" value={envHealth.soil} icon={Mountain} />
      </div>

      {/* PROCESSES */}
      {!roundResults && (
        <div className="space-y-4">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">
            SELECCIONA TRATAMIENTO PARA CADA PROCESO
          </p>
          {PROCESSES.map((p) => {
            const Icon = ICONS[p.icon] || FlaskConical;
            return (
              <div key={p.id} className="rounded-lg border border-border bg-card p-4">
                <div className="mb-3 flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {p.treatments.map((t) => {
                    const selected = choices[p.id] === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => selectTreatment(p.id, t.id)}
                        className={`w-full rounded-md border p-3 text-left transition-all ${
                          selected
                            ? "border-white bg-white text-black"
                            : "border-border bg-background hover:border-white/30"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold">{t.name}</span>
                          <span className="font-mono text-xs font-bold">${t.cost}</span>
                        </div>
                        <p className={`mt-1 text-xs ${selected ? "text-black/70" : "text-muted-foreground"}`}>{t.desc}</p>
                        <p className={`mt-1 font-mono text-[10px] ${selected ? "text-black/60" : "text-muted-foreground/70"}`}>{t.note}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <button
            onClick={applyRound}
            disabled={!allChosen}
            className={`w-full rounded-md px-5 py-3 font-mono text-xs tracking-widest transition-all ${
              allChosen ? "bg-primary text-primary-foreground hover:opacity-90" : "bg-secondary text-muted-foreground cursor-not-allowed"
            }`}
          >
            APLICAR DECISIONES
          </button>
        </div>
      )}

      {/* ROUND RESULTS */}
      <AnimatePresence>
        {roundResults && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {roundResults.error ? (
              <div className="rounded-lg border border-dashed border-border bg-card p-6 text-center">
                <AlertTriangle className="mx-auto h-8 w-8 text-foreground" />
                <p className="mt-2 text-sm text-foreground">{roundResults.error}</p>
                <button onClick={() => setRoundResults(null)} className="mt-4 rounded-md border border-border bg-background px-4 py-2 font-mono text-xs tracking-widest hover:bg-accent">
                  REVISAR DECISIONES
                </button>
              </div>
            ) : (
              <>
                <div className="rounded-lg border border-border bg-card p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    <p className="font-mono text-[10px] tracking-widest text-muted-foreground">RESULTADOS DE LA RONDA {round}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-md border border-border bg-background p-3">
                      <p className="font-mono text-[9px] tracking-widest text-muted-foreground">COSTO</p>
                      <p className="font-display text-lg font-bold">-${roundResults.totalCost}</p>
                    </div>
                    <div className="rounded-md border border-border bg-background p-3">
                      <p className="font-mono text-[9px] tracking-widest text-muted-foreground">EMISIONES CO₂</p>
                      <p className="font-display text-lg font-bold">{roundResults.totalCO2} u.</p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {PROCESSES.map((p) => {
                      const impact = calculateRoundImpact(p, choices[p.id]);
                      return (
                        <div key={p.id} className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">{p.name}</span>
                          <span className="font-mono">{impact.treatmentName}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <button
                  onClick={nextRound}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90"
                >
                  {round >= MAX_ROUNDS || envStatus.label === "Colapso" ? "VER REPORTE FINAL" : "SIGUIENTE RONDA"}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
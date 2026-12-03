import { useState, useEffect } from "react";
import { X, HelpCircle } from "lucide-react";

// Banner de ayuda contextual que aparece en la primera visita a una sección.
// Se guarda en localStorage para no mostrarlo de nuevo.
export default function ContextualHelp({ sectionId, title, text }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const storageKey = `quimia-help-${sectionId}`;

  useEffect(() => {
    const seen = localStorage.getItem(storageKey);
    if (!seen) {
      setVisible(true);
    }
    setDismissed(false);
  }, [storageKey]);

  const dismiss = () => {
    localStorage.setItem(storageKey, "seen");
    setVisible(false);
    setDismissed(true);
  };

  const showAgain = () => {
    setVisible(true);
  };

  if (visible) {
    return (
      <div className="relative mb-4 rounded-lg border border-white/20 bg-secondary p-4">
        <button
          onClick={dismiss}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
          aria-label="Cerrar ayuda"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex gap-3 pr-8">
          <HelpCircle className="h-5 w-5 shrink-0 text-muted-foreground" />
          <div>
            <p className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground">{title.toUpperCase()}</p>
            <p className="text-sm leading-relaxed text-foreground/90">{text}</p>
            <button
              onClick={dismiss}
              className="mt-3 rounded border border-border bg-background px-3 py-1.5 font-mono text-[10px] tracking-widest text-foreground hover:border-white/40"
            >
              ENTENDIDO
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (dismissed) {
    return (
      <button
        onClick={showAgain}
        className="mb-4 inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 font-mono text-[10px] tracking-widest text-muted-foreground hover:border-white/40 hover:text-foreground"
      >
        <HelpCircle className="h-3.5 w-3.5" /> ¿CÓMO FUNCIONA?
      </button>
    );
  }

  return null;
}
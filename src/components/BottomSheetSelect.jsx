import { useState } from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Check, ChevronDown } from "lucide-react";

/**
 * Reemplaza <select> nativo con un bottom-sheet (Drawer) para móvil.
 * options: [{ value, label }]
 */
export default function BottomSheetSelect({ value, onChange, options, label, className }) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => String(o.value) === String(value));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`flex w-full items-center justify-between rounded-md border border-border bg-card px-3 py-2.5 font-mono text-sm focus:outline-none ${className || ""}`}
      >
        <span className="truncate text-left">{selected ? selected.label : "Seleccionar..."}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
      </button>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="max-h-[60vh]">
          <DrawerHeader>
            <DrawerTitle>{label || "Seleccionar"}</DrawerTitle>
          </DrawerHeader>
          <div
            className="overflow-y-auto overscroll-contain px-2"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            {options.map((o) => {
              const isActive = String(o.value) === String(value);
              return (
                <button
                  key={String(o.value)}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-md px-3 py-3 text-left font-mono text-sm transition-colors ${
                    isActive ? "bg-white text-black" : "hover:bg-secondary"
                  }`}
                >
                  <span className="truncate">{o.label}</span>
                  {isActive && <Check className="h-4 w-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
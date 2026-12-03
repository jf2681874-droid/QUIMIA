import { memo } from "react";
import { CATEGORY_STYLES } from "./periodicStyles";

// Celda individual de la tabla periódica
function ElementCellBase({ element, onSelect, dimmed, highlighted }) {
  const style = CATEGORY_STYLES[element.category];
  return (
    <button
      onClick={() => onSelect(element)}
      className={`group relative flex aspect-square min-w-[34px] flex-col items-center justify-center rounded-[3px] border ${style.bg} ${style.border} p-0.5 transition-all hover:z-10 hover:scale-110 hover:border-white hover:shadow-[0_0_12px_-2px_rgba(255,255,255,0.4)] ${
        dimmed ? "opacity-25" : "opacity-100"
      } ${highlighted ? "ring-1 ring-white" : ""}`}
      title={`${element.name} (${element.symbol})`}
    >
      <span className="absolute left-1 top-0.5 font-mono text-[7px] leading-none text-muted-foreground sm:text-[8px]">
        {element.number}
      </span>
      <span className="font-display text-[11px] font-bold leading-none sm:text-sm">
        {element.symbol}
      </span>
      <span className="hidden truncate font-mono text-[6px] leading-none text-muted-foreground sm:block sm:text-[7px]">
        {element.name}
      </span>
    </button>
  );
}

export default memo(ElementCellBase);
import { useMemo } from "react";

// Modelo atómico estilo Bohr animado (SVG).
// Electrones orbitando en tiempo real, distribución real por elemento.
// El núcleo escala proporcionalmente pero NUNCA invade las órbitas.

const SHELL_CAPACITY = [2, 8, 18, 32, 32, 18, 8];

export default function BohrModel({ element, size = 260 }) {
  const el = element;
  const shells = el.shells;
  const numShells = shells.length;

  const layout = useMemo(() => {
    const center = size / 2;
    const maxR = size / 2 - 14;
    const minR = Math.max(26, size * 0.11);

    // Radios de capas: espaciados uniformemente
    const shellRadii = shells.map((_, i) => {
      if (numShells === 1) return (minR + maxR) / 2;
      return minR + ((i + 1) / numShells) * (maxR - minR);
    });

    // Núcleo: proporcional a nucleones pero limitado a no invadir primera órbita
    const nucleons = el.number + (Math.round(el.mass) - el.number);
    const rawNucleusR = Math.cbrt(nucleons) * 4.2;
    const maxNucleusR = shellRadii[0] - 10;
    const nucleusR = Math.max(14, Math.min(rawNucleusR, maxNucleusR));

    return { center, maxR, minR, shellRadii, nucleusR, nucleons };
  }, [el, size, numShells]);

  const { center, maxR, shellRadii, nucleusR } = layout;

  return (
    <div className="relative select-none" style={{ width: size, height: size }}>
      <svg
        viewBox={`${-center} ${-center} ${size} ${size}`}
        width={size}
        height={size}
        style={{ display: "block" }}
      >
        {/* Halo de fondo */}
        <circle cx={0} cy={0} r={maxR + 8} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={1} />

        {/* Órbitas (líneas luminosas discontinuas) */}
        {shellRadii.map((r, i) => (
          <circle
            key={`orbit-${i}`}
            cx={0}
            cy={0}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth={1}
            strokeDasharray="3 5"
          />
        ))}

        {/* Núcleo */}
        <circle cx={0} cy={0} r={nucleusR} fill="#1a1a1a" stroke="rgba(255,255,255,0.35)" strokeWidth={1.5} />
        <circle cx={0} cy={0} r={nucleusR * 0.6} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
        <text
          x={0}
          y={nucleusR * 0.28}
          textAnchor="middle"
          style={{ fontSize: nucleusR * 0.62, fontWeight: 700, fill: "#ffffff", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}
        >
          {el.symbol}
        </text>

        {/* Electrones animados — cada capa rota a velocidad distinta */}
        {shells.map((count, si) => {
          const r = shellRadii[si];
          const duration = 5 + si * 2.5;
          const direction = si % 2 === 0 ? "0 0 0" : "360 0 0";
          const from = si % 2 === 0 ? "0 0 0" : "360 0 0";
          const to = si % 2 === 0 ? "360 0 0" : "0 0 0";

          return (
            <g key={`shell-${si}`}>
              <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                from={`${from}`}
                to={`${to}`}
                dur={`${duration}s`}
                repeatCount="indefinite"
              />
              {Array.from({ length: count }, (_, j) => {
                const angle = (j / count) * 2 * Math.PI;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                const electronR = Math.max(2.5, Math.min(4.5, 5 - numShells * 0.3));
                return (
                  <g key={j}>
                    {/* Glow */}
                    <circle cx={x} cy={y} r={electronR * 2.2} fill="rgba(255,255,255,0.12)" />
                    {/* Electrón */}
                    <circle cx={x} cy={y} r={electronR} fill="#ffffff" />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
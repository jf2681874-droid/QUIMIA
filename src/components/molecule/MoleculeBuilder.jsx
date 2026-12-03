import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { BY_SYMBOL } from "@/data/elements";
import { COMPOUNDS, findCompound } from "@/data/compounds";
import { Plus, X, RotateCcw } from "lucide-react";

const PALETTE = ["H", "C", "N", "O", "F", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "K", "Ca", "Fe", "Cu", "Zn", "Br", "Ag", "Au", "Mn", "K"];

// Color de átomo (escala de grises por categoría, manteniendo la paleta B/N/G)
function atomColor(symbol) {
  const el = BY_SYMBOL[symbol];
  if (!el) return 0x999999;
  // Tonos de gris según bloque/categoría
  const map = {
    "alkali-metal": 0xcccccc,
    "alkaline-earth": 0xb8b8b8,
    "transition-metal": 0x888888,
    "post-transition": 0x707070,
    "metalloid": 0x5a5a5a,
    "nonmetal": 0xe8e8e8,
    "halogen": 0xa0a0a0,
    "noble-gas": 0x404040,
    "lanthanide": 0x909090,
    "actinide": 0x606060,
    "unknown": 0x505050,
  };
  return map[el.category] || 0x999999;
}

function atomRadius(symbol) {
  const el = BY_SYMBOL[symbol];
  if (!el) return 0.5;
  // Escala simple según masa
  return Math.max(0.35, Math.min(0.9, 0.3 + Math.cbrt(el.mass) * 0.12));
}

export default function MoleculeBuilder({ initialEl = "H" }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const [atoms, setAtoms] = useState([]);
  const [preset, setPreset] = useState(null);

  const composition = atoms.reduce((acc, s) => {
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {});
  const matched = findCompound(composition);

  const addAtom = (s) => {
    setAtoms((prev) => [...prev, s]);
    setPreset(null);
  };
  const removeLast = () => setAtoms((prev) => prev.slice(0, -1));
  const clearAll = () => { setAtoms([]); setPreset(null); };
  const loadPreset = (c) => {
    const list = [];
    Object.entries(c.composition).forEach(([s, n]) => {
      for (let i = 0; i < n; i++) list.push(s);
    });
    setAtoms(list);
    setPreset(c);
  };

  // Construir 3D
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const width = mount.clientWidth;
    const height = mount.clientHeight || 420;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 3, 14);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 4;
    controls.maxDistance = 40;
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const p = new THREE.PointLight(0xffffff, 1.2);
    p.position.set(8, 8, 8);
    scene.add(p);
    const group = new THREE.Group();
    scene.add(group);
    sceneRef.current = { scene, camera, renderer, controls, group };

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      group.rotation.y += 0.004;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx) return;
    const { group } = ctx;
    while (group.children.length) {
      const c = group.children[0];
      group.remove(c);
      c.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    }

    // Posiciones: usar preset si hay match, si no distribuir en círculo
    let positions = [];
    if (matched) {
      positions = matched.positions;
    } else if (atoms.length > 0) {
      atoms.forEach((s, i) => {
        const angle = (i / atoms.length) * Math.PI * 2;
        const r = atoms.length > 1 ? 2.2 : 0;
        positions.push({ s, x: Math.cos(angle) * r, y: Math.sin(angle) * r, z: 0 });
      });
    }

    positions.forEach((pos) => {
      const r = atomRadius(pos.s);
      const geo = new THREE.SphereGeometry(r, 20, 20);
      const mat = new THREE.MeshStandardMaterial({ color: atomColor(pos.s), roughness: 0.4, metalness: 0.25 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos.x, pos.y, pos.z);
      group.add(mesh);
    });

    // Enlaces (líneas entre átomos cercanos)
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const a = positions[i];
        const b = positions[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (dist < 2.4) {
          const geo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(a.x, a.y, a.z),
            new THREE.Vector3(b.x, b.y, b.z),
          ]);
          const mat = new THREE.LineBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.5 });
          group.add(new THREE.Line(geo, mat));
        }
      }
    }
  }, [atoms, matched]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div ref={mountRef} className="h-[420px] w-full rounded-lg border border-border bg-black sm:h-[520px]" />
        <p className="mt-2 font-mono text-[10px] tracking-wider text-muted-foreground">
          Arrastra para rotar. Modelo educativo simplificado.
        </p>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">RESULTADO</p>
          {matched ? (
            <div>
              <p className="font-display text-2xl font-bold">{matched.formula}</p>
              <p className="text-sm text-foreground/90">{matched.name}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{matched.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {Object.entries(matched.composition).map(([s, n]) => (
                  <span key={s} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px]">
                    {s} × {n}
                  </span>
                ))}
              </div>
            </div>
          ) : atoms.length === 0 ? (
            <p className="text-sm text-muted-foreground">Añade elementos para construir una molécula.</p>
          ) : (
            <div>
              <p className="font-mono text-sm text-foreground/90">Composición actual:</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {Object.entries(composition).map(([s, n]) => (
                  <span key={s} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px]">
                    {s} × {n}
                  </span>
                ))}
              </div>
              <p className="mt-3 font-mono text-[10px] text-muted-foreground">No coincide con un compuesto conocido.</p>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">PALETA</p>
          <div className="flex flex-wrap gap-1.5">
            {PALETTE.map((s) => (
              <button
                key={s}
                onClick={() => addAtom(s)}
                className="flex h-11 w-11 items-center justify-center rounded border border-border bg-background font-display text-sm font-bold transition-colors hover:border-white/40 hover:bg-secondary"
              >
                {s}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={removeLast} className="flex-1 rounded border border-border bg-background py-2 font-mono text-[10px] tracking-widest hover:border-white/40">
              QUITAR ÚLTIMO
            </button>
            <button onClick={clearAll} className="flex-1 rounded border border-border bg-background py-2 font-mono text-[10px] tracking-widest hover:border-white/40">
              LIMPIAR
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">COMPUESTOS CONOCIDOS</p>
          <div className="flex flex-wrap gap-1.5">
            {COMPOUNDS.map((c) => (
              <button
                key={c.formula}
                onClick={() => loadPreset(c)}
                className={`rounded border px-2 py-1 font-mono text-[10px] transition-colors ${
                  preset?.formula === c.formula ? "border-white bg-white text-black" : "border-border bg-background text-muted-foreground hover:border-white/40 hover:text-foreground"
                }`}
              >
                {c.formula}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
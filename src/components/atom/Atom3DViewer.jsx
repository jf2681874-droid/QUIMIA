import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { ELEMENTS, BY_NUMBER } from "@/data/elements";

const SHELL_LABELS = ["K", "L", "M", "N", "O", "P", "Q"];
const SHELL_CAPACITY = [2, 8, 18, 32, 32, 18, 8];

// Radio de cada capa electrónica (unidades de escena)
const SHELL_RADII = [3.2, 5.0, 7.0, 9.2, 11.6, 14.2, 17.0];

export default function Atom3DViewer({ initialZ = 6 }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const [current, setCurrent] = useState(BY_NUMBER[initialZ] || BY_NUMBER[1]);
  const [selectedShell, setSelectedShell] = useState(null);
  const [zInput, setZInput] = useState(String(initialZ));

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 6, 22);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 6;
    controls.maxDistance = 60;

    // Luces
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);
    const point = new THREE.PointLight(0xffffff, 1.2);
    point.position.set(10, 10, 10);
    scene.add(point);

    // Grupos reutilizables
    const nucleusGroup = new THREE.Group();
    const shellsGroup = new THREE.Group();
    scene.add(nucleusGroup);
    scene.add(shellsGroup);

    sceneRef.current = { scene, camera, renderer, controls, nucleusGroup, shellsGroup };

    let raf;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      // Rotar electrones
      shellsGroup.children.forEach((shell, si) => {
        shell.children.forEach((child) => {
          if (child.userData.isElectron) {
            const angle = t * (0.6 - si * 0.07) + child.userData.offset;
            const r = child.userData.radius;
            child.position.set(
              Math.cos(angle) * r,
              Math.sin(angle) * r * Math.cos(child.userData.tilt),
              Math.sin(angle) * r * Math.sin(child.userData.tilt)
            );
          }
        });
      });
      // Rotación sutil del núcleo
      nucleusGroup.rotation.y += 0.003;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight || 480;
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

  // Construir átomo cuando cambia el elemento
  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx) return;
    const { nucleusGroup, shellsGroup } = ctx;

    // Limpiar
    while (nucleusGroup.children.length) {
      const c = nucleusGroup.children[0];
      nucleusGroup.remove(c);
      c.geometry?.dispose?.();
      c.material?.dispose?.();
    }
    while (shellsGroup.children.length) {
      const c = shellsGroup.children[0];
      shellsGroup.remove(c);
      c.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    }

    const el = current;
    const protons = el.number;
    const neutrons = Math.round(el.mass) - el.number;

    // Núcleo: agrupar protones (blanco) y neutrones (gris) en una esfera compacta.
    // Escala corregida: el núcleo NUNCA invade las órbitas, incluso en elementos pesados.
    const nucleons = [];
    for (let i = 0; i < protons; i++) nucleons.push({ type: "p" });
    for (let i = 0; i < neutrons; i++) nucleons.push({ type: "n" });
    // Radio del núcleo proporcional a la raíz cúbica de nucleones, pero limitado
    const firstShellR = SHELL_RADII[0];
    const maxNucleusR = firstShellR * 0.62; // Nunca superar 62% de la primera órbita
    const nucleusR = Math.max(0.8, Math.min(Math.cbrt(nucleons.length) * 0.48, maxNucleusR));
    // Tamaño de cada nucleón: se reduce cuando hay muchos para que quepan
    const nucleonSize = Math.min(0.42, nucleusR / Math.cbrt(nucleons.length) * 1.4);
    const nucGeo = new THREE.SphereGeometry(nucleonSize, 12, 12);
    const pMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.4, metalness: 0.3 });
    const nMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.5, metalness: 0.2 });
    nucleons.forEach((nuc, i) => {
      const mesh = new THREE.Mesh(nucGeo, nuc.type === "p" ? pMat : nMat);
      // Distribución esférica pseudoaleatoria determinista (puntos de Fibonacci)
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nucleons.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      // Radio de posicionamiento: proporcional al radio del núcleo, no a la raíz cuadrada
      const r = nucleusR * 0.72 * Math.sqrt(Math.random() * 0.3 + 0.7);
      mesh.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
      nucleusGroup.add(mesh);
    });

    // Capas electrónicas
    el.shells.forEach((count, si) => {
      const radius = SHELL_RADII[si] || (3.2 + si * 2.2);
      const shellGroup = new THREE.Group();

      // Anillo de la capa
      const ringGeo = new THREE.TorusGeometry(radius, 0.015, 8, 96);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x666666, transparent: true, opacity: 0.4 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2 + (si * 0.15);
      shellGroup.add(ring);

      // Electrones
      const eGeo = new THREE.SphereGeometry(0.22, 12, 12);
      const eMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x888888, emissiveIntensity: 0.6, roughness: 0.3 });
      for (let j = 0; j < count; j++) {
        const e = new THREE.Mesh(eGeo, eMat);
        e.userData = {
          isElectron: true,
          radius,
          offset: (j / count) * Math.PI * 2,
          tilt: si * 0.4 + 0.2,
        };
        shellGroup.add(e);
      }
      shellsGroup.add(shellGroup);
    });
  }, [current]);

  const goToZ = () => {
    const n = parseInt(zInput, 10);
    if (n >= 1 && n <= 118) setCurrent(BY_NUMBER[n]);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {/* Lienzo 3D */}
      <div className="lg:col-span-2">
        <div
          ref={mountRef}
          className="relative h-[420px] w-full overflow-hidden rounded-lg border border-border bg-black sm:h-[520px]"
        >
          <div className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] tracking-widest text-muted-foreground">
            ARRASTRA · ZOOM · CLICK EN CAPA
          </div>
        </div>
      </div>

      {/* Panel */}
      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">ELEMENTO</p>
          <div className="flex items-center gap-3">
            <div className="flex h-16 w-16 flex-col items-center justify-center rounded-md border border-border bg-background">
              <span className="font-mono text-[9px] text-muted-foreground">{current.number}</span>
              <span className="font-display text-2xl font-bold">{current.symbol}</span>
            </div>
            <div>
              <p className="font-display text-lg font-semibold">{current.name}</p>
              <p className="font-mono text-[10px] tracking-widest text-muted-foreground">
                {current.shells.join(" · ")} e⁻
              </p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <input
              value={zInput}
              onChange={(e) => setZInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && goToZ()}
              className="w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm focus:border-white/50 focus:outline-none"
              placeholder="Z (1-118)"
            />
            <button
              onClick={goToZ}
              className="rounded-md bg-primary px-3 py-2 font-mono text-xs tracking-widest text-primary-foreground hover:opacity-90"
            >
              IR
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">CAPAS ELECTRÓNICAS</p>
          <div className="space-y-1">
            {current.shells.map((count, i) => (
              <button
                key={i}
                onClick={() => setSelectedShell({ idx: i, count, label: SHELL_LABELS[i], capacity: SHELL_CAPACITY[i] })}
                className={`flex w-full items-center justify-between rounded border px-3 py-2 text-left transition-colors ${
                  selectedShell?.idx === i ? "border-white bg-secondary" : "border-border bg-background hover:border-white/30"
                }`}
              >
                <span className="font-mono text-xs">
                  Capa {SHELL_LABELS[i]} · Nivel {i + 1}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {count} / {SHELL_CAPACITY[i]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {selectedShell && (
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">CAPA {selectedShell.label}</p>
            <div className="space-y-1 font-mono text-[11px] text-foreground/90">
              <p>Nivel energético: {selectedShell.idx + 1}</p>
              <p>Electrones presentes: {selectedShell.count}</p>
              <p>Capacidad máxima: {selectedShell.capacity}</p>
              <p className="text-muted-foreground">Orbital: {["s", "p", "d", "f"][Math.min(selectedShell.idx, 3)]} y superiores</p>
            </div>
          </div>
        )}

        <div className="rounded-lg border border-dashed border-border bg-background p-3">
          <p className="font-mono text-[9px] leading-relaxed text-muted-foreground">
            Modelo educativo simplificado. La estructura visual no representa literalmente la distribución probabilística de la mecánica cuántica. Los electrones no orbitan como planetas.
          </p>
        </div>
      </div>
    </div>
  );
}
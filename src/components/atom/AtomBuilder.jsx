import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { BY_NUMBER, ELEMENTS } from "@/data/elements";
import { Plus, Minus, RotateCcw } from "lucide-react";

function ParticleControl({ label, value, onAdd, onSub }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2.5">
      <span className="font-mono text-[11px] tracking-widest text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <button
          onClick={onSub}
          disabled={value <= 0}
          className="flex h-11 w-11 items-center justify-center rounded border border-border text-foreground transition-colors hover:border-white/40 disabled:opacity-30"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-8 text-center font-mono text-lg font-bold">{value}</span>
        <button
          onClick={onAdd}
          className="flex h-11 w-11 items-center justify-center rounded border border-border text-foreground transition-colors hover:border-white/40"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function AtomBuilder({ initialZ = 6 }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const base = BY_NUMBER[initialZ] || BY_NUMBER[1];
  const [protons, setProtons] = useState(base.number);
  const [neutrons, setNeutrons] = useState(Math.round(base.mass) - base.number);
  const [electrons, setElectrons] = useState(base.number);

  // Cálculos
  const atomicNumber = protons;
  const massNumber = protons + neutrons;
  const charge = protons - electrons;
  const element = BY_NUMBER[protons];
  const isotope = element && neutrons !== Math.round(element.mass) - protons;

  let chargeType = "Átomo neutro";
  if (charge > 0) chargeType = `Catión ${charge}+`;
  else if (charge < 0) chargeType = `Anión ${Math.abs(charge)}-`;

  // Configuración de capas según electrones (regla 2,8,18...)
  const SHELL_CAP = [2, 8, 18, 32, 32, 18, 8];
  const computeShells = (total) => {
    const shells = [];
    let left = total;
    for (let i = 0; i < SHELL_CAP.length && left > 0; i++) {
      const c = Math.min(left, SHELL_CAP[i]);
      shells.push(c);
      left -= c;
    }
    return shells;
  };
  const shells = computeShells(electrons);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const width = mount.clientWidth;
    const height = mount.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 5, 20);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 5;
    controls.maxDistance = 60;

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const p = new THREE.PointLight(0xffffff, 1.2);
    p.position.set(10, 10, 10);
    scene.add(p);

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
      nucleusGroup.rotation.y += 0.004;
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
    const { nucleusGroup, shellsGroup } = ctx;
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

    const nucleons = [];
    for (let i = 0; i < protons; i++) nucleons.push("p");
    for (let i = 0; i < neutrons; i++) nucleons.push("n");
    const nucGeo = new THREE.SphereGeometry(0.42, 16, 16);
    const pMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.4, metalness: 0.3 });
    const nMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.5, metalness: 0.2 });
    const scale = Math.max(0.5, Math.cbrt(Math.max(nucleons.length, 1)) * 0.5);
    nucleons.forEach((type, i) => {
      const mesh = new THREE.Mesh(nucGeo, type === "p" ? pMat : nMat);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / Math.max(nucleons.length, 1));
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = scale * Math.sqrt(Math.max(nucleons.length, 1)) * 0.18;
      mesh.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
      nucleusGroup.add(mesh);
    });

    const SHELL_RADII = [3.2, 5.0, 7.0, 9.2, 11.6, 14.2, 17.0];
    shells.forEach((count, si) => {
      const radius = SHELL_RADII[si] || (3.2 + si * 2.2);
      const shellGroup = new THREE.Group();
      const ringGeo = new THREE.TorusGeometry(radius, 0.015, 8, 96);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x666666, transparent: true, opacity: 0.4 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2 + si * 0.15;
      shellGroup.add(ring);
      const eGeo = new THREE.SphereGeometry(0.22, 12, 12);
      const eMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x888888, emissiveIntensity: 0.6, roughness: 0.3 });
      for (let j = 0; j < count; j++) {
        const e = new THREE.Mesh(eGeo, eMat);
        e.userData = { isElectron: true, radius, offset: (j / count) * Math.PI * 2, tilt: si * 0.4 + 0.2 };
        shellGroup.add(e);
      }
      shellsGroup.add(shellGroup);
    });
  }, [protons, neutrons, electrons]);

  const reset = () => {
    const e = BY_NUMBER[protons] || base;
    setNeutrons(Math.round(e.mass) - protons);
    setElectrons(protons);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div ref={mountRef} className="h-[420px] w-full rounded-lg border border-border bg-black sm:h-[520px]" />
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-muted-foreground">ELEMENTO</p>
              <p className="font-display text-xl font-bold">{element ? element.name : "Sin elemento"}</p>
            </div>
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-md border border-border bg-background">
              <span className="font-mono text-[9px] text-muted-foreground">{protons}</span>
              <span className="font-display text-xl font-bold">{element ? element.symbol : "?"}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
            <div className="rounded border border-border bg-background px-3 py-2">
              <p className="text-muted-foreground">NÚMERO ATÓMICO</p>
              <p className="text-base font-bold">{atomicNumber}</p>
            </div>
            <div className="rounded border border-border bg-background px-3 py-2">
              <p className="text-muted-foreground">NÚMERO MÁSICO</p>
              <p className="text-base font-bold">{massNumber}</p>
            </div>
            <div className="rounded border border-border bg-background px-3 py-2">
              <p className="text-muted-foreground">CARGA</p>
              <p className="text-base font-bold">{charge > 0 ? `+${charge}` : charge}</p>
            </div>
            <div className="rounded border border-border bg-background px-3 py-2">
              <p className="text-muted-foreground">TIPO</p>
              <p className="text-sm font-bold">{chargeType}</p>
            </div>
          </div>
          {isotope && element && (
            <p className="mt-2 rounded border border-dashed border-border bg-background px-2 py-1.5 font-mono text-[10px] text-muted-foreground">
              Isótopo: neutrones distintos al isótopo representativo de {element.symbol}.
            </p>
          )}
        </div>

        <div className="space-y-2 rounded-lg border border-border bg-card p-4">
          <div className="mb-1 flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground">CONTROLES</p>
            <button onClick={reset} className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground hover:text-foreground">
              <RotateCcw className="h-3 w-3" /> RESTABLECER
            </button>
          </div>
          <ParticleControl label="PROTONES" value={protons} onAdd={() => setProtons((v) => Math.min(118, v + 1))} onSub={() => setProtons((v) => Math.max(0, v - 1))} />
          <ParticleControl label="NEUTRONES" value={neutrons} onAdd={() => setNeutrons((v) => v + 1)} onSub={() => setNeutrons((v) => Math.max(0, v - 1))} />
          <ParticleControl label="ELECTRONES" value={electrons} onAdd={() => setElectrons((v) => v + 1)} onSub={() => setElectrons((v) => Math.max(0, v - 1))} />
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-muted-foreground">CAPAS</p>
          <div className="flex flex-wrap gap-1.5">
            {shells.length === 0 ? (
              <span className="font-mono text-[11px] text-muted-foreground">Sin electrones</span>
            ) : (
              shells.map((c, i) => (
                <span key={i} className="rounded border border-border bg-background px-2 py-1 font-mono text-[10px]">
                  {["K","L","M","N","O","P","Q"][i]}={c}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
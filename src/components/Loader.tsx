import { useEffect, useState, useRef } from "react";
import * as THREE from "three";

export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setCount(Math.floor(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        setTimeout(onDone, 650);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      const aspect = rect.width / rect.height;
      camera.left = -0.5 * aspect;
      camera.right = 0.5 * aspect;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    // Create background particle system
    const particleCount = 140;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const px = (Math.random() - 0.5) * 1.2;
      const py = (Math.random() - 0.5) * 1.2;
      const pz = -0.15;

      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;

      velocities[i * 3] = (Math.random() - 0.5) * 0.001;
      velocities[i * 3 + 1] = Math.random() * 0.0025 + 0.0008;
      velocities[i * 3 + 2] = 0;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.015,
      color: 0x2e5bff,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    let animId = 0;
    const animate = () => {
      const time = performance.now() * 0.0015;

      // Update background particles
      const posArr = particleGeometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        posArr.array[i * 3 + 1] += velocities[i * 3 + 1];
        posArr.array[i * 3] += Math.sin(time + i) * 0.0003;

        if (posArr.array[i * 3 + 1] > 0.6) {
          posArr.array[i * 3 + 1] = -0.6;
          posArr.array[i * 3] = (Math.random() - 0.5) * 1.2;
        }
      }
      particleGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      if (container.contains(canvas)) container.removeChild(canvas);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[100] bg-obsidian text-paper flex flex-col justify-between p-6 md:p-12 transition-transform duration-700 ease-[cubic-bezier(0.83,0,0.17,1)] ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
      aria-hidden={leaving}
    >

      <div className="flex justify-between items-start text-[10px] uppercase tracking-widest font-bold z-10">
        <span>JAYAVARDHAN REDDY MUNAGALA</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cobalt ticker-dot" />
          Booting Studio
        </span>
      </div>

      <div className="flex flex-col gap-6 z-10">
        <div className="font-display font-bold text-[clamp(4rem,20vw,14rem)] leading-[0.85] tracking-tighter tabular-nums">
          {String(count).padStart(3, "0")}
        </div>
        <div className="h-px w-full bg-paper/10 overflow-hidden">
          <div className="h-full w-full bg-cobalt loader-bar" />
        </div>
        <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-paper/60">
          <span>Loading Assets</span>
          <span>{count}%</span>
        </div>
      </div>

      <div className="flex justify-between items-end text-[10px] uppercase tracking-widest font-bold text-paper/60 z-10">
        <span>Est. Bengaluru</span>
        <span>v.2026</span>
      </div>
    </div>
  );
}
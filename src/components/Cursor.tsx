import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const move = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) setVisible(true);
      const el = e.target as HTMLElement;
      const trigger = el.closest<HTMLElement>("[data-cursor]");
      setLabel(trigger?.dataset.cursor ?? null);
    };

    let raf = 0;
    const loop = () => {
      pos.x += (target.x - pos.x) * 0.15;
      pos.y += (target.y - pos.y) * 0.15;
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px,${target.y}px,0) translate(-50%,-50%)`;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px,${pos.y}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
    };
  }, [visible]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 300ms" }}
      aria-hidden
    >
      <div
        ref={ring}
        className={`fixed top-0 left-0 rounded-full border border-obsidian mix-blend-difference transition-[width,height] duration-300 ${
          label ? "size-24" : "size-8"
        }`}
      />
      <div
        ref={dot}
        className="fixed top-0 left-0 size-1.5 rounded-full bg-cobalt mix-blend-difference"
      />
    </div>
  );
}
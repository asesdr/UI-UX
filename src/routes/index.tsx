import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/")(({
  head: () => ({
    meta: [
      { title: "Jayavardhan Reddy Munagala — UI/UX Designer & AI Student" },
      { name: "description", content: "Interactive portfolio of Jayavardhan Reddy Munagala — a UI/UX designer and AI student building intelligent systems and frontend experiences." },
      { property: "og:title", content: "Jayavardhan Reddy Munagala — UI/UX Designer & AI Student" },
      { property: "og:description", content: "Interactive portfolio of Jayavardhan Reddy Munagala — a UI/UX designer and AI student building intelligent systems and frontend experiences." },
    ],
  }),
  component: LandingPage,
}));

const marqueeItems = [
  "Interaction Design",
  "Creative Direction",
  "Motion",
  "Brand Systems",
  "Editorial",
  "Type",
  "Prototyping",
  "Art Direction",
];

const disciplines = [
  { n: "01", label: "Interfaces", copy: "Modern, responsive digital layouts crafted with a focus on usability, accessibility, and clean visual hierarchy." },
  { n: "02", label: "Identity", copy: "Consistent visual branding, layout systems, and typography that elevate brand recognition." },
  { n: "03", label: "AI & Data", copy: "Integrating machine learning, predictive modeling, and data science into intuitive interface dashboards." },
  { n: "04", label: "Prototyping", copy: "Rapid wireframes and high-fidelity interactive user flows designed to validate concepts quickly." },
];

const stats = [
  { k: "2+", v: "Years designing" },
  { k: "10+", v: "Projects completed" },
  { k: "3+", v: "Certifications" },
];

function LandingPage() {
  return (
    <>
      <InteractiveHero />
      <Marquee />
      <Manifesto />
      <Disciplines />
      <StatsStrip />
      <CTA />
    </>
  );
}

/* ── Parallax floating shapes ── */
const SHAPES = [
  { size: 320, x: 72, y: 18, depth: 0.06, blur: 120, color: "var(--color-cobalt)", opacity: 0.15, shape: "circle" },
  { size: 180, x: 12, y: 55, depth: 0.12, blur: 80,  color: "var(--color-cobalt)", opacity: 0.10, shape: "circle" },
  { size: 240, x: 85, y: 65, depth: 0.08, blur: 100, color: "#a855f7",             opacity: 0.08, shape: "circle" },
  { size: 60,  x: 55, y: 30, depth: 0.20, blur: 0,   color: "var(--color-cobalt)", opacity: 0.30, shape: "ring" },
  { size: 40,  x: 25, y: 75, depth: 0.28, blur: 0,   color: "#a855f7",             opacity: 0.20, shape: "ring" },
  { size: 90,  x: 90, y: 25, depth: 0.16, blur: 0,   color: "var(--color-cobalt)", opacity: 0.12, shape: "cross" },
];

function ParallaxLayer({ mouse }: { mouse: { x: number; y: number } }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {SHAPES.map((s, i) => {
        const tx = (mouse.x - 50) * s.depth;
        const ty = (mouse.y - 50) * s.depth;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              transform: `translate(-50%, -50%) translate(${tx}px, ${ty}px)`,
              transition: "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              opacity: s.opacity,
              filter: s.blur ? `blur(${s.blur}px)` : "none",
              borderRadius: s.shape === "circle" || s.shape === "ring" ? "50%" : 0,
              background: s.shape === "circle" ? s.color : "transparent",
              border: s.shape === "ring" ? `1.5px solid ${s.color}` : "none",
            }}
          >
            {s.shape === "cross" && (
              <>
                <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1.5, background: s.color, transform: "translateY(-50%)" }} />
                <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1.5, background: s.color, transform: "translateX(-50%)" }} />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Scroll-based parallax for sections below the hero ── */
function useScrollParallax(speed = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const offset = -rect.top * speed;
      el.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);
  return ref;
}

function InteractiveHero() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [now, setNow] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      const d = new Date();
      setNow(
        d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setPos({ x, y });
    setMouse({ x, y });
    setTilt({ x: (y - 50) / 8, y: (x - 50) / 8 });
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); }}
      className="relative min-h-[92vh] overflow-hidden -mt-24 pt-24 px-6 md:px-10
                 bg-paper dark:bg-obsidian transition-colors duration-500"
      style={{
        backgroundImage: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, color-mix(in oklab, var(--color-cobalt) 22%, transparent), transparent 60%)`,
      }}
    >
      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 dark:opacity-[0.04] opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-obsidian) 1px, transparent 1px), linear-gradient(90deg, var(--color-obsidian) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Parallax floating shapes */}
      <ParallaxLayer mouse={mouse} />

      {/* Meta lines */}
      <div className="relative z-10 flex justify-between text-[10px] font-bold uppercase tracking-widest pt-6 text-obsidian dark:text-paper/60">
        <span>N 12.9716° / E 77.5946°</span>
        <span className="tabular-nums">{now}</span>
      </div>

      {/* Kinetic title */}
      <div className="relative z-10 mt-20 md:mt-28 select-none">
        <div
          style={{
            transform: `perspective(1200px) rotateX(${-tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: "transform 200ms ease-out",
          }}
        >
          <KineticLine text="CREATIVE" />
          <div className="flex items-center gap-4 md:gap-8">
            <span className="hidden md:inline-block font-display text-[clamp(3rem,15vw,12rem)] leading-[0.85] tracking-tighter text-cobalt">
              &
            </span>
            <KineticLine text="DESIGNER" outline />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-10 md:mt-16">
          <div className="md:col-span-8">
            <Reveal delay={200}>
              <p className="font-display text-xl md:text-3xl font-medium tracking-tight text-obsidian dark:text-paper/80 leading-normal">
                I&apos;m <em className="text-cobalt not-italic font-bold">Jayavardhan Reddy Munagala</em> — a UI/UX designer and AI student building intelligent interfaces, interactive dashboards, and creative frontend experiences.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative z-10 mt-12 flex flex-wrap items-center gap-4 pb-20">
          <MagneticLink to="/work" primary>Enter the work →</MagneticLink>
          <MagneticLink to="/contact">Start a project</MagneticLink>
        </div>
      </div>

      {/* Corner tickers */}
      <div className="absolute bottom-6 left-6 md:left-10 z-10 flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-obsidian dark:text-paper/60">
        <span className="size-1.5 rounded-full bg-cobalt ticker-dot" />
        Scroll to explore
      </div>
      <div className="absolute bottom-6 right-6 md:right-10 z-10 text-[10px] uppercase tracking-widest font-bold opacity-60 tabular-nums text-obsidian dark:text-paper">
        Portfolio · Vol.24
      </div>
    </section>
  );
}

function KineticLine({ text, outline = false }: { text: string; outline?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <h1
      className="font-display font-bold text-[clamp(3.5rem,15vw,12rem)] leading-[0.85] tracking-tighter uppercase flex"
      aria-label={text}
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
          className={`inline-block transition-all duration-300 ease-out ${
            outline ? "text-transparent dark:text-transparent" : "text-obsidian dark:text-paper"
          }`}
          style={{
            WebkitTextStroke: outline ? "1.2px var(--color-cobalt)" : undefined,
            transform: hover === i ? "translateY(-12px) scale(1.05)" : "translateY(0) scale(1)",
            color: hover === i ? "var(--color-cobalt)" : undefined,
            WebkitTextStrokeColor: hover === i ? "var(--color-cobalt)" : "var(--color-cobalt)",
            textShadow: hover === i
              ? "0 0 30px rgba(46,91,255,0.8), 0 0 60px rgba(46,91,255,0.4), 0 0 100px rgba(46,91,255,0.2)"
              : outline ? "0 0 8px rgba(46,91,255,0.15)" : "none",
            transition: "transform 0.3s ease, color 0.2s ease, text-shadow 0.3s ease",
          }}
          data-cursor="A"
        >
          {ch}
        </span>
      ))}
    </h1>
  );
}

function MagneticLink({
  to,
  children,
  primary,
}: {
  to: "/work" | "/contact";
  children: React.ReactNode;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <span
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      <Link
        ref={ref}
        to={to}
        className={`inline-flex items-center gap-2 px-6 py-4 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300 ${
          primary
            ? "bg-obsidian text-paper border-obsidian hover:bg-cobalt hover:border-cobalt dark:bg-paper dark:text-obsidian dark:border-paper dark:hover:bg-cobalt dark:hover:text-paper dark:hover:border-cobalt"
            : "border-obsidian text-obsidian hover:bg-obsidian hover:text-paper dark:border-paper dark:text-paper dark:hover:bg-paper dark:hover:text-obsidian"
        }`}
        style={{
          boxShadow: "none",
          transition: "transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(46,91,255,0.5), 0 0 40px rgba(46,91,255,0.2)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "none";
        }}
        data-cursor="Click"
      >
        {children}
      </Link>
    </span>
  );
}

function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <section className="border-y border-obsidian/15 dark:border-paper/10 overflow-hidden bg-paper dark:bg-obsidian transition-colors duration-500">
      <div className="marquee-track flex gap-12 py-6 whitespace-nowrap">
        {doubled.map((t, i) => (
          <span key={i} className="font-display text-3xl md:text-5xl font-bold tracking-tighter uppercase flex items-center gap-12 text-obsidian dark:text-paper">
            {t}
            <span className="text-cobalt">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

function Manifesto() {
  const words = "I design at the intersection of craft and engineering — treating every interface like a system cut to fit its user.".split(" ");
  return (
    <section className="px-6 md:px-10 py-24 md:py-32 bg-paper dark:bg-obsidian transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <span className="text-[10px] uppercase tracking-widest font-bold text-cobalt">Manifesto — 001</span>
        </Reveal>
        <div className="mt-6 font-display text-3xl md:text-6xl font-bold leading-[1.05] tracking-tight text-obsidian dark:text-paper">
          {words.map((w, i) => (
            <Reveal key={i} delay={i * 40} className="inline-block mr-3">
              {w}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Disciplines() {
  const [active, setActive] = useState(0);
  return (
    <section className="px-6 md:px-10 py-24 border-t border-obsidian/15 dark:border-paper/10 bg-paper dark:bg-obsidian transition-colors duration-500">
      <div className="flex items-baseline justify-between mb-12">
        <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter text-obsidian dark:text-paper">Disciplines</h2>
        <span className="text-[10px] uppercase tracking-widest font-bold opacity-50 text-obsidian dark:text-paper">
          Hover / Focus
        </span>
      </div>

      <div className="divide-y divide-obsidian/15 dark:divide-paper/10 border-y border-obsidian/15 dark:border-paper/10">
        {disciplines.map((d, i) => (
          <button
            key={d.n}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="group w-full text-left py-8 md:py-10 flex items-center gap-6 md:gap-12 transition-colors duration-500"
            data-cursor={d.label}
          >
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-50 tabular-nums w-8 text-obsidian dark:text-paper">
              {d.n}
            </span>
            <span
              className={`font-display text-3xl md:text-6xl font-bold tracking-tighter transition-all duration-500 ${
                active === i ? "text-cobalt translate-x-2" : "text-obsidian dark:text-paper"
              }`}
              style={{
                textShadow: active === i
                  ? "0 0 20px rgba(46,91,255,0.6), 0 0 50px rgba(46,91,255,0.3)"
                  : "none",
              }}
            >
              {d.label}
            </span>
            <span
              className={`hidden md:block ml-auto max-w-md text-sm transition-opacity duration-500 ${
                active === i ? "opacity-100 text-obsidian/60 dark:text-paper/50" : "opacity-0"
              }`}
            >
              {d.copy}
            </span>
            <span
              className={`shrink-0 text-2xl transition-transform duration-500 ${
                active === i ? "translate-x-0 text-cobalt" : "-translate-x-2 opacity-30 text-obsidian dark:text-paper"
              }`}
            >
              →
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="bg-obsidian dark:bg-[#0a0a1a] text-paper px-6 md:px-10 py-16 grid grid-cols-3 md:grid-cols-3 gap-8 transition-colors duration-500">
      {stats.map((s, i) => (
        <Reveal key={s.v} delay={i * 80}>
          <div>
            <div className="font-display text-5xl md:text-7xl font-bold tracking-tighter text-cobalt">
              {s.k}
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-widest font-bold opacity-60">
              {s.v}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function CTA() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32 border-t border-obsidian/15 dark:border-paper/10 bg-paper dark:bg-obsidian transition-colors duration-500">
      <Reveal>
        <p className="font-display text-4xl md:text-7xl font-bold tracking-tighter max-w-5xl text-obsidian dark:text-paper">
          Have a project that deserves care?{" "}
          <Link
            to="/contact"
            className="text-cobalt underline decoration-2 underline-offset-8 hover:opacity-80"
            style={{
              transition: "text-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.textShadow = "0 0 20px rgba(46,91,255,0.6), 0 0 50px rgba(46,91,255,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.textShadow = "none";
            }}
            data-cursor="Say hi"
          >
            Let&apos;s talk →
          </Link>
        </p>
      </Reveal>
    </section>
  );
}

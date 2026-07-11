import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "../components/Reveal";
import vastramiImg from "../assets/vastrami.png";
import logiclensImg from "../assets/logiclens.png";
import publicshelfImg from "../assets/publicshelf.jpg";
import healthprofilingImg from "../assets/healthprofiling.png";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Jayavardhan Reddy Munagala" },
      { name: "description", content: "Selected projects across interface, identity, and data systems — a working archive of recently completed projects." },
      { property: "og:title", content: "Work — Jayavardhan Reddy Munagala" },
      { property: "og:description", content: "Selected projects across interface, identity, and data systems." },
    ],
  }),
  component: WorkPage,
});

const projects = [
  {
    id: "01",
    year: "2024",
    client: "VASTRAMI",
    category: "E-commerce / Artistic UI/UX",
    tags: ["UI/UX", "Figma", "Design"],
    image: vastramiImg,
    alt: "Vastrami Saree Brand Website Design Mockup",
    copy: "A premium fashion and artistic e-commerce web concept inspired by traditional Indian aesthetics combined with clean modern layouts and high-fidelity Figma prototypes.",
  },
  {
    id: "02",
    year: "2025",
    client: "LOGIC LENS",
    category: "AI Simulation Dashboard",
    tags: ["Dashboard", "AI/ML", "UI System"],
    image: logiclensImg,
    alt: "Logic Lens AI Simulation Dashboard Curation",
    copy: "An AI-powered simulation dashboard featuring modern analytics visualization, interactive widgets, accessibility, and data-driven interface components.",
  },
  {
    id: "03",
    year: "2025",
    client: "PUBLICSHELF",
    category: "Book Marketplace / Interface",
    tags: ["UI/UX", "Marketplace", "Topography"],
    image: publicshelfImg,
    alt: "PublicShelf Book Marketplace Page",
    copy: "A comprehensive digital marketplace and search portal designed for readers, publishers, and book sellers, featuring a structured topography layout.",
  },
  {
    id: "04",
    year: "2024",
    client: "HEALTH RISK PROFILING",
    category: "Machine Learning / Analytics",
    tags: ["Frontend", "ML Analytics", "Interactive"],
    image: healthprofilingImg,
    alt: "Predictive Modeling Health Dashboard screenshot",
    copy: "A machine learning-based health risk prediction system analyzing smoking behavior, featuring an interactive frontend visualizing predictive health patterns and insights.",
  },
];

function WorkPage() {
  return (
    <>
      <header className="px-6 md:px-10 pt-8 pb-16 md:pb-24 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-8">
          <Reveal>
            <span className="text-[10px] uppercase tracking-widest font-bold text-cobalt">Archive · 2019 → 2024</span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 font-display font-bold text-[clamp(3rem,12vw,9rem)] leading-[0.9] tracking-tighter uppercase">
              Selected
              <br />
              <span className="text-cobalt">Work.</span>
            </h1>
          </Reveal>
        </div>
        <div className="md:col-span-4 md:pt-24">
          <Reveal delay={200}>
            <p className="text-obsidian/70 leading-relaxed">
              A working archive of projects across product, identity and editorial surfaces. Case studies available on request.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-t border-obsidian/15">
        <div className="hidden md:grid grid-cols-12 gap-6 px-10 py-4 border-b border-obsidian/15 text-[10px] uppercase tracking-widest font-bold opacity-50">
          <span className="col-span-1">Idx</span>
          <span className="col-span-1">Yr</span>
          <span className="col-span-4">Client</span>
          <span className="col-span-4">Discipline</span>
          <span className="col-span-2 text-right">Preview</span>
        </div>

        {projects.map((p, i) => (
          <ProjectRow key={p.id} p={p} index={i} />
        ))}
      </section>

      <section className="px-6 md:px-10 py-24 text-center border-t border-obsidian/15">
        <Reveal>
          <p className="font-display text-3xl md:text-5xl font-bold tracking-tighter max-w-3xl mx-auto">
            More case studies available on request.
          </p>
        </Reveal>
      </section>
    </>
  );
}

function ProjectRow({ p, index }: { p: (typeof projects)[number]; index: number }) {
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      className="group relative border-b border-obsidian/15 cursor-pointer"
      data-cursor="View"
    >
      <div className="grid grid-cols-12 gap-6 px-6 md:px-10 py-8 md:py-10 items-center">
        <span className="col-span-2 md:col-span-1 text-[10px] font-bold tabular-nums opacity-50">{p.id}</span>
        <span className="hidden md:block md:col-span-1 text-[10px] font-bold tabular-nums opacity-50">{p.year}</span>
        <div className="col-span-10 md:col-span-4">
          <h2
            className={`font-display text-3xl md:text-5xl font-bold tracking-tighter transition-all duration-500 ${
              hover ? "text-cobalt translate-x-3" : ""
            }`}
          >
            {p.client}
          </h2>
          <p className="md:hidden text-xs mt-1 opacity-60">{p.category}</p>
        </div>
        <span className="hidden md:block md:col-span-4 text-sm opacity-70">{p.category}</span>
        <div className="hidden md:flex md:col-span-2 justify-end gap-2 flex-wrap">
          {p.tags.slice(0, 2).map((t) => (
            <span key={t} className="text-[9px] uppercase tracking-widest font-bold px-2 py-1 border border-obsidian/20 rounded-full">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Mobile preview */}
      <div className="md:hidden px-6 pb-8">
        <img src={p.image} alt={p.alt} className="w-full aspect-[4/5] object-cover" loading="lazy" />
        <p className="mt-4 text-sm text-obsidian/70">{p.copy}</p>
      </div>

      {/* Desktop floating preview */}
      <div
        className="pointer-events-none fixed z-30 hidden md:block transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          transform: `translate(-50%, -110%) rotate(${index % 2 === 0 ? -4 : 4}deg)`,
          opacity: hover ? 1 : 0,
        }}
      >
        <img
          src={p.image}
          alt=""
          className="w-64 aspect-[4/5] object-cover shadow-2xl"
          loading="lazy"
        />
      </div>
    </article>
  );
}
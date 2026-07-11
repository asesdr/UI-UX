import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Jayavardhan Reddy Munagala" },
      { name: "description", content: "About Jayavardhan Reddy Munagala — UI/UX Designer and AI & Data Science student." },
      { property: "og:title", content: "About — Jayavardhan Reddy Munagala" },
      { property: "og:description", content: "UI/UX Designer and AI & Data Science student." },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2023", event: "B.Tech AI & Data Science · Amrita Vishwa Vidyapeetham", meta: "Now" },
  { year: "2024", event: "Freelance UI/UX & Graphic Designer", meta: "2 yrs" },
  { year: "2021", event: "Narayana Junior College · Hyderabad", meta: "2 yrs" },
  { year: "2020", event: "Narayana Educational Institute", meta: "1 yr" },
];

const certifications = [
  {
    year: "2026",
    name: "Introduction to Figma",
    issuer: "Simplilearn",
    description: "UI/UX fundamentals, Figma interface design, wireframing, prototyping, and design components.",
  },
  {
    year: "2025",
    name: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    description: "Cloud computing concepts, AWS core services, security, architecture, and deployment.",
  },
  {
    year: "2025",
    name: "Generative AI Workshop",
    issuer: "NxtWave",
    description: "Generative AI models, workflows, and practical implementation for intelligent applications.",
  },
];

const skills = [
  ["Design", ["Interface & Product", "Dashboard Design", "Interaction Design", "Layout & Visual Hierarchy"]],
  ["AI & Tech", ["Machine Learning", "Predictive Modeling", "Generative AI Models", "Data Analysis"]],
  ["Tools", ["Figma · Canva", "After Effects · VS Code", "HTML · CSS", "JavaScript"]],
  ["Credentials", ["Figma Cert — Simplilearn", "AWS Academy Foundations", "NxtWave AI Workshop", "Generative AI Building"]],
] as const;

function AboutPage() {
  return (
    <>
      <section className="px-6 md:px-10 pt-8 pb-24 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7">
          <Reveal>
            <span className="text-[10px] uppercase tracking-widest font-bold text-cobalt">About — File 002</span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 font-display font-bold text-[clamp(2.5rem,10vw,8rem)] leading-[0.9] tracking-tighter">
              A designer who
              <br />
              treats interfaces
              <br />
              like <em className="text-cobalt not-italic">systems.</em>
            </h1>
          </Reveal>
        </div>
        <aside className="md:col-span-4 md:col-start-9 md:pt-24 space-y-6 text-obsidian/70 leading-relaxed">
          <Reveal delay={200}>
            <p>
              Hi, I&apos;m Jayavardhan. I&apos;m a UI/UX Designer and AI & Data Science student at Amrita Vishwa Vidyapeetham. I blend creative design thinking with technical backend logic to build intuitive, user-centered digital solutions.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p>
              I believe interfaces should be highly usable, data should be visual, and the intersection of artificial intelligence and design is the future.
            </p>
          </Reveal>
        </aside>
      </section>

      {/* Timeline */}
      <section className="border-t border-obsidian/15 px-6 md:px-10 py-24">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter">Trajectory</h2>
          <span className="text-[10px] uppercase tracking-widest font-bold opacity-50">2014 → Now</span>
        </div>
        <ol className="divide-y divide-obsidian/15 border-y border-obsidian/15">
          {timeline.map((t, i) => (
            <li key={t.year} className="group grid grid-cols-12 gap-4 items-center py-6 md:py-8 hover:bg-obsidian/[0.03] transition-colors">
              <span className="col-span-2 md:col-span-1 font-display text-xl md:text-2xl font-bold tabular-nums">{t.year}</span>
              <span className="col-span-10 md:col-span-8 text-lg md:text-2xl font-display tracking-tight group-hover:text-cobalt transition-colors">
                {t.event}
              </span>
              <span className="hidden md:block md:col-span-3 text-right text-[10px] uppercase tracking-widest font-bold opacity-50">
                {t.meta}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Certifications */}
      <section className="border-t border-obsidian/15 px-6 md:px-10 py-24">
        <div className="flex items-baseline justify-between mb-12">
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter">Certifications</h2>
          <span className="text-[10px] uppercase tracking-widest font-bold opacity-50">Credentials</span>
        </div>
        <ol className="divide-y divide-obsidian/15 border-y border-obsidian/15">
          {certifications.map((c) => (
            <li key={c.name} className="group grid grid-cols-12 gap-4 items-start py-6 md:py-8 hover:bg-obsidian/[0.03] transition-colors">
              <span className="col-span-2 md:col-span-1 font-display text-xl md:text-2xl font-bold tabular-nums pt-1">{c.year}</span>
              <div className="col-span-10 md:col-span-8 pr-4">
                <span className="block text-lg md:text-2xl font-display tracking-tight group-hover:text-cobalt transition-colors font-bold">
                  {c.name}
                </span>
                <span className="block text-sm text-obsidian/60 mt-1 font-sans leading-relaxed">
                  {c.description}
                </span>
              </div>
              <span className="hidden md:block md:col-span-3 text-right text-[10px] uppercase tracking-widest font-bold opacity-50 pt-1">
                {c.issuer}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section className="border-t border-obsidian/15 px-6 md:px-10 py-24">
        <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-12">Practice</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {skills.map(([group, items]) => (
            <Reveal key={group}>
              <div className="border-t border-obsidian pt-4">
                <h3 className="text-[10px] uppercase tracking-widest font-bold mb-4">{group}</h3>
                <ul className="space-y-2 text-obsidian/70">
                  {items.map((s) => (
                    <li key={s} className="hover:text-cobalt transition-colors cursor-default" data-cursor="—">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-obsidian text-paper px-6 md:px-10 py-24">
        <Reveal>
          <p className="font-display text-3xl md:text-5xl font-bold tracking-tight max-w-4xl">
            &ldquo;Jayavardhan&apos;s layouts bring a clean, structured visual order that makes complex digital products feel intuitive.&rdquo;
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-8 text-[10px] uppercase tracking-widest font-bold opacity-60">
            — Organizer, Dastaan Tech Fest
          </p>
        </Reveal>
      </section>
    </>
  );
}
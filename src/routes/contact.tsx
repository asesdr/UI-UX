import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Jayavardhan Reddy Munagala" },
      { name: "description", content: "Start a project with Jayavardhan Reddy Munagala — custom UI/UX design and AI dashboard integrations." },
      { property: "og:title", content: "Contact — Jayavardhan Reddy Munagala" },
      { property: "og:description", content: "Start a project with Jayavardhan Reddy Munagala." },
    ],
  }),
  component: ContactPage,
});

const services = ["UI/UX", "Dashboard Design", "Branding", "AI Integration", "Web Dev", "Other"];
const budgets = ["< ₹50K", "₹50K – 1.5L", "₹1.5L – 3L", "₹3L+"];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jayavardhan-reddy-munagala-850a7a304/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/asesdr",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

// ─── Replace this with your key from https://web3forms.com ───────────────────
// 1. Go to web3forms.com
// 2. Enter jayyyy702@gmail.com
// 3. Click "Create Access Key" — paste the key below
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY ?? "YOUR_KEY_HERE";
// ─────────────────────────────────────────────────────────────────────────────

type Status = "idle" | "sending" | "sent" | "error";

function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    setErrorMsg("");

    const data = new FormData(formRef.current);
    // Inject pill-selected values
    data.set("service", service ?? "Not specified");
    data.set("budget", budget ?? "Not specified");
    data.set("access_key", WEB3FORMS_ACCESS_KEY);

    // Build a clean subject line
    const name = data.get("from_name") as string;
    data.set("subject", `New portfolio contact from ${name} — ${service ?? "General"}`);

    // Richer email body passed as a "message" field (Web3Forms reads this)
    const rawMessage = data.get("message") as string;
    data.set(
      "message",
      `Name: ${name}
Email: ${data.get("reply_to")}
Service: ${service ?? "Not specified"}
Budget: ${budget ?? "Not specified"}

Project details:
${rawMessage}`
    );

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
      } else {
        throw new Error(json.message ?? "Unknown error");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      console.error(err);
      setErrorMsg(`Failed to send: ${msg}. Email me directly at jayyyy702@gmail.com`);
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setService(null);
    setBudget(null);
    setErrorMsg("");
    formRef.current?.reset();
  };

  return (
    <div className="min-h-screen bg-paper dark:bg-obsidian text-obsidian dark:text-paper transition-colors duration-500">

      {/* ── Hero header ── */}
      <section className="px-6 md:px-10 pt-8 pb-0 relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] opacity-20 dark:opacity-10"
          style={{ background: "radial-gradient(circle at 70% 30%, #2e5bff 0%, transparent 65%)", filter: "blur(80px)" }}
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0">
          <div className="md:col-span-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-cobalt">
                <span className="size-1.5 rounded-full bg-cobalt animate-pulse" />
                Contact — File 003
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 font-display font-bold text-[clamp(3.5rem,13vw,10rem)] leading-[0.85] tracking-tighter uppercase text-obsidian dark:text-paper">
                Let&apos;s
                <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1.5px var(--color-cobalt)" }}>
                  build.
                </span>
              </h1>
            </Reveal>
          </div>

          <aside className="md:col-span-4 md:col-start-9 md:pt-28 flex flex-col gap-0">
            {[
              { label: "Email", value: "jayyyy702@gmail.com", href: "mailto:jayyyy702@gmail.com" },
              { label: "Studio", value: "Bengaluru, India" },
              { label: "Response", value: "Within 24h" },
              { label: "Status", value: "Open to work", dot: true },
            ].map((row, i) => (
              <Reveal key={row.label} delay={200 + i * 60}>
                <div className="flex justify-between items-center border-b border-obsidian/10 dark:border-paper/10 py-3 text-[10px] uppercase tracking-widest font-bold">
                  <span className="opacity-40">{row.label}</span>
                  {row.href ? (
                    <a href={row.href} className="hover:text-cobalt transition-colors">{row.value}</a>
                  ) : (
                    <span className="flex items-center gap-2">
                      {row.dot && <span className="size-1.5 rounded-full bg-cobalt animate-pulse" />}
                      {row.value}
                    </span>
                  )}
                </div>
              </Reveal>
            ))}

            <Reveal delay={440}>
              <div className="flex items-center gap-4 pt-6">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex items-center justify-center w-9 h-9 border border-obsidian/20 dark:border-paper/20 rounded-full text-obsidian dark:text-paper hover:border-cobalt hover:text-cobalt transition-all duration-300 hover:scale-110"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* ── Form / State ── */}
      <section className="px-6 md:px-10 pt-12 pb-24 border-t border-obsidian/10 dark:border-paper/10 mt-10">

        {status === "sent" ? (
          <Reveal>
            <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-6">
              <div
                className="size-20 border border-cobalt rounded-full flex items-center justify-center text-cobalt text-4xl"
                style={{ boxShadow: "0 0 24px rgba(46,91,255,0.3)" }}
              >✓</div>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter text-obsidian dark:text-paper">
                Message received.
              </h2>
              <p className="text-obsidian/50 dark:text-paper/50 max-w-md text-sm leading-relaxed">
                Thanks — I&apos;ll reply to <span className="text-cobalt">{formRef.current?.reply_to?.value ?? "your email"}</span> within 24 hours.
              </p>
              <button onClick={reset} className="mt-4 text-[10px] uppercase tracking-widest font-bold text-cobalt underline underline-offset-4 hover:opacity-70 transition-opacity">
                Send another →
              </button>
            </div>
          </Reveal>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 max-w-5xl">

            {/* Hidden fields filled before submit */}
            <input type="hidden" name="access_key" />
            <input type="hidden" name="service" />
            <input type="hidden" name="budget" />
            <input type="hidden" name="subject" />
            {/* Botcheck — keeps spam out */}
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

            <Field label="01 — Your name" name="from_name" placeholder="Jane Miró" required />
            <Field label="02 — Your email" name="reply_to" type="email" placeholder="you@studio.com" required />

            <div className="md:col-span-2">
              <Label>03 — I&apos;m interested in</Label>
              <div className="flex flex-wrap gap-3">
                {services.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setService(s)}
                    className={`px-4 py-2 border text-[10px] uppercase tracking-widest font-bold transition-all duration-200 ${
                      service === s
                        ? "bg-cobalt text-paper border-cobalt shadow-[0_0_20px_rgba(46,91,255,0.4)]"
                        : "border-obsidian/20 dark:border-paper/20 text-obsidian dark:text-paper hover:border-cobalt"
                    }`}
                  >{s}</button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <Label>04 — Budget range</Label>
              <div className="flex flex-wrap gap-3">
                {budgets.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`px-4 py-2 border text-[10px] uppercase tracking-widest font-bold transition-all duration-200 ${
                      budget === b
                        ? "bg-cobalt text-paper border-cobalt shadow-[0_0_20px_rgba(46,91,255,0.4)]"
                        : "border-obsidian/20 dark:border-paper/20 text-obsidian dark:text-paper hover:border-cobalt"
                    }`}
                  >{b}</button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <Label>05 — Tell me about the project</Label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Goals, timeline, tech stack — the more detail, the better."
                className="w-full bg-transparent border-b border-obsidian/20 dark:border-paper/20 focus:border-cobalt focus:outline-none py-3 text-lg font-display placeholder:text-obsidian/25 dark:placeholder:text-paper/25 text-obsidian dark:text-paper resize-none transition-colors"
              />
            </div>

            {status === "error" && errorMsg && (
              <div className="md:col-span-2 px-4 py-3 border border-red-400/40 bg-red-400/10 text-red-400 text-[11px] uppercase tracking-widest font-bold">
                {errorMsg}
              </div>
            )}

            <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 max-w-xs">
                By sending, you agree to be contacted at the email above.
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-3 bg-obsidian dark:bg-cobalt text-paper px-8 py-5 text-[10px] uppercase tracking-widest font-bold hover:bg-cobalt dark:hover:bg-paper dark:hover:text-obsidian transition-all duration-300 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                onMouseEnter={(e) => { if (status !== "sending") (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(46,91,255,0.5)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
              >
                {status === "sending" ? (
                  <><span className="size-3 rounded-full border-2 border-paper border-t-transparent animate-spin" />Sending…</>
                ) : (
                  <>Transmit <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></>
                )}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[10px] uppercase tracking-widest font-bold text-obsidian/40 dark:text-paper/40 mb-4">
      {children}
    </span>
  );
}

function Field({ label, name, type = "text", placeholder, required }: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-obsidian/20 dark:border-paper/20 focus:border-cobalt focus:outline-none py-3 text-lg font-display placeholder:text-obsidian/25 dark:placeholder:text-paper/25 text-obsidian dark:text-paper transition-colors duration-200"
      />
    </label>
  );
}
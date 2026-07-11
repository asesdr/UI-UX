import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Loader } from "./Loader";
import { Cursor } from "./Cursor";
import { getTheme, setTheme } from "../lib/theme";

const nav = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteChrome({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem("aris-loaded")) setLoading(true);
    // Init theme from storage/preference
    const saved = getTheme();
    setDark(saved === "dark");
    setTheme(saved);
  }, []);

  const toggleDark = () => {
    const next = dark ? "light" : "dark";
    setDark(!dark);
    setTheme(next);
  };

  const [time, setTime] = useState("");
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const upd = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "America/New_York",
        }) + " NYC"
      );
    };
    upd();
    const id = setInterval(upd, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-paper text-obsidian font-body min-h-screen flex flex-col dark:bg-obsidian dark:text-paper transition-colors duration-500">
      {loading && (
        <Loader
          onDone={() => {
            sessionStorage.setItem("aris-loaded", "1");
            setLoading(false);
          }}
        />
      )}
      <Cursor />

      <header className="fixed top-0 w-full z-40 mix-blend-difference px-6 py-6 md:px-10 md:py-8 flex justify-between items-center text-paper">
        <Link to="/" className="font-display font-bold text-xl tracking-tighter" data-cursor="Home">
          JAY<span className="text-cobalt">.</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-widest">
          {nav.map((item, i) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center gap-2"
                data-cursor={item.label}
              >
                <span className="tabular-nums opacity-50">0{i + 1}</span>
                <span className={`relative ${active ? "text-cobalt" : ""}`}>
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-current transition-all duration-500 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
          <span className="tabular-nums">{time}</span>
          {/* Dark mode toggle */}
          <button
            id="dark-mode-toggle"
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="inline-flex items-center w-11 h-6 rounded-full border border-current p-[3px] transition-colors duration-300 focus:outline-none shrink-0"
            style={{ background: dark ? "rgba(46,91,255,0.4)" : "rgba(255,255,255,0.15)" }}
          >
            <span
              className="block w-[18px] h-[18px] rounded-full bg-current transition-transform duration-300 shrink-0"
              style={{ transform: dark ? "translateX(17px)" : "translateX(0)" }}
            />
          </button>
        </div>
        <MobileNav pathname={pathname} dark={dark} toggleDark={toggleDark} />
      </header>

      <main className="flex-1 pt-24">{children}</main>

      <SiteFooter />
    </div>
  );
}

function MobileNav({ pathname, dark, toggleDark }: { pathname: string; dark: boolean; toggleDark: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden flex items-center gap-4">
      {/* Mobile dark toggle */}
      <button
        onClick={toggleDark}
        aria-label="Toggle dark mode"
        className="text-[10px] font-bold uppercase tracking-widest"
      >
        {dark ? "☀" : "◑"}
      </button>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        className="text-[10px] font-bold uppercase tracking-widest"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <div className="fixed inset-0 top-0 bg-obsidian text-paper flex flex-col p-6 pt-24 gap-6 mix-blend-normal">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-[10px] font-bold uppercase tracking-widest"
          >
            Close
          </button>
          {nav.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={`font-display text-5xl font-bold tracking-tighter ${
                pathname === item.to ? "text-cobalt" : ""
              }`}
            >
              <span className="text-xs align-top mr-3 opacity-40 tabular-nums">
                0{i + 1}
              </span>
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-obsidian text-paper px-6 md:px-10 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-[10px] uppercase tracking-widest font-bold">
        <div className="space-y-3">
          <p className="opacity-40">Studio</p>
          <p>Bengaluru, India</p>
          <p>Est. 2023</p>
        </div>
        <div className="space-y-3">
          <p className="opacity-40">Contact</p>
          <a href="mailto:jayyyy702@gmail.com" className="hover:text-cobalt">
            jayyyy702@gmail.com
          </a>
          <p>+91 8500135333</p>
        </div>
        <div className="space-y-3">
          <p className="opacity-40">Social</p>
          <a href="https://www.linkedin.com/in/jayavardhan-reddy-munagala-850a7a304/" className="hover:text-cobalt block" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/asesdr" className="hover:text-cobalt block" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <div className="space-y-3">
          <p className="opacity-40">Availability</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-cobalt ticker-dot" />
            Available for projects
          </p>
        </div>
      </div>
      <div className="mt-16 pt-6 border-t border-paper/10 flex justify-between text-[10px] uppercase tracking-widest font-bold opacity-40">
        <span>&copy; 2026 Jayavardhan Reddy Munagala</span>
      </div>
    </footer>
  );
}
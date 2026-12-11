"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { switchTheme } from "./client";

type L = { open: string; hint: string; placeholder: string; empty: string; go: string; actions: string; top: string; theme: string; lang: string; copyEmail: string; copied: string; cv: string; github: string; linkedin: string };
type Item = { id: string; label: string; group: "go" | "actions"; run: () => void };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function CommandPalette({ labels: L, nav, email, cv, github, linkedin, otherPath }: { labels: L; nav: [string, string][]; email: string; cv: string | null; github: string; linkedin: string; otherPath: string }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [msg, setMsg] = useState("");
  const prev = useRef<HTMLElement | null>(null);

  const show = () => { prev.current = document.activeElement as HTMLElement; setOpen(true); };
  const close = () => { setOpen(false); prev.current?.focus(); };
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => { if (!o) prev.current = document.activeElement as HTMLElement; return !o; });
      }
    };
    addEventListener("keydown", h);
    return () => removeEventListener("keydown", h);
  }, []);
  useEffect(() => { if (!open) { setQ(""); setActive(0); setMsg(""); } }, [open]);

  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ext = (url: string) => () => { window.open(url, "_blank", "noopener"); close(); };
  const items: Item[] = [
    ...[["inicio", L.top] as [string, string], ...nav.map(([label, id]) => [id, label] as [string, string])].map(([id, label]): Item => ({
      id: `go-${id}`, label, group: "go", run: () => { close(); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }), 50); },
    })),
    { id: "theme", label: L.theme, group: "actions", run: () => { close(); switchTheme({ x: innerWidth / 2, y: innerHeight / 2 }); } },
    { id: "lang", label: L.lang, group: "actions", run: () => window.location.assign(otherPath) },
    { id: "email", label: L.copyEmail, group: "actions", run: async () => { try { await navigator.clipboard.writeText(atob(email)); setMsg(L.copied); setTimeout(close, 900); } catch {} } },
    ...(cv ? [{ id: "cv", label: L.cv, group: "actions" as const, run: () => { const a = document.createElement("a"); a.href = cv; a.download = ""; a.click(); close(); } }] : []),
    { id: "github", label: L.github, group: "actions", run: ext(github) },
    { id: "linkedin", label: L.linkedin, group: "actions", run: ext(linkedin) },
  ];
  const shown = items.filter((i) => norm(i.label).includes(norm(q)));
  const idx = Math.max(0, Math.min(active, shown.length - 1));

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((idx + 1) % Math.max(shown.length, 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((idx - 1 + shown.length) % Math.max(shown.length, 1)); }
    else if (e.key === "Enter") { e.preventDefault(); shown[idx]?.run(); }
    else if (e.key === "Tab") e.preventDefault();
  };

  return (
    <MotionConfig reducedMotion="user">
      <button onClick={show} aria-label={L.open} aria-haspopup="dialog" className="chip inline-flex h-9 items-center gap-2 px-3 text-sm text-muted">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 21l-4.3-4.3M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" /></svg>
        <span className="hidden text-xs md:inline">Ctrl K</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div key="palette" className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
            <motion.div role="dialog" aria-modal="true" aria-label={L.open} initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.97 }} transition={{ duration: 0.18 }} onKeyDown={onKey} className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl">
              <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setActive(0); }} placeholder={L.placeholder} aria-label={L.placeholder} role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={shown[idx] ? `cmd-${shown[idx].id}` : undefined} className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none" />
              <ul id="cmd-list" role="listbox" className="max-h-72 overflow-auto p-2">
                {shown.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">{L.empty}</li>}
                {(["go", "actions"] as const).map((g) => {
                  const list = shown.filter((i) => i.group === g);
                  return list.length ? (
                    <li key={g} role="presentation">
                      <p className="px-3 pb-1 pt-2 text-xs font-medium text-muted">{L[g]}</p>
                      <ul role="group">
                        {list.map((it) => (
                          <li key={it.id} id={`cmd-${it.id}`} role="option" aria-selected={shown[idx] === it} onMouseEnter={() => setActive(shown.indexOf(it))} onClick={() => it.run()} className={`cursor-pointer rounded-lg px-3 py-2 text-sm ${shown[idx] === it ? "bg-surface text-accent" : ""}`}>{it.label}</li>
                        ))}
                      </ul>
                    </li>
                  ) : null;
                })}
              </ul>
              <p className="border-t border-line px-5 py-2 text-xs text-muted" aria-live="polite">{msg || L.hint}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

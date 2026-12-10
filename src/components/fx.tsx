"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export function Typewriter({ text, delay = 0, speed = 60, cursor = "always" }: { text: string; delay?: number; speed?: number; cursor?: "always" | "typing" | "none" }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      id = setInterval(() => { i++; setN(i); if (i >= text.length && id) clearInterval(id); }, speed);
    }, delay);
    return () => { clearTimeout(start); if (id) clearInterval(id); };
  }, [text, delay, speed]);
  const done = n >= text.length;
  const showCursor = cursor === "always" || (cursor === "typing" && !done);
  return (
    <span aria-label={text.replace("\n", " ")}>
      <span aria-hidden="true">
        {text.slice(0, n)}
        {showCursor && <span className="cursor" />}
        <span className="opacity-0">{text.slice(n)}</span>
      </span>
    </span>
  );
}

type Details = { role: string; points: string[] };

export function ProjectCard({ details, labels, children }: { details?: Details; labels: { open: string; close: string; mine: string; includes: string }; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <article className={`rounded-2xl border p-6 transition-all duration-300 md:p-8 ${open ? "border-accent bg-surface shadow-[0_0_40px_-12px_var(--accent)]" : "border-line"}`}>
        {children}
        {details && (
          <>
            <button onClick={() => setOpen(!open)} aria-expanded={open} className="chip mt-6 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium">
              {open ? labels.close : labels.open}
              <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div key="detail" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: "easeOut" }} className="overflow-hidden">
                  <div className="mt-6 grid gap-6 border-t border-line pt-6 md:grid-cols-2 md:gap-12">
                    <div><h4 className="font-bold">{labels.mine}</h4><p className="mt-2 leading-relaxed text-muted">{details.role}</p></div>
                    <div><h4 className="font-bold">{labels.includes}</h4>
                      <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">{details.points.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </article>
    </MotionConfig>
  );
}

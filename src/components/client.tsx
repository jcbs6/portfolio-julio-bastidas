"use client";
import { useEffect, useRef, useState } from "react";
import { SunIcon, MoonIcon } from "./icons";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

type VT = Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
export function switchTheme(origin: { x: number; y: number }) {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  const doc = document as VT;
  if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(); return; }
  const { x, y } = origin;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  doc.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

export function ThemeToggle({ label }: { label: string }) {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    switchTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <button onClick={toggle} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-all hover:rotate-12 hover:border-accent hover:text-accent active:scale-90" aria-label={label}>
      <SunIcon /><MoonIcon />
    </button>
  );
}

export function Nav({ items }: { items: [string, string][] }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = items.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <ul className="hidden gap-6 text-sm md:flex">
      {items.map(([t, id]) => (
        <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}
          className={`border-b-2 pb-1 transition-colors ${active === id ? "border-accent text-accent" : "border-transparent text-muted hover:text-fg"}`}>{t}</a></li>
      ))}
    </ul>
  );
}

export function ContactEmail({ data, labels }: { data: string; labels: { show: string; copy: string; copied: string } }) {
  const [email, setEmail] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const copy = async () => {
    if (!email) return;
    try { await navigator.clipboard.writeText(email); setDone(true); setTimeout(() => setDone(false), 2000); } catch {}
  };
  if (!email) return <button onClick={() => setEmail(atob(data))} className="chip px-4 py-2 text-sm font-medium">{labels.show}</button>;
  return (
    <>
      <a className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent" href={`mailto:${email}`}>{email}</a>
      <button onClick={copy} className="chip px-4 py-2 text-sm font-medium" aria-live="polite">{done ? labels.copied : labels.copy}</button>
    </>
  );
}

export function HeroIntro({ children }: { children: React.ReactNode[] }) {
  return (
    <MotionConfig reducedMotion="user">
      {children.map((c, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}>
          {c}
        </motion.div>
      ))}
    </MotionConfig>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.65, delay, ease: "easeOut" }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function Hover({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} whileHover={{ y: -8, rotate: -1.2, scale: 1.02 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-accent" aria-hidden="true" />;
}

export function Carousel({ images, name, labels }: { images: string[]; name: string; labels: { group: string; prev: string; next: string; alt: string; of: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (d: number) => { const el = ref.current; if (el) el.scrollBy({ left: d * el.clientWidth, behavior: "smooth" }); };
  const onScroll = () => { const el = ref.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)); };
  const arrow = "absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg/85 backdrop-blur transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_14px_-2px_var(--accent)] disabled:pointer-events-none disabled:opacity-0";
  const chevron = (d: string) => (<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={d} /></svg>);
  return (
    <div className="relative">
      <div ref={ref} onScroll={onScroll} role="group" aria-label={`${labels.group} ${name}`} tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((src, k) => (
          <img key={src} src={src} alt={`${labels.alt} ${k + 1} ${labels.of} ${name}`} loading="lazy" className="aspect-[4/3] w-full shrink-0 snap-center object-cover" />
        ))}
      </div>
      {images.length > 1 && (
        <>
          <button className={`${arrow} left-3`} onClick={() => go(-1)} disabled={i === 0} aria-label={labels.prev}>{chevron("M15 5l-7 7 7 7")}</button>
          <button className={`${arrow} right-3`} onClick={() => go(1)} disabled={i === images.length - 1} aria-label={labels.next}>{chevron("M9 5l7 7-7 7")}</button>
          <p className="absolute bottom-3 right-3 rounded-full bg-bg/85 px-2.5 py-0.5 text-xs text-muted" aria-live="polite">{i + 1} / {images.length}</p>
        </>
      )}
    </div>
  );
}

export function LangAttr({ lang }: { lang: string }) {
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return null;
}
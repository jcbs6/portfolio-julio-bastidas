import * as si from "simple-icons";

const list: [string, string][] = [["React", "siReact"], ["Angular", "siAngular"], ["TypeScript", "siTypescript"], ["JavaScript", "siJavascript"], ["Node.js", "siNodedotjs"], ["Python", "siPython"], ["FastAPI", "siFastapi"], ["PHP", "siPhp"], ["MySQL", "siMysql"], ["MongoDB", "siMongodb"], ["PostgreSQL", "siPostgresql"], ["Docker", "siDocker"], ["Git", "siGit"], ["GitHub", "siGithub"], ["Linux", "siLinux"], ["Next.js", "siNextdotjs"], ["Tailwind CSS", "siTailwindcss"], ["Supabase", "siSupabase"], ["Expo", "siExpo"], ["Vercel", "siVercel"], ["Bootstrap", "siBootstrap"], ["HTML", "siHtml5"]];
type Item = { name: string; path: string };
const lib = si as unknown as Record<string, { path: string } | undefined>;
const items: Item[] = list.flatMap(([name, key]) => (lib[key] ? [{ name, path: lib[key]!.path }] : []));

function Row({ row, reverse }: { row: Item[]; reverse?: boolean }) {
  const loop = [...row, ...row];
  return (
    <div className="marquee overflow-hidden">
      <ul className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {loop.map((it, i) => (
          <li key={i} className="flex shrink-0 items-center gap-3 px-6 py-2 text-muted transition-colors hover:text-accent">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor"><path d={it.path} /></svg>
            <span className="text-sm font-medium">{it.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TechMarquee() {
  const half = Math.ceil(items.length / 2);
  return (
    <div aria-hidden="true" className="space-y-3">
      <Row row={items.slice(0, half)} />
      <Row row={items.slice(half)} reverse />
    </div>
  );
}

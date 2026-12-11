import Link from "next/link";
import { projects, experience, skills, contact, photo, details, type Project } from "@/data/content";
import { ui, enExperience, enProject, type Lang } from "@/data/i18n";
import { ThemeToggle, ContactEmail, HeroIntro, Nav, Reveal, Progress, Carousel, LangAttr } from "@/components/client";
import { CommandPalette } from "@/components/palette";
import { ProjectCard, Typewriter } from "@/components/fx";
import { TechMarquee } from "@/components/marquee";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

const link = "underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";
const social = "chip inline-flex items-center gap-2 px-4 py-2 text-sm font-medium";
const ids = ["proyectos", "experiencia", "tecnologias", "contacto"];

function Section({ id, title, alt, children }: { id: string; title: string; alt?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`t-${id}`} className={`scroll-mt-14 ${alt ? "bg-surface" : ""}`}>
      <div className="mx-auto max-w-[1100px] px-6 py-20">
        <div className="mb-4 h-1 w-12 rounded bg-accent" aria-hidden="true" />
        <h2 id={`t-${id}`} className="mb-12 text-4xl font-light tracking-tight text-accent md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Cover({ p, t }: { p: Project; t: (typeof ui)["es"] }) {
  const initials = p.name.split(" ").filter((w) => w.length > 3).map((w) => w[0].toUpperCase()).join("").slice(0, 3);
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg shadow-sm">
      <div className="flex gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" />
      </div>
      {p.images?.length ? (
        <Carousel images={p.images} name={p.name} labels={t.gallery} />
      ) : (
        <div className="grid aspect-[4/3] place-items-center bg-surface" role="img" aria-label={`${t.cover} ${p.name}`}>
          <span className="text-7xl font-semibold tracking-tighter text-accent/30 md:text-8xl">{initials}</span>
        </div>
      )}
    </div>
  );
}

export function Home({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const en = lang === "en";
  const exp = en ? enExperience : experience;
  const nav = t.nav.map((label, i) => [label, ids[i]] as [string, string]);
  return (
    <>
      <LangAttr lang={t.htmlLang} />
      <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-6 py-3" aria-label="Principal">
          <a href="#inicio" className="font-semibold">Julio Bastidas</a>
          <Nav items={nav} />
          <div className="flex items-center gap-2">
            <CommandPalette labels={t.palette} nav={nav} email={contact.emailB64} cv={contact.cv} github={contact.github} linkedin={contact.linkedin} otherPath={t.otherPath} />
            <Link href={t.otherPath} hrefLang={t.other.toLowerCase()} lang={t.other.toLowerCase()} aria-label={t.otherLabel} className="chip grid h-9 place-items-center px-3 text-sm font-medium">{t.other}</Link>
            <ThemeToggle label={t.themeLabel} />
          </div>
        </nav>
        <Progress />
      </header>

      <main>
        <section id="inicio" className="mx-auto grid max-w-[1100px] items-center gap-14 px-6 py-20 md:grid-cols-[1.35fr_1fr] md:py-32">
          <div>
            <HeroIntro>{[
              <p key="a" className="font-mono text-base"><span className="text-muted">julio@portfolio:~$</span> <span className="text-accent"><Typewriter text="whoami" delay={400} speed={80} cursor="typing" /></span></p>,
              <h1 key="b" className="mt-4 whitespace-pre-line text-6xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-8xl"><Typewriter text={"Julio\nBastidas"} delay={1250} speed={70} /></h1>,
              <p key="c" className="mt-8 max-w-xl text-xl leading-relaxed"><span className="mb-2 block text-lg text-muted">{t.role}</span>{t.intro}</p>,
              <div key="d" className="mt-10 flex flex-wrap items-center gap-3">
                <a href="#proyectos" className="rounded-full bg-accent px-6 py-2.5 font-medium text-onaccent transition-opacity hover:opacity-90">{t.seeProjects}</a>
                <a href="#contacto" className="rounded-full border border-line px-6 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent">{t.contactBtn}</a>
                {contact.cv && <a href={contact.cv} download className="chip px-6 py-2.5 font-medium">{t.cv}</a>}
              </div>,
              <div key="e" className="mt-6 flex flex-wrap gap-3">
                <a className={social} href={contact.github}><GitHubIcon />GitHub</a>
                <a className={social} href={contact.linkedin}><LinkedInIcon />LinkedIn</a>
              </div>,
            ]}</HeroIntro>
          </div>
          <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border-2 border-accent" aria-hidden="true" />
            <img src={photo} alt={t.photoAlt} width={600} height={640} className="relative aspect-[15/16] w-full rounded-3xl object-cover object-top" />
          </div>
        </section>

        <Section id="sobre-mi" title={t.titles.about} alt>
          <div className="max-w-[62ch] space-y-4 text-lg leading-relaxed">
            <p>{t.about[0]}</p><p>{t.about[1]}</p><p className="text-muted">{t.about[2]}</p>
          </div>
        </Section>

        <Section id="proyectos" title={t.titles.projects}>
          <div className="space-y-8">
            {projects.map((p) => {
              const x = en ? enProject[p.name] : { period: p.period, summary: p.summary, details: details[p.name] };
              return (
                <Reveal key={p.name}>
                  <ProjectCard details={x.details} labels={t.card}>
                    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                      <Reveal className="md:order-2"><Cover p={p} t={t} /></Reveal>
                      <div>
                        <h3 className="text-xl font-bold">{p.name}</h3>
                        <p className="mt-1 text-sm text-muted">{[x.period, p.note && t.private].filter(Boolean).join(". ")}</p>
                        <p className="mt-4 text-base leading-relaxed">{x.summary}</p>
                        <p className="mt-4 flex flex-wrap gap-2">
                          {p.stack.map((s) => <span key={s} className="chip px-3 py-1 text-xs text-muted">{s}</span>)}
                        </p>
                        {p.links.length > 0 && (
                          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-medium">
                            {p.links.map((l) => <a key={l.href} className={link} href={l.href}>{l.href.includes("github.com") ? t.viewCode : t.viewSite}</a>)}
                          </p>
                        )}
                      </div>
                    </div>
                  </ProjectCard>
                </Reveal>
              );
            })}
          </div>
        </Section>

        <Section id="experiencia" title={t.titles.experience} alt>
          <div className="rounded-2xl border border-line bg-bg p-8">
            <h3 className="text-xl font-bold">{exp.role}</h3>
            <p className="mt-1 text-muted">{exp.org}, {exp.period}</p>
            <ul className="mt-5 max-w-[62ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
              {exp.points.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </Section>

        <Section id="tecnologias" title={t.titles.tech}>
          <TechMarquee />
          <div className="mt-12 space-y-8">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="mb-3 font-bold">{t.skillGroups[s.group] ?? s.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {s.items.map((i) => <li key={i} className="chip px-4 py-1.5 text-sm">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contacto" title={t.titles.contact} alt>
          <p className="max-w-xl text-2xl leading-snug">{t.contactIntro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-lg">
            <ContactEmail data={contact.emailB64} labels={t.email} />
            {contact.cv && <a href={contact.cv} download className="chip px-4 py-2 text-sm font-medium">{t.cv}</a>}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className={social} href={contact.github}><GitHubIcon />GitHub</a>
            <a className={social} href={contact.linkedin}><LinkedInIcon />LinkedIn</a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">{t.footer}</footer>
    </>
  );
}

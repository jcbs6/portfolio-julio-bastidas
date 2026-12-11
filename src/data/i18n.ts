export type Lang = "es" | "en";

const es = {
  htmlLang: "es", other: "EN", otherPath: "/en", otherLabel: "Read this site in English", themeLabel: "Cambiar entre modo claro y oscuro",
  nav: ["Proyectos", "Experiencia", "Tecnologías", "Contacto"],
  role: "Ingeniero Informático",
  intro: "Me adapto a cualquier sistema y tecnología. Hasta ahora he construido sobre todo aplicaciones web y móviles, de principio a fin, y quiero seguir aprendiendo en proyectos reales.",
  seeProjects: "Ver proyectos", contactBtn: "Contactar", cv: "Descargar CV", photoAlt: "Foto de Julio Bastidas",
  titles: { about: "Sobre mí", projects: "Proyectos", experience: "Experiencia", tech: "Tecnologías", contact: "Contacto" },
  about: ["Soy Ingeniero Informático por la Universidad de Alicante (2020 a 2026, especialidad en Sistemas de Información), con experiencia en desarrollo web y sistemas de información como Desarrollador Web en el CTAA.", "Busco incorporarme a un equipo tecnológico donde aplicar mis conocimientos, seguir creciendo profesionalmente y participar en proyectos reales.", "Idiomas: español nativo, inglés B1 e italiano A2."],
  private: "Código privado", viewSite: "Ver sitio web", viewCode: "Ver código", cover: "Portada de",
  card: { open: "Ver detalle", close: "Ocultar detalle", mine: "Mi parte", includes: "Qué incluye" },
  gallery: { group: "Capturas de", prev: "Captura anterior", next: "Captura siguiente", alt: "Captura", of: "de" },
  contactIntro: "Estoy disponible para incorporarme a un equipo tecnológico. Escríbeme.",
  email: { show: "Mostrar correo", copy: "Copiar correo", copied: "Correo copiado" },
  skillGroups: {} as Record<string, string>,
  palette: { open: "Abrir comandos", hint: "↑ ↓ para moverte, Enter para elegir, Esc para cerrar", placeholder: "Escribe un comando o busca una sección", empty: "Sin resultados", go: "Ir a", actions: "Acciones", top: "Inicio", theme: "Cambiar tema claro u oscuro", lang: "Cambiar idioma a inglés", copyEmail: "Copiar correo", copied: "Correo copiado", cv: "Descargar CV", github: "Abrir GitHub", linkedin: "Abrir LinkedIn" },
  footer: "Julio Bastidas, 2026",
};
export type UI = typeof es;

const en: UI = {
  htmlLang: "en", other: "ES", otherPath: "/", otherLabel: "Ver esta web en español", themeLabel: "Switch between light and dark mode",
  nav: ["Projects", "Experience", "Technologies", "Contact"],
  role: "Computer Engineer",
  intro: "I adapt to any system and technology. So far I have built mostly web and mobile applications, end to end, and I want to keep learning on real projects.",
  seeProjects: "View projects", contactBtn: "Get in touch", cv: "Download CV", photoAlt: "Photo of Julio Bastidas",
  titles: { about: "About me", projects: "Projects", experience: "Experience", tech: "Technologies", contact: "Contact" },
  about: ["I hold a degree in Computer Engineering from the University of Alicante (2020 to 2026, specializing in Information Systems), with experience in web development and information systems as a Web Developer at CTAA.", "I am looking to join a technology team where I can apply my skills, keep growing professionally and work on real projects.", "Languages: Spanish (native), English (B1) and Italian (A2)."],
  private: "Private code", viewSite: "View website", viewCode: "View code", cover: "Cover of",
  card: { open: "View details", close: "Hide details", mine: "My part", includes: "What it includes" },
  gallery: { group: "Screenshots of", prev: "Previous screenshot", next: "Next screenshot", alt: "Screenshot", of: "of" },
  contactIntro: "I am available to join a technology team. Write to me.",
  email: { show: "Show email", copy: "Copy email", copied: "Email copied" },
  skillGroups: { "Bases de datos y herramientas": "Databases and tools" },
  palette: { open: "Open commands", hint: "↑ ↓ to move, Enter to select, Esc to close", placeholder: "Type a command or search a section", empty: "No results", go: "Go to", actions: "Actions", top: "Top", theme: "Switch light or dark theme", lang: "Switch language to Spanish", copyEmail: "Copy email", copied: "Email copied", cv: "Download CV", github: "Open GitHub", linkedin: "Open LinkedIn" },
  footer: "Julio Bastidas, 2026",
};
export const ui: Record<Lang, UI> = { es, en };

export const enExperience = {
  role: "Web Developer", org: "Territorial College of Architects of Alicante (CTAA)", period: "2025 to 2026",
  points: ["Development and improvement of a corporate electronic office, covering backend and frontend.", "Database management, technical support and server maintenance.", "Application of software architecture, requirements engineering, usability and web accessibility.", "Teamwork under technical supervision."],
};

export const enProject: Record<string, { period?: string; summary: string; details: { role: string; points: string[] } }> = {
  "Trópico Restobar": { period: "2026", summary: "Complete website for a real restaurant, from interface design to production deployment. It presents the venue and its menu, and makes it easy to get in touch and book.", details: { role: "Interface design, development and production deployment, all on my own.", points: ["Available in Spanish, English and French.", "Menu, dish gallery and booking button.", "Reviews section showing the venue's rating."] } },
  "Sede Electrónica ECUV": { period: "2025 to 2026", summary: "Web platform that digitalizes the administrative management of the Territorial College of Architects of Alicante. Developers, technicians and college staff handle procedures, validate documents, check statuses and communicate in a fully digital flow. It was also my final degree project.", details: { role: "Backend and frontend development, databases and server maintenance at CTAA. It was also my final degree project.", points: ["User registration by user type.", "Sign-in with national ID and password recovery by email.", "Procedure management: document validation and status tracking in a digital flow."] } },
  "Apex": { period: "2026", summary: "AI personal trainer you can install on your iPhone. It brings together workouts, nutrition, hydration, supplements and Apple Watch data; it computes a recovery index and training load, generates training blocks and a daily briefing, and offers a chat with Claude as your coach. Each account keeps its data isolated with Row Level Security, and the API key never reaches the client.", details: { role: "Design and development of the app, the database with Row Level Security and the server functions.", points: ["Recovery index from HRV, resting heart rate and sleep against your 30-day average.", "4-week training blocks generated by AI.", "The coach calls Claude from an Edge Function, so the API key never reaches the phone.", "Push notifications with Web Push implemented without dependencies.", "Automated deployment: Vercel for the app and GitHub Actions for Supabase."] } },
  "Real Neverazo Manager": { period: "2026", summary: "Progressive web app, mobile-first and in Spanish, to manage the squad, matches and statistics of Real Neverazo C.F. in the Liga Vistahermosa. It includes a calendar, sign-in, and statistics for each match and the season.", details: { role: "Design and development of the application: database, authentication and screens.", points: ["Squad, matches and the 2026-2027 season calendar.", "Match call-ups with each player's attendance confirmation.", "Team and per-match statistics: results, goals and recent matches.", "League group results and an administrator profile."] } },
  "Sistema de gestión de repuestos": { summary: "Application for a service workshop handling infusion and nutrition equipment. It controls real stock, the physical location of each spare part and its traceability by device, and generates the weekly order and the stock sheet in the formats the workshop already uses.", details: { role: "Development of a custom application for the workshop.", points: ["Initial count, inbound, consumption, adjustments and returns.", "Physical location by rack, level and shelf.", "Traceability of the part fitted to each device, with serial number and model.", "Weekly order and stock sheet in the formats the workshop already uses.", "Logistics scope only: it does not integrate with medical devices or modify their software."] } },
};

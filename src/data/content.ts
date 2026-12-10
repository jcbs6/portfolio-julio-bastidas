export type Project = {
  name: string; period?: string; summary: string; stack: string[];
  links: { label: string; href: string }[]; note?: string; images?: string[];
};

export const projects: Project[] = [
  {
    name: "Trópico Restobar", period: "2026", images: ["/proyectos/tropico.jpg", "/proyectos/tropico-2.jpg", "/proyectos/tropico-3.jpg"],
    summary: "Sitio web completo de un restaurante real, desde el diseño de la interfaz hasta el despliegue en producción. Presenta el local y su propuesta gastronómica, y facilita el contacto y las reservas.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Google Places API", "Vercel"],
    links: [{ label: "Ver sitio web", href: "https://www.tropicorestobar.com" }, { label: "Ver código", href: "https://github.com/jcbs6/tropico-web-experience" }],
  },
  {
    name: "Sede Electrónica ECUV", period: "2025 a 2026", images: ["/proyectos/sede-ecuv.jpg", "/proyectos/sede-ecuv-2.jpg", "/proyectos/sede-ecuv-3.jpg"],
    summary: "Plataforma web que digitaliza la gestión administrativa del Colegio Territorial de Arquitectos de Alicante. Promotores, técnicos y personal colegial gestionan trámites, validan documentación, consultan estados y se comunican en un flujo totalmente digital. Fue también mi trabajo de fin de grado.",
    stack: ["PHP", "MySQL"], links: [{ label: "Ver sitio web", href: "https://app.ctaa.net:8888/sede-ecuv/usuarios/login" }], note: "Código privado",
  },
  {
    name: "Apex", period: "2026", images: ["/proyectos/apex.jpg", "/proyectos/apex-2.jpg", "/proyectos/apex-3.jpg"],
    summary: "Entrenador personal con IA, instalable en el iPhone. Reúne entrenamientos, nutrición, hidratación, suplementos y datos del Apple Watch; calcula un índice de recuperación y la carga de entrenamiento, genera bloques de entreno y un briefing diario, y ofrece un chat con Claude como coach. Cada cuenta tiene sus datos aislados con Row Level Security, y la clave de la API nunca llega al cliente.",
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "Edge Functions", "Claude", "Vercel", "GitHub Actions"],
    links: [{ label: "Ver sitio web", href: "https://apex-woad-seven.vercel.app/" }], note: "Código privado",
  },
  {
    name: "Real Neverazo Manager", period: "2026", images: ["/proyectos/neverazo.jpg", "/proyectos/neverazo-2.jpg", "/proyectos/neverazo-3.jpg"],
    summary: "Aplicación web progresiva, pensada para el móvil y en español, para gestionar la plantilla, los partidos y las estadísticas de Real Neverazo C.F. en la Liga Vistahermosa. Incluye calendario, inicio de sesión y estadísticas de cada partido y de la temporada.",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Supabase", "Vercel"], links: [{ label: "Ver sitio web", href: "https://real-neverazo-manager.vercel.app/" }], note: "Código privado",
  },
  {
    name: "Sistema de gestión de repuestos",
    summary: "Aplicación para un taller de servicio técnico de equipos de infusión y nutrición. Controla el stock real, la ubicación física de cada repuesto y su trazabilidad por equipo, y genera la petición semanal y la hoja de stock en los formatos que ya usa el taller.",
    stack: ["Python"], links: [], note: "Código privado",
  },
];

export const experience = {
  role: "Desarrollador Web", org: "Colegio Territorial de Arquitectos de Alicante (CTAA)", period: "2025 a 2026",
  points: [
    "Desarrollo y mejora de una sede electrónica corporativa, con backend y frontend.",
    "Gestión y manejo de bases de datos, soporte técnico y mantenimiento de servidores.",
    "Aplicación de arquitectura de software, ingeniería de requisitos, usabilidad y accesibilidad web.",
    "Trabajo en equipo con supervisión técnica.",
  ],
};

export const skills = [
  { group: "Frontend", items: ["Angular", "React", "TypeScript", "JavaScript", "Bootstrap", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Python", "FastAPI", "API REST", "PHP", "CodeIgniter"] },
  { group: "Bases de datos y herramientas", items: ["MySQL", "MongoDB", "PostgreSQL", "Laragon", "WampServer64", "Linux", "Windows", "VirtualBox", "Git y GitHub", "Docker"] },
];

export const contact = {
  emailB64: "anVsaW9iYXN0aWRhczExMDFAZ21haWwuY29t", cv: "/cv-julio-bastidas.pdf" as string | null,
  linkedin: "https://www.linkedin.com/in/julio-bastidas-2b0932330", github: "https://github.com/jcbs6",
};

export const photo = "/julio.jpg";

export const details: Record<string, { role: string; points: string[] }> = {
  "Trópico Restobar": { role: "Diseño de la interfaz, desarrollo y despliegue en producción, todo en solitario.", points: ["Disponible en español, inglés y francés.", "Carta, galería de platos y botón de reserva.", "Sección de opiniones con la valoración del local."] },
  "Sede Electrónica ECUV": { role: "Desarrollo del backend y del frontend, bases de datos y mantenimiento de servidores en el CTAA. Fue también mi trabajo de fin de grado.", points: ["Registro de usuarios según su tipo de usuario.", "Inicio de sesión con NIF y recuperación de contraseña por correo.", "Gestión de trámites: validación de documentación y consulta de estados en un flujo digital."] },
  "Apex": { role: "Diseño y desarrollo de la app, de la base de datos con Row Level Security y de las funciones de servidor.", points: ["Índice de recuperación a partir de HRV, pulso en reposo y sueño frente a tu media de 30 días.", "Bloques de entreno de 4 semanas generados por IA.", "El coach llama a Claude desde una Edge Function, así que la clave de la API nunca llega al móvil.", "Notificaciones push con Web Push implementado sin dependencias.", "Despliegue automático: Vercel para la app y GitHub Actions para Supabase."] },
  "Real Neverazo Manager": { role: "Diseño y desarrollo de la aplicación: base de datos, autenticación y pantallas.", points: ["Plantilla, partidos y calendario de la temporada 2026-2027.", "Convocatorias con confirmación de asistencia de cada jugador.", "Estadísticas del equipo y de cada partido: resultados, goles y últimos partidos.", "Resultados del grupo de la liga y perfil de administrador."] },
  "Sistema de gestión de repuestos": { role: "Desarrollo de la aplicación a medida para el taller.", points: ["Recuento inicial, entradas, consumos, ajustes y devoluciones.", "Localización física por rack, nivel y balda.", "Trazabilidad del repuesto montado en cada equipo, con n.º de serie y modelo.", "Petición semanal y hoja de stock en los formatos que ya usa el taller.", "Alcance logístico: no se integra con equipos médicos ni modifica su software."] },
};

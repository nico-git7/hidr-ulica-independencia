/**
 * Datos de la empresa. Todo lo marcado con REEMPLAZAR es un valor de ejemplo.
 * WhatsApp, Instagram y sitio se configuran por variables de entorno (ver .env.example).
 */
const digits = (v: string) => v.replace(/\D/g, "");

export const site = {
  name: "Crisani Software",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.crisanisoftware.com").replace(/\/$/, ""),
  locale: "es_AR",
  region: "Tucumán",
  country: "AR",
  description:
    "Software a medida, turnos online y páginas web para comercios, gimnasios y pymes de Tucumán. Somos tres socios y trabajamos con vos de principio a fin.",
  // REEMPLAZAR: número real de la empresa (ver .env.example).
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP ?? "5493810000000"),
  // REEMPLAZAR: usuario real de Instagram.
  instagram: (process.env.NEXT_PUBLIC_INSTAGRAM ?? "crisanisoftware").replace(/^@/, ""),
} as const;

export const whatsappUrl = (message = "Hola Crisani, quería consultarles por un proyecto.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proceso", label: "Proceso" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/nosotros", label: "Nosotros" },
] as const;

/** Equipo. REEMPLAZAR `github` con el usuario real; si queda vacío no se muestra el enlace. */
export const team = [
  { name: "Cristian", github: "" },
  { name: "Said", github: "" },
  { name: "Nico", github: "" },
] as const;

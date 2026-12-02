import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Section";
import { instagramUrl, nav, site, whatsappUrl } from "@/content/site";

export function Footer() {
  return (
    <footer data-tone="night" className="bg-night text-paper">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm text-ink-muted-dark">
              Software para comercios, gimnasios y pymes. Tres socios, en Tucumán, trabajando con vos de
              principio a fin.
            </p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-sky">Sitio</h2>
            <ul className="mt-4 space-y-1">
              {[...nav, { href: "/contacto", label: "Contacto" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-block py-1.5 text-paper hover:underline hover:underline-offset-4">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-sky">Escribinos</h2>
            <ul className="mt-4 space-y-1">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:underline hover:underline-offset-4">
                  WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:underline hover:underline-offset-4">
                  Instagram @{site.instagram}<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <Link href="/contacto#formulario" className="inline-block py-1.5 hover:underline hover:underline-offset-4">
                  Formulario de contacto
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-ink-muted-dark">Tucumán, Argentina. También trabajamos de forma remota.</p>
          </div>
        </div>

        <p className="mt-14 border-t border-paper/15 pt-6 text-sm text-ink-muted-dark">
          © {new Date().getFullYear()} {site.name}. Tucumán, Argentina.
        </p>
      </Container>
    </footer>
  );
}

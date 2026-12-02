import { Button } from "@/components/ui/Button";
import { Lead, Section } from "@/components/ui/Section";
import { instagramUrl, site, whatsappUrl } from "@/content/site";

export function ContactCta({
  title = "Contanos qué es lo que más trabajo te da hoy.",
  text = "Con una charla de unos minutos ya podemos decirte si podemos ayudarte y por dónde empezar. Sin compromiso.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <Section tone="paper" labelledBy="cta-titulo">
      <div className="max-w-3xl">
        <h2 id="cta-titulo" className="text-h2">{title}</h2>
        <Lead className="mt-5">{text}</Lead>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={whatsappUrl()} external>Escribinos por WhatsApp</Button>
          <Button href="/contacto#formulario" variant="secondary">Usar el formulario</Button>
        </div>
        <p className="mt-6 text-ink-muted">
          También en Instagram:{" "}
          <a className="link" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            @{site.instagram}<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </p>
      </div>
    </Section>
  );
}

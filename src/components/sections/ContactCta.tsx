import { Button } from "@/components/ui/Button";
import { Robot } from "@/components/ui/Robot";
import { Lead, Section } from "@/components/ui/Section";
import { instagramUrl, site, whatsappUrl } from "@/data/site";

type Props = {
  title?: string;
  text?: string;
  /** Palabra clave del mensaje, al estilo "Escribinos STOCK por mensaje directo". */
  keyword?: string;
  /** Muestra al robot de Crisani saludando junto al llamado a la acción. */
  robot?: boolean;
};

/** Cierre de página con una sola acción principal (amarilla) y una alternativa. */
export function ContactCta({
  title = "Contanos cómo trabajás hoy.",
  text = "Con una charla de unos minutos ya podemos decirte si podemos ayudarte y por dónde empezar. Sin compromiso.",
  keyword,
  robot,
}: Props) {
  return (
    <Section tone="paper" labelledBy="cta-titulo">
      <div className={robot ? "grid items-center gap-12 lg:grid-cols-12" : undefined}>
      <div className={robot ? "lg:col-span-7" : "max-w-3xl"}>
        <h2 id="cta-titulo" className="text-h2">{title}</h2>
        <Lead className="mt-5">{text}</Lead>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button
            to={whatsappUrl(keyword ? `Hola Crisani, quería consultarles por ${keyword}.` : undefined)}
            external
          >
            {keyword ? <>Escribinos <strong className="font-extrabold">{keyword}</strong> por mensaje directo</> : "Escribinos por mensaje directo"}
          </Button>
          <Button to="/contacto#formulario" variant="secondary">Usar el formulario</Button>
        </div>
        <p className="mt-6 text-ink-muted">
          También en Instagram:{" "}
          <a className="link" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            @{site.instagram}<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </p>
      </div>
      {robot && (
        <div
          data-tone="night"
          className="flex justify-center overflow-hidden rounded-3xl bg-night bg-[radial-gradient(circle_at_50%_35%,rgb(54_97_224/0.35),transparent_65%)] px-6 pb-10 pt-8 lg:col-span-5"
        >
          <Robot size={250} message="¡Hola! Soy el robot de Crisani 👋" />
        </div>
      )}
      </div>
    </Section>
  );
}

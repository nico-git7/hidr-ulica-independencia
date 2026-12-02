import { PageHeader } from "@/components/home/PageHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Mensaje enviado",
  description: "Recibimos tu mensaje.",
  path: "/contacto/enviado",
  noindex: true,
});

export default function Enviado() {
  return (
    <>
      <PageHeader eyebrow="Contacto" title="¡Recibimos tu mensaje!" lead="Te vamos a responder lo antes posible al email que dejaste." />
      <Section tone="paper" compact>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/">Volver al inicio</Button>
          <Button href="/proyectos" variant="secondary">Ver proyectos</Button>
        </div>
      </Section>
    </>
  );
}

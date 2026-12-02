import { PageHeader } from "@/components/home/PageHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { whatsappUrl } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "No pudimos enviar el mensaje",
  description: "Hubo un problema al enviar el formulario.",
  path: "/contacto/error",
  noindex: true,
});

export default function ErrorEnvio() {
  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title="No pudimos enviar tu mensaje."
        lead="Revisá que los datos estén completos e intentá de nuevo. Si el problema sigue, escribinos directamente por WhatsApp."
      />
      <Section tone="paper" compact>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contacto#formulario">Volver al formulario</Button>
          <Button href={whatsappUrl()} external variant="secondary">Escribir por WhatsApp</Button>
        </div>
      </Section>
    </>
  );
}

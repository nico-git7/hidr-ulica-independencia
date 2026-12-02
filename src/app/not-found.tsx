import { PageHeader } from "@/components/home/PageHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="Error 404" title="Esta página no existe." lead="Puede que el enlace haya cambiado o esté mal escrito." />
      <Section tone="paper" compact>
        <Button href="/">Volver al inicio</Button>
      </Section>
    </>
  );
}

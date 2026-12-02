import { ContactCta } from "@/components/home/ContactCta";
import { Hero } from "@/components/home/Hero";
import { PorQue } from "@/components/home/PorQue";
import { ProcesoResumen } from "@/components/home/ProcesoResumen";
import { ProyectosDestacados } from "@/components/home/ProyectosDestacados";
import { Resolvemos } from "@/components/home/Resolvemos";

export default function Home() {
  return (
    <>
      <Hero />
      <Resolvemos />
      <PorQue />
      <ProyectosDestacados />
      <ProcesoResumen />
      <ContactCta />
    </>
  );
}

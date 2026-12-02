import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { instagramUrl, site } from "@/content/site";

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-latin.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Software para comercios, gimnasios y pymes en Tucumán`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: "/",
    title: `${site.name} · Software para comercios, gimnasios y pymes en Tucumán`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#131a39",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "es-AR",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      description: site.description,
      areaServed: { "@type": "AdministrativeArea", name: "Tucumán, Argentina" },
      address: { "@type": "PostalAddress", addressRegion: "Tucumán", addressCountry: site.country },
      knowsAbout: ["Desarrollo de software a medida", "Sistemas de gestión", "Turnos online", "Diseño y desarrollo web"],
      sameAs: [instagramUrl],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={jakarta.variable}>
      <body>
        <a
          href="#contenido"
          className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-night px-5 py-3 font-bold text-paper focus:translate-y-0 focus-visible:outline-yellow"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={structuredData} />
      </body>
    </html>
  );
}

# Crisani Software: sitio web

Next.js 16 (App Router), TypeScript y Tailwind CSS 4. Sin dependencias extra: la tipografía (Plus Jakarta Sans) está
incluida en `src/app/fonts` y el formulario envía con la API de Resend usando `fetch`.

## Instalar y ejecutar

```bash
npm install
cp .env.example .env.local   # completá los valores
npm run dev                  # http://localhost:3000
```

En desarrollo, si no configuraste Resend, el formulario escribe el mensaje en la consola y muestra la página de éxito.

## Compilar y publicar

```bash
npm run lint    # chequeo de tipos
npm run build
npm start
```

**Vercel (recomendado):** importá el repositorio, cargá las variables de `.env.example` en *Settings → Environment
Variables* y desplegá. No requiere más configuración.

**Resend:** creá una cuenta, verificá el dominio de la empresa, generá una API key y completá `RESEND_API_KEY`,
`CONTACT_TO_EMAIL` (donde llegan las consultas) y `CONTACT_FROM_EMAIL` (remitente del dominio verificado).
En producción, sin estas variables el formulario muestra la página de error con el enlace a WhatsApp.

## Qué hay que reemplazar antes de publicar

| Qué | Dónde |
|---|---|
| Número de WhatsApp (hoy es de ejemplo) | `NEXT_PUBLIC_WHATSAPP` |
| Usuario de Instagram (hoy es de ejemplo) | `NEXT_PUBLIC_INSTAGRAM` |
| URL real del sitio | `NEXT_PUBLIC_SITE_URL` |
| Usuarios de GitHub de los tres socios (hoy no se muestran) | `team` en `src/content/site.ts` |
| Logo oficial (el actual está redibujado en SVG) | `src/components/ui/Logo.tsx`, `Arcs.tsx`, `src/app/icon.svg` |
| Descripciones de GymControl, Escape1, Infinit y Bazar (`toVerify: true`): confirmar qué hace cada uno | `src/content/projects.ts` |
| "Cómo se cobra" de cada servicio y preguntas frecuentes | `src/content/services.ts` |
| Historia del nombre "Crisani" | `src/app/nosotros/page.tsx` |
| Sistema de stock (cuando esté listo, agregarlo a `projects`) | `src/content/projects.ts` |

## Estructura

- `src/content`: textos y datos (servicios, proceso, proyectos, sitio). Cambiar contenido no requiere tocar componentes.
- `src/components/ui`: piezas base (botón, sección, arcos, logo). `layout`, `home` y `screens`: composición.
- `src/app`: rutas, metadatos, `sitemap`, `robots`, imagen Open Graph e `icon.svg`.
- `src/app/api/contacto/route.ts`: recibe el formulario (funciona sin JavaScript), valida y envía por Resend.

## Decisiones de diseño

Paleta: azul noche `#131A39`, papel `#F8F7FC`, lavanda, violeta `#5233D1` para enlaces, celeste sobre fondos oscuros;
el amarillo se usa solo en el botón principal. Todos los pares de texto cumplen WCAG AA. Las animaciones se
desactivan con `prefers-reduced-motion`.

import { site } from "@/content/site";
import { interests } from "@/app/contacto/ContactForm";

export const runtime = "nodejs";

const redirect = (path: string) => new Response(null, { status: 303, headers: { Location: path } });

const clean = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "").replace(/\r\n?/g, "\n").trim().slice(0, max);

/** Sin saltos de línea: evita inyección de encabezados en el asunto. */
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return redirect("/contacto/error");
  }

  // Campo trampa: si un bot lo completó, respondemos como si todo hubiera salido bien.
  if (clean(form.get("sitio"), 100)) return redirect("/contacto/enviado");

  const nombre = oneLine(clean(form.get("nombre"), 100));
  const email = oneLine(clean(form.get("email"), 200));
  const telefono = oneLine(clean(form.get("telefono"), 40));
  const interes = clean(form.get("interes"), 100);
  const mensaje = clean(form.get("mensaje"), 3000);

  const valid =
    nombre.length >= 2 &&
    EMAIL.test(email) &&
    (interests as readonly string[]).includes(interes) &&
    mensaje.length >= 10;
  if (!valid) return redirect("/contacto/error?motivo=datos");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      // En desarrollo se muestra el mensaje en consola para poder probar sin configurar Resend.
      console.info("[contacto] RESEND no configurado; mensaje recibido:", { nombre, email, telefono, interes, mensaje });
      return redirect("/contacto/enviado");
    }
    console.error("[contacto] Faltan RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL.");
    return redirect("/contacto/error");
  }

  const text = [
    `Nombre: ${nombre}`,
    `Email: ${email}`,
    `Teléfono: ${telefono || "(no indicó)"}`,
    `Interés: ${interes}`,
    "",
    mensaje,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Consulta web: ${interes} (${nombre})`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[contacto] Resend respondió ${res.status}: ${await res.text()}`);
      return redirect("/contacto/error");
    }
  } catch (err) {
    console.error(`[contacto] No se pudo contactar a Resend (${site.name}):`, err);
    return redirect("/contacto/error");
  }

  return redirect("/contacto/enviado");
}

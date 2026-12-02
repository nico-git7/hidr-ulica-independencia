import { cx } from "@/lib/cx";

/** Intereses posibles; el valor se envía tal cual en el correo. */
export const interests = [
  "Sistema de gestión a medida",
  "GymControl para mi gimnasio",
  "Turnos online",
  "Página web o tienda",
  "Soporte de algo que ya tengo",
  "Todavía no lo sé, quiero conversarlo",
] as const;

const field =
  "mt-2 block w-full min-h-12 rounded-xl border-2 border-night/40 bg-white px-4 py-3 text-base text-night placeholder:text-ink-muted/70 focus-visible:border-violet";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-bold">
      {children}
      {optional ? <span className="font-normal text-ink-muted"> (opcional)</span> : <span aria-hidden="true"> *</span>}
    </label>
  );
}

/**
 * Formulario HTML estándar: funciona sin JavaScript. Envía por POST a /api/contacto,
 * que redirige a una página de confirmación o de error.
 */
export function ContactForm({ className }: { className?: string }) {
  return (
    <form method="post" action="/api/contacto" className={cx("mt-8 space-y-6", className)}>
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <input id="nombre" name="nombre" type="text" required minLength={2} maxLength={100} autoComplete="name" className={field} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="email">Email</Label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </div>
        <div>
          <Label htmlFor="telefono" optional>Teléfono o WhatsApp</Label>
          <input id="telefono" name="telefono" type="tel" maxLength={40} autoComplete="tel" className={field} />
        </div>
      </div>

      <div>
        <Label htmlFor="interes">¿Qué necesitás?</Label>
        <select id="interes" name="interes" required defaultValue="" className={field}>
          <option value="" disabled>Elegí una opción</option>
          {interests.map((i) => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>

      <div>
        <Label htmlFor="mensaje">Contanos tu situación</Label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          minLength={10}
          maxLength={3000}
          rows={6}
          aria-describedby="mensaje-ayuda"
          className={field}
        />
        <p id="mensaje-ayuda" className="mt-2 text-sm text-ink-muted">
          Qué tipo de negocio tenés y qué es lo que hoy más trabajo te da.
        </p>
      </div>

      {/* Trampa para bots: las personas no lo ven ni lo alcanzan con el teclado. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="sitio">No completar este campo</label>
        <input id="sitio" name="sitio" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-sm text-ink-muted">
        Usamos tus datos solo para responderte. No los compartimos con nadie.
      </p>

      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-yellow px-8 py-3 text-base font-bold text-night transition-colors hover:bg-[#ffd556] motion-reduce:transition-none"
      >
        Enviar mensaje
      </button>
    </form>
  );
}

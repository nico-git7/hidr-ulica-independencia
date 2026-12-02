"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/content/site";
import { cx } from "@/lib/cx";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/** Navegación principal. Es el único componente interactivo del header. */
export function Nav() {
  const pathname = usePathname();
  // El menú móvil se cierra solo al cambiar de página: se guarda en cuál se abrió.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const contactActive = isActive(pathname, "/contacto");

  const link = (href: string, label: string, mobile: boolean) => (
    <Link
      key={href}
      href={href}
      aria-current={isActive(pathname, href) ? "page" : undefined}
      className={cx(
        "font-semibold transition-colors motion-reduce:transition-none",
        mobile ? "block rounded-lg px-3 py-3 text-lg" : "rounded-full px-3 py-2 text-[0.95rem]",
        isActive(pathname, href)
          ? "text-violet underline decoration-2 underline-offset-8"
          : "text-night hover:text-violet",
      )}
    >
      {label}
    </Link>
  );

  return (
    <nav aria-label="Principal" className="flex items-center" onKeyDown={(e) => e.key === "Escape" && setOpenOn(null)}>
      <ul className="hidden items-center gap-1 md:flex">
        {nav.map((n) => (
          <li key={n.href}>{link(n.href, n.label, false)}</li>
        ))}
        <li className="ml-3">
          <Link
            href="/contacto"
            aria-current={contactActive ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-full bg-night px-5 text-[0.95rem] font-bold text-paper transition-colors hover:bg-night-2 motion-reduce:transition-none"
          >
            Contacto
          </Link>
        </li>
      </ul>

      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-night px-4 text-base font-bold md:hidden"
        aria-expanded={open}
        aria-controls="menu-movil"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        {open ? "Cerrar" : "Menú"}
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
          {open ? (
            <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      </button>

      <div
        id="menu-movil"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-night/10 bg-paper px-5 pb-6 pt-2 shadow-[0_20px_30px_-20px_rgba(19,26,57,0.35)] md:hidden"
      >
        <ul className="mx-auto max-w-6xl">
          {nav.map((n) => (
            <li key={n.href}>{link(n.href, n.label, true)}</li>
          ))}
          <li className="mt-3">
            <Link
              href="/contacto"
              aria-current={contactActive ? "page" : undefined}
              className="flex min-h-12 items-center justify-center rounded-full bg-night px-5 text-lg font-bold text-paper"
            >
              Contacto
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

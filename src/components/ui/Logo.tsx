import { Arcs } from "./Arcs";
import { cx } from "@/lib/cx";

/** REEMPLAZAR por el logo oficial (SVG) cuando esté disponible. */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <Arcs className="size-8" />
      <span
        className={cx(
          "text-lg leading-none tracking-tight",
          tone === "dark" ? "text-paper" : "text-night",
        )}
      >
        <span className="font-extrabold">Crisani</span>{" "}
        <span className="font-normal">Software</span>
      </span>
    </span>
  );
}

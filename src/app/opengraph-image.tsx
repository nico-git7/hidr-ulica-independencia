import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: software para comercios, gimnasios y pymes en Tucumán`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const R = 38;
const pt = (deg: number) => {
  const r = (deg * Math.PI) / 180;
  return `${(50 + R * Math.cos(r)).toFixed(2)} ${(50 + R * Math.sin(r)).toFixed(2)}`;
};
const arcs = [
  { a: 236, b: 300, c: "#7b5cf5" },
  { a: 148, b: 212, c: "#3e6bf2" },
  { a: 60, b: 124, c: "#8fd0ff" },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#131a39", color: "#f8f7fc", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 100 100">
            {arcs.map((x) => (
              <path key={x.c} d={`M ${pt(x.a)} A ${R} ${R} 0 0 1 ${pt(x.b)}`} fill="none" stroke={x.c} strokeWidth="12" strokeLinecap="round" />
            ))}
          </svg>
          <div style={{ display: "flex", fontSize: 40 }}>
            <span style={{ fontWeight: 800 }}>Crisani</span>
            <span style={{ marginLeft: 12 }}>Software</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>
            Que tu negocio funcione sin planillas ni cuadernos.
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#b8bede" }}>
            Software para comercios, gimnasios y pymes · Tucumán
          </div>
        </div>
      </div>
    ),
    size,
  );
}

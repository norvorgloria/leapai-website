import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "LeapAI. Intelligence for human advancement.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#081B40", color: "#fff", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 52, fontWeight: 700 }}>
          <div style={{ width: 54, height: 54, borderRadius: 14, background: "#1649FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FFD43B" }} />
          </div>
          <span>Leap<span style={{ color: "#FFD43B" }}>AI</span></span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, maxWidth: 980 }}>Talent is everywhere. Opportunity is not.</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#FFD43B" }}>Starting in Ghana. Built for a world beyond borders.</div>
        </div>
      </div>
    ),
    size
  );
}

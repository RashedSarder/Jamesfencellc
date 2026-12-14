import { ImageResponse } from "next/og";
import { business } from "@/lib/site";

export const alt = `${business.name} — fence contractor in Jackson, Missouri`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#14281f",
          color: "#fff",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#f2a672" }}>Fence contractor · Jackson, Missouri</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76 }}>James Construction</div>
          <div style={{ display: "flex", fontSize: 76 }}>and Fencing</div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 24 }}>{business.phone.display}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 90 }}>
          {Array.from({ length: 18 }, (_, i) => (
            <div key={i} style={{ width: 40, height: 90, background: "#a2451a", borderRadius: "20px 20px 0 0" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Proxy BDC, outsourced BDC for car dealerships";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1B1B1B",
          color: "#F5F2ED",
          padding: 80,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            bottom: -140,
            width: 520,
            height: 520,
            borderRadius: 260,
            background: "#F26F21",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              background: "#F26F21",
              color: "#FFFFFF",
              fontSize: 60,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            P
          </div>
          <div style={{ display: "flex", fontSize: 48, fontWeight: 800, letterSpacing: 4, marginLeft: 24 }}>PROXY</div>
          <div
            style={{
              display: "flex",
              marginLeft: 20,
              padding: "8px 22px",
              borderRadius: 40,
              background: "#F26F21",
              color: "#1B1B1B",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            BDC
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 780 }}>
          We follow up on every lead so your sales team can sell.
        </div>
      </div>
    ),
    size,
  );
}

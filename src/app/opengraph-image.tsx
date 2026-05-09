import { ImageResponse } from "next/og";

import { COMPANY } from "@/lib/constants";

export const size = {
  width: 1200,
  height: 630,
};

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
          background: "#F7F3EE",
          color: "#111111",
          padding: 72,
          border: "24px solid #D8CBBE",
        }}
      >
        <div
          style={{
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#A67C52",
            fontSize: 28,
          }}
        >
          Luxury Interior Design
        </div>
        <div style={{ fontSize: 86, lineHeight: 0.95, maxWidth: 860 }}>
          {COMPANY.name}
        </div>
        <div style={{ fontSize: 30, color: "#5B534B", maxWidth: 780 }}>
          Cinematic, minimalist, and premium interiors for modern living.
        </div>
      </div>
    ),
    size
  );
}

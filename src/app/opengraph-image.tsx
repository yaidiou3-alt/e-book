import { ImageResponse } from "next/og";
import { site } from "@/lib/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage (réseaux sociaux, messageries) générée en code. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px 100px",
          background: "linear-gradient(155deg, #1c1c20 0%, #131315 65%)",
          color: "#f6f4ef",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#c6a664",
            fontWeight: 700,
          }}
        >
          {site.pillars.join(" · ")}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 116,
            fontWeight: 800,
            marginTop: 26,
            lineHeight: 1,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            width: 130,
            height: 4,
            background: "#c6a664",
            marginTop: 24,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#aca9a2",
            marginTop: 26,
            maxWidth: 920,
          }}
        >
          {site.subtitle}
        </div>
      </div>
    ),
    { ...size },
  );
}

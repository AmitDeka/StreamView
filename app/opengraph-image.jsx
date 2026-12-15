import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "StreamView - Kick Multiview & YouTube Multi Stream Player";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#13111C",
          backgroundImage:
            "radial-gradient(circle at 50% 30%, rgba(199, 184, 255, 0.22), transparent 65%)",
          color: "#F5F2FB",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          padding: "48px",
          border: "4px solid rgba(199, 184, 255, 0.45)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "80px",
            borderRadius: "20px",
            backgroundColor: "#231F33",
            border: "2px solid #C7B8FF",
            marginBottom: "20px",
            boxShadow: "0 0 30px rgba(199, 184, 255, 0.3)",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", width: "40px", height: "40px", gap: "4px" }}>
            <div style={{ width: "18px", height: "18px", backgroundColor: "#C7B8FF", borderRadius: "4px" }} />
            <div style={{ width: "18px", height: "18px", backgroundColor: "#FDBA9A", borderRadius: "4px" }} />
            <div style={{ width: "18px", height: "18px", backgroundColor: "#FDA4AF", borderRadius: "4px" }} />
            <div style={{ width: "18px", height: "18px", backgroundColor: "#8EE8C4", borderRadius: "4px" }} />
          </div>
        </div>

        <div
          style={{
            fontSize: "68px",
            fontWeight: 900,
            letterSpacing: "-2px",
            marginBottom: "10px",
            color: "#F5F2FB",
          }}
        >
          StreamView
        </div>

        <div
          style={{
            fontSize: "30px",
            fontWeight: 700,
            color: "#C7B8FF",
            marginBottom: "24px",
          }}
        >
          Watch Multiple Kick & YouTube Streams Together
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 24px",
            borderRadius: "9999px",
            backgroundColor: "rgba(199, 184, 255, 0.16)",
            border: "1px solid rgba(199, 184, 255, 0.5)",
            fontSize: "20px",
            fontWeight: 600,
            color: "#F5B8E6",
          }}
        >
          <span>Free Multi-Stream Workspace · Yatra RP Community</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

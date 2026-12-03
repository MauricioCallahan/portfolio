import { ImageResponse } from "next/og";
import { siteName, siteUrl } from "@/lib/site";

export const alt = `${siteName}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 40, background: "#ffffeb" }}>
        <div
          style={{
            width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
            padding: 72, border: "4px solid #1a1a1a", borderRadius: 64, color: "#1a1a1a",
          }}
        >
          <div style={{ display: "flex", fontSize: 30 }}>Software engineer</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 120, lineHeight: 1, letterSpacing: -4 }}>
            <span>Mauricio</span>
            <span>Callahan</span>
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ display: "flex", fontSize: 30, padding: "16px 32px", background: "#f0d7ff", border: "4px solid #1a1a1a", borderRadius: 999 }}>
              {siteUrl.replace("https://", "")}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}

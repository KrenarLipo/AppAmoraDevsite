import { ImageResponse } from "next/og";

// The AppAmora mark as a 512×512 PNG, for structured data: Google does not accept SVG logos.
// It reads no request data, so it is rendered once at build time.

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0E1116", borderRadius: 128 }}>
        <svg width="512" height="512" viewBox="0 0 32 32">
          <path d="M9 23 L16 8 L23 23" fill="none" stroke="#F6F5F1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="19" r="3" fill="#D7381F" />
        </svg>
      </div>
    ),
    { width: 512, height: 512 },
  );
}

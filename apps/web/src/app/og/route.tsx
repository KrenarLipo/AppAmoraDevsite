import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

// Branded 1200×630 preview image for shared links (WhatsApp, LinkedIn, Facebook, X).
// Used by pageMetadata when no social image is uploaded at /admin/images:
// /og?title=…&description=…

const size = { width: 1200, height: 630 };
const colors = { ink: "#0E1116", red: "#D7381F", paper: "#F6F5F1", mist: "#A9B0BC" };

// The AppAmora mark (app/icon.svg), on a paper tile so it stands out on the ink background.
const logo = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#F6F5F1"/><path d="M9 23 L16 8 L23 23" fill="none" stroke="#0E1116" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="19" r="3" fill="#D7381F"/></svg>',
)}`;

/** Fetches a Google font subset with just the characters we draw; null if it fails (the default font is used). */
async function loadFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const params = new URLSearchParams({ family: `${family}:wght@${weight}`, text });
    const css = await (await fetch(`https://fonts.googleapis.com/css2?${params}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const title = (params.get("title") || "AppAmora").slice(0, 110);
  const description = (params.get("description") || "").slice(0, 160);

  const [display, body] = await Promise.all([
    loadFont("Space Grotesk", 700, `AppAmora${title}`),
    loadFont("Inter", 400, `${description}appamora.com`),
  ]);
  const fonts = [
    ...(display ? [{ name: "Space Grotesk", data: display, weight: 700 as const }] : []),
    ...(body ? [{ name: "Inter", data: body, weight: 400 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: colors.ink,
          color: colors.paper,
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only draws plain <img> */}
          <img src={logo} width={52} height={52} alt="" />
          <div style={{ fontFamily: "Space Grotesk", fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>AppAmora</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontFamily: "Space Grotesk",
              fontSize: title.length > 60 ? 58 : 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          {description && (
            <div style={{ fontSize: 28, lineHeight: 1.4, color: colors.mist, maxWidth: 980 }}>{description}</div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: colors.mist }}>
          <div style={{ width: 48, height: 4, background: colors.red }} />
          appamora.com
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400" },
    },
  );
}

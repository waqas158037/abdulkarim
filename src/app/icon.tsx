import { ImageResponse } from "next/og";

/**
 * Interim favicon (initials on ember). To use your logo instead, delete this
 * file and add src/app/icon.png (or icon.svg) exported from your logo.
 */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070707",
          borderRadius: 14,
          color: "#ff5b14",
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        AK
      </div>
    ),
    size,
  );
}

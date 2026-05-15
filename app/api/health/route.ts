import { NextResponse } from "next/server";

/** Public GET — for navbar / uptime checks; no auth required. */
export function GET() {
  return NextResponse.json({
    ok: true,
    service: "destiny-matrix",
    message: "GET /api/health",
  });
}

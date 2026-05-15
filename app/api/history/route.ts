import { NextResponse } from "next/server";
import { safeGetServerSession } from "@/lib/auth";

export async function GET() {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    ok: true,
    data: {
      items: [
        {
          id: "demo-1",
          dateOfBirth: "1990-01-15T00:00:00.000Z",
          createdAt: "2026-05-01T12:00:00.000Z",
          result: { note: "Dummy row — replace with Prisma query by userId" },
        },
        {
          id: "demo-2",
          dateOfBirth: "1988-07-22T00:00:00.000Z",
          createdAt: "2026-05-02T09:30:00.000Z",
          result: { note: "Dummy row" },
        },
      ],
    },
    message: "GET /api/history (placeholder)",
  });
}

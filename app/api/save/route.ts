import { NextResponse } from "next/server";
import { safeGetServerSession } from "@/lib/auth";

export async function POST(request: Request) {
  const session = await safeGetServerSession();
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  return NextResponse.json({
    ok: true,
    data: {
      saved: false,
      userId: session.user.id,
      received: body,
    },
    message: "POST /api/save (placeholder — persist Matrix rows here)",
  });
}

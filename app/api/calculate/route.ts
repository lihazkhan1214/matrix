import { NextResponse } from "next/server";
import { safeGetServerSession } from "@/lib/auth";
import { buildCalculationPreview } from "@/lib/calculation-preview";
import type { HeroTabKey } from "@/lib/constants/hero-tab-media";

const modes: HeroTabKey[] = ["Personal", "Compatibility", "Child"];

export async function POST(request: Request) {
  const session = await safeGetServerSession();

  let body: Record<string, unknown> = {};
  try {
    const parsed = await request.json();
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    body = {};
  }

  const mode = body.mode as HeroTabKey | undefined;
  if (!mode || !modes.includes(mode)) {
    return NextResponse.json({ ok: false, error: "Invalid or missing mode" }, { status: 400 });
  }

  const preview = buildCalculationPreview(mode, body);

  return NextResponse.json({
    ok: true,
    data: {
      ...preview,
      authenticated: Boolean(session?.user?.id),
      userId: session?.user?.id ?? null,
    },
    message: "POST /api/calculate — preview payload (replace with live engine)",
  });
}

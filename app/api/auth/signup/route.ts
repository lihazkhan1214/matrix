import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = signupSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { ok: false, error: "An account with this email already exists" },
        { status: 409 },
      );
    }

    const hashed = await bcrypt.hash(parsed.data.password, 12);
    const user = await prisma.user.create({
      data: { email, password: hashed },
      select: { id: true, email: true, createdAt: true },
    });

    return NextResponse.json(
      {
        ok: true,
        data: { user },
        message: "Account created. You can sign in now.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[api/signup]", error);
    const isDb =
      error &&
      typeof error === "object" &&
      "code" in error &&
      typeof (error as { code?: string }).code === "string" &&
      ((error as { code: string }).code.startsWith("P") ||
        (error as { message?: string }).message?.includes("DATABASE_URL"));
    return NextResponse.json(
      {
        ok: false,
        error: isDb
          ? "Database is not configured or unreachable. Set DATABASE_URL and run migrations."
          : "Something went wrong. Please try again.",
      },
      { status: isDb ? 503 : 500 },
    );
  }
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { safeGetServerSession } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SignupForm } from "@/components/forms/signup-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default async function SignupPage() {
  const session = await safeGetServerSession();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="w-full max-w-md">
      <Card className="border bg-card/80 shadow-lg backdrop-blur">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <CardDescription>Start with email and password — no business logic yet.</CardDescription>
        </CardHeader>
        <CardContent>
          <SignupForm />
        </CardContent>
      </Card>
    </div>
  );
}

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { safeGetServerSession } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoginForm } from "@/components/forms/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default async function LoginPage() {
  const session = await safeGetServerSession();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="w-full max-w-md">
      <Card className="border bg-card/80 shadow-lg backdrop-blur">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <CardDescription>Sign in with your email and password.</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}

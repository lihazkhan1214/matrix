import { redirect } from "next/navigation";
import { safeGetServerSession } from "@/lib/auth";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await safeGetServerSession();
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full flex-1">
      <DashboardShell userEmail={session.user.email}>{children}</DashboardShell>
    </div>
  );
}

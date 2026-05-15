import type { ReactNode } from "react";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";

type DashboardShellProps = {
  children: ReactNode;
  userEmail?: string | null;
};

export function DashboardShell({ children, userEmail }: DashboardShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-muted/20 md:flex-row">
      <DashboardSidebar userEmail={userEmail} />
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">{children}</div>
      </div>
    </div>
  );
}

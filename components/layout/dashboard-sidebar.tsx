"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { AnimatePresence, motion } from "framer-motion";
import { Grid3x3, LayoutDashboard, LogOut, PanelLeftClose, PanelLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/matrix", label: "Matrix", icon: Grid3x3 },
];

type DashboardSidebarProps = {
  userEmail?: string | null;
};

export function DashboardSidebar({ userEmail }: DashboardSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <aside
        className={cn(
          "hidden shrink-0 border-r bg-card/40 md:flex md:flex-col md:py-6 transition-[width] duration-200",
          collapsed ? "md:w-[72px]" : "md:w-56",
        )}
      >
        <div className="flex items-center justify-between px-3">
          {!collapsed && (
            <Link href="/dashboard" className="px-2 text-sm font-semibold tracking-tight">
              Workspace
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="mt-6 flex flex-1 flex-col gap-1 px-2">
          {nav.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  collapsed && "justify-center px-2",
                )}
                title={collapsed ? item.label : undefined}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2 px-2 pb-4">
          {!collapsed && userEmail ? (
            <p className="truncate px-2 text-xs text-muted-foreground" title={userEmail}>
              {userEmail}
            </p>
          ) : null}
          <Button
            variant="outline"
            className={cn("w-full justify-start gap-2", collapsed && "justify-center px-0")}
            onClick={() => signOut({ callbackUrl: "/" })}
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && "Sign out"}
          </Button>
        </div>
      </aside>

      <MobileDrawer pathname={pathname} userEmail={userEmail} />
    </>
  );
}

function MobileDrawer({ pathname, userEmail }: { pathname: string; userEmail?: string | null }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b bg-card/60 px-4 py-3 md:hidden">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          Menu
        </Button>
        <span className="text-sm font-medium">Destiny Matrix</span>
        <span className="w-14" />
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute left-0 top-0 flex h-full w-[min(88vw,280px)] flex-col border-r bg-background p-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm font-semibold">Navigation</p>
                <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                  Close
                </Button>
              </div>
              <nav className="flex flex-1 flex-col gap-1">
                {nav.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              {userEmail ? (
                <p className="mb-2 truncate text-xs text-muted-foreground" title={userEmail ?? undefined}>
                  {userEmail}
                </p>
              ) : null}
              <Button variant="outline" className="gap-2" onClick={() => signOut({ callbackUrl: "/" })}>
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

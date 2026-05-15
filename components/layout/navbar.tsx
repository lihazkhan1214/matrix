"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { marketingCenterNav } from "@/lib/constants/marketing-nav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { status } = useSession();
  const [open, setOpen] = useState(false);
  const isAuthed = status === "authenticated";

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const showMarketingNav = pathname === "/";

  return (
    <motion.header
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-border/80 bg-background/95 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/80"
    >
      <div className="mx-auto flex h-14 min-h-[3.5rem] w-full max-w-[1400px] items-center gap-3 px-4 sm:h-16 sm:px-6 lg:gap-4">
        <Link
          href="/"
          className="shrink-0 text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-primary sm:text-xl"
        >
          Matrix
        </Link>

        {showMarketingNav ? (
          <nav
            className="hidden min-w-0 flex-1 justify-center lg:flex"
            aria-label="Primary"
          >
            <ul
              className={cn(
                "flex max-w-full items-center gap-1 overflow-x-auto py-1 pr-1 text-[0.8125rem] font-medium leading-none xl:gap-0",
                "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
              )}
            >
              {marketingCenterNav.map((item) => (
                <li key={item.label} className="shrink-0">
                  <Link
                    href={item.href}
                    className="rounded-md px-2.5 py-2 text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground xl:px-3"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <div className="hidden flex-1 lg:block" />
        )}

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {isAuthed ? (
            <>
              <Link
                href="/dashboard"
                className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline"
              >
                Dashboard
              </Link>
              <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => signOut({ callbackUrl: "/" })}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Log in
              </Link>
              <Button asChild size="sm" className="hidden shadow-sm sm:inline-flex">
                <Link href="/signup">Get started</Link>
              </Button>
            </>
          )}

          {showMarketingNav ? (
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {open && showMarketingNav ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-14 z-40 bg-background/95 backdrop-blur-sm sm:top-16 lg:hidden"
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="ml-auto flex h-[calc(100dvh-3.5rem)] w-[min(100%,380px)] flex-col border-l border-border bg-card shadow-xl sm:h-[calc(100dvh-4rem)]"
              aria-label="Mobile primary"
            >
              <ul className="flex flex-1 flex-col gap-0 overflow-y-auto p-3">
                {marketingCenterNav.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={item.href}
                      className="block rounded-lg px-4 py-3.5 text-base font-medium text-foreground hover:bg-muted"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="border-t border-border p-4">
                {!isAuthed ? (
                  <Button asChild className="w-full" onClick={() => setOpen(false)}>
                    <Link href="/signup">Get started</Link>
                  </Button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button asChild variant="secondary" className="w-full" onClick={() => setOpen(false)}>
                      <Link href="/dashboard">Dashboard</Link>
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => signOut({ callbackUrl: "/" })}>
                      Sign out
                    </Button>
                  </div>
                )}
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

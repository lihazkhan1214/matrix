import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-gradient-to-b from-muted/40 to-background">
      <div className="px-4 pt-8 sm:px-6">
        <Link
          href="/"
          className="mx-auto flex w-full max-w-md items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            DM
          </span>
          Destiny Matrix
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 pb-16 pt-8 sm:px-6">{children}</div>
    </div>
  );
}

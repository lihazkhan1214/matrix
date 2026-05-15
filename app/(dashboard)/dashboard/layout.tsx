import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

/** Auth + shell live in `app/(dashboard)/layout.tsx` — this layout only sets segment metadata. */
export default function DashboardSegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}

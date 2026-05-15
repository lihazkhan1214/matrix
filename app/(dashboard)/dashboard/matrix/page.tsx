import type { Metadata } from "next";
import { MatrixWorkspace } from "@/components/dashboard/matrix-workspace";

export const metadata: Metadata = {
  title: "Matrix",
};

export default function MatrixPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Matrix</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Capture a birth date, preview the API envelope, and review a static history list. Calculation logic stays out
          of this scaffold on purpose.
        </p>
      </div>
      <MatrixWorkspace />
    </div>
  );
}

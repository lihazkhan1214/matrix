"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Grid3x3, LineChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function DashboardOverview() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          This dashboard is intentionally logic-free. Wire analytics, quotas, and matrix summaries here when you are
          ready.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: "Active readings", value: "—", hint: "Placeholder metric" },
          { label: "Last calculation", value: "—", hint: "Hook to Prisma later" },
          { label: "Plan", value: "Starter", hint: "Billing placeholder" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
          >
            <Card className="h-full">
              <CardHeader className="pb-2">
                <CardDescription>{stat.label}</CardDescription>
                <CardTitle className="text-2xl">{stat.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{stat.hint}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Grid3x3 className="h-4 w-4 text-primary" />
                  Matrix workspace
                </CardTitle>
                <CardDescription>DOB capture, preview panel, and static history list.</CardDescription>
              </div>
              <Button asChild size="sm" className="gap-1">
                <Link href="/dashboard/matrix">
                  Open <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            The matrix route demonstrates loading and error UI patterns against placeholder APIs.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <LineChart className="h-4 w-4 text-primary" />
              Insights (coming soon)
            </CardTitle>
            <CardDescription>Charts and cohort views can mount in this panel.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-40 items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
              Visualization placeholder
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

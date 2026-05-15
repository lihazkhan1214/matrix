"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalculationFlowProvider } from "@/components/marketing/calculation-flow-context";
import { CalculationResultsPanel } from "@/components/marketing/calculation-results";
import { HeroSection } from "@/components/marketing/hero-section";
import { LandingAnchorSections } from "@/components/marketing/landing-anchor-sections";

export function LandingContent() {
  return (
    <CalculationFlowProvider>
      <HeroSection />
      <CalculationResultsPanel />
      <LandingAnchorSections />

      <section id="pricing" className="scroll-mt-[4.5rem] border-b bg-gradient-to-b from-primary/[0.06] via-background to-background">
        <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pricing</h2>
            <p className="mt-3 text-pretty text-muted-foreground sm:text-lg">
              Starter layout for tiers — connect billing when you define plans.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              { name: "Starter", price: "$0", desc: "Explore the dashboard and placeholders.", featured: false },
              { name: "Pro", price: "—", desc: "Matrix exports, history sync, priority support.", featured: true },
              { name: "Studio", price: "—", desc: "Teams, API limits, and white-label later.", featured: false },
            ].map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
              >
                <Card
                  className={
                    tier.featured
                      ? "border-primary/40 shadow-lg shadow-primary/10 ring-2 ring-primary/20"
                      : "border-border/80 shadow-sm"
                  }
                >
                  <CardHeader>
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    <CardDescription>{tier.desc}</CardDescription>
                    <p className="pt-2 text-3xl font-semibold tracking-tight">{tier.price}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {["Dashboard access", "API envelope stubs", "Email support (placeholder)"].map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="w-full" variant={tier.featured ? "default" : "outline"}>
                      <Link href="/signup">{tier.name === "Starter" ? "Start free" : "Contact sales"}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-[4.5rem] mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Built for scale, ready for your rules</h2>
          <p className="mt-3 text-pretty text-muted-foreground sm:text-lg">
            Typed APIs, validated forms, and UI primitives that stay consistent as you ship matrix logic.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Auth that fits SaaS",
              body: "Email and password with secure hashing, JWT sessions, and protected dashboard routes.",
            },
            {
              title: "Data model ready",
              body: "Prisma models for users and saved matrices — JSON results for flexible payloads.",
            },
            {
              title: "API contracts first",
              body: "Calculate, save, and history endpoints use a consistent JSON envelope for clients.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-[4.5rem] border-y bg-muted/20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:flex-row sm:items-center sm:px-6 sm:py-20">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-primary">
              <Workflow className="h-4 w-4" />
              How it works
            </div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">From birth date to saved reading</h2>
            <ol className="list-decimal space-y-3 pl-5 text-sm text-muted-foreground sm:text-base">
              <li>Collect birth data in the dashboard matrix view.</li>
              <li>Call /api/calculate when you implement the destiny engine.</li>
              <li>Persist readings with /api/save and list them via /api/history.</li>
            </ol>
            <Button asChild variant="secondary" size="lg" className="mt-2 w-full sm:w-auto">
              <Link href="/dashboard/matrix">Open matrix UI</Link>
            </Button>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex-1 rounded-xl border bg-background p-6 shadow-sm"
          >
            <pre className="overflow-x-auto text-xs leading-relaxed text-muted-foreground sm:text-sm">{`POST /api/calculate
{ "mode": "Personal", "name": "Alex", "dateOfBirth": "1990-01-15" }

→ { ok: true, data: { ... } }`}</pre>
          </motion.div>
        </div>
      </section>
    </CalculationFlowProvider>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function LandingContent() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-background to-background" />
      <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-primary">Destiny Matrix</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Clarity for your matrix journey.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A focused SaaS shell with authentication, structured APIs, and a dashboard ready for
            your calculation engine—without the noise.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/signup">Get started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/login">Log in</Link>
            </Button>
          </div>
        </motion.div>
        <motion.div
          id="features"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 scroll-mt-24 grid gap-4 sm:grid-cols-3"
        >
          {[
            {
              title: "Secure access",
              body: "Email and password auth with hashed credentials and JWT sessions.",
            },
            {
              title: "Structured APIs",
              body: "Calculate, save, and history routes are scaffolded for your domain logic.",
            },
            {
              title: "Dashboard-first UX",
              body: "Responsive layouts, motion, and toasts wired for a polished product feel.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="rounded-xl border border-border/80 bg-card/80 p-5 shadow-sm backdrop-blur"
            >
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              <span className="mt-4 inline-flex text-xs text-muted-foreground">0{i + 1}</span>
            </div>
          ))}
        </motion.div>

        <section id="workflow" className="mt-20 scroll-mt-24 pb-4">
          <div className="rounded-2xl border border-border/80 bg-card/60 p-8 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold text-primary">Workflow</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">From signup to saved readings</h2>
            <ol className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>1. Create an account with email and password (bcrypt-hashed).</li>
              <li>2. Open the dashboard matrix view and submit a DOB (UI only today).</li>
              <li>3. Swap API placeholders for Prisma-backed persistence when you are ready.</li>
            </ol>
          </div>
        </section>
      </section>
    </div>
  );
}

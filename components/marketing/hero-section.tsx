"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { HERO_SIDE_IMAGE, type HeroTabKey } from "@/lib/constants/hero-tab-media";
import { useCalculationFlow } from "@/components/marketing/calculation-flow-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const tabs: HeroTabKey[] = ["Personal", "Compatibility", "Child"];

const tabHints: Record<HeroTabKey, string> = {
  Personal: "Single chart — name, birth date, and gender (preview only).",
  Compatibility: "Two birth dates — overlay when your engine is ready.",
  Child: "Child profile — name, birth date, and gender (placeholder flow).",
};

function GenderToggle({
  value,
  onChange,
  idPrefix,
}: {
  value: "F" | "M";
  onChange: (g: "F" | "M") => void;
  idPrefix: string;
}) {
  return (
    <div
      className="flex h-11 w-full overflow-hidden rounded-full border border-border/70 bg-muted/40 p-0.5 sm:w-[132px]"
      role="group"
      aria-label="Gender"
    >
      {(["F", "M"] as const).map((g) => (
        <button
          key={g}
          type="button"
          id={`${idPrefix}-gender-${g}`}
          aria-pressed={value === g}
          onClick={() => onChange(g)}
          className={cn(
            "flex-1 rounded-full text-xs font-semibold uppercase tracking-wide transition-all",
            value === g ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {g}
        </button>
      ))}
    </div>
  );
}

export function HeroSection() {
  const { submitPreview, loading } = useCalculationFlow();
  const [tab, setTab] = useState<HeroTabKey>("Personal");

  const [personalName, setPersonalName] = useState("");
  const [personalDob, setPersonalDob] = useState("");
  const [personalGender, setPersonalGender] = useState<"F" | "M">("F");

  const [partner1Dob, setPartner1Dob] = useState("");
  const [partner2Dob, setPartner2Dob] = useState("");

  const [childName, setChildName] = useState("");
  const [childDob, setChildDob] = useState("");
  const [childGender, setChildGender] = useState<"F" | "M">("F");

  async function handleCalculate(e: React.FormEvent) {
    e.preventDefault();

    if (tab === "Personal") {
      if (!personalName.trim()) {
        toast.error("Please enter your name.");
        return;
      }
      if (!personalDob) {
        toast.error("Please choose your date of birth.");
        return;
      }
      const out = await submitPreview("Personal", {
        name: personalName.trim(),
        dateOfBirth: personalDob,
        gender: personalGender,
      });
      if (!out.success) toast.error(out.error);
      else toast.success("Preview ready — details below.");
      return;
    }

    if (tab === "Compatibility") {
      if (!partner1Dob || !partner2Dob) {
        toast.error("Please enter both partners’ dates.");
        return;
      }
      const out = await submitPreview("Compatibility", {
        partner1Date: partner1Dob,
        partner2Date: partner2Dob,
      });
      if (!out.success) toast.error(out.error);
      else toast.success("Compatibility preview — scroll down.");
      return;
    }

    if (!childName.trim()) {
      toast.error("Please enter your child’s name.");
      return;
    }
    if (!childDob) {
      toast.error("Please choose your child’s date of birth.");
      return;
    }
    const out = await submitPreview("Child", {
      childName: childName.trim(),
      childDateOfBirth: childDob,
      gender: childGender,
    });
    if (!out.success) toast.error(out.error);
    else toast.success("Child preview — scroll down.");
  }

  return (
    <section id="hero" className="scroll-mt-[4.5rem] border-b bg-background">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12 xl:gap-16">
          <div className="order-2 flex flex-col lg:order-1">
            <p className="mb-4 inline-flex w-fit items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              Destiny Matrix
            </p>

            <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
              Chart clarity, <span className="text-primary">without the clutter</span>
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              One workspace for personal, compatibility, and child readings — structure first, your numerology engine when
              you plug it in.
            </p>

            <div className="mt-8" role="tablist" aria-label="Reading type">
              <div className="inline-flex w-full max-w-md rounded-full border border-border/60 bg-muted/50 p-1 shadow-inner sm:w-auto">
                {tabs.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    id={`hero-tab-${t.toLowerCase()}`}
                    aria-selected={tab === t}
                    aria-controls="hero-panel"
                    onClick={() => setTab(t)}
                    className={cn(
                      "min-w-0 flex-1 rounded-full px-3 py-2.5 text-center text-xs font-semibold transition-all sm:flex-none sm:px-5 sm:text-sm",
                      tab === t
                        ? "bg-background text-foreground shadow-md ring-1 ring-border/80"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div
              key={tab}
              id="hero-panel"
              role="tabpanel"
              aria-labelledby={`hero-tab-${tab.toLowerCase()}`}
              className="mt-6"
            >
              <form
                onSubmit={handleCalculate}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8"
              >
                  <p className="mb-5 text-sm text-muted-foreground">{tabHints[tab]}</p>

                  {tab === "Personal" ? (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="hero-personal-name">Your name *</Label>
                        <Input
                          id="hero-personal-name"
                          autoComplete="name"
                          placeholder="Full name"
                          value={personalName}
                          onChange={(e) => setPersonalName(e.target.value)}
                          className="h-11 rounded-xl border-border/80"
                        />
                      </div>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <div className="min-w-0 flex-1 space-y-2">
                          <Label htmlFor="hero-personal-dob">Birth date *</Label>
                          <Input
                            id="hero-personal-dob"
                            type="date"
                            value={personalDob}
                            onChange={(e) => setPersonalDob(e.target.value)}
                            className="h-11 rounded-xl border-border/80"
                          />
                        </div>
                        <div className="space-y-2 sm:shrink-0">
                          <span className="text-sm font-medium text-foreground">Gender</span>
                          <GenderToggle value={personalGender} onChange={setPersonalGender} idPrefix="personal" />
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {tab === "Compatibility" ? (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="hero-partner1-dob">Partner 1 date *</Label>
                        <Input
                          id="hero-partner1-dob"
                          type="date"
                          value={partner1Dob}
                          onChange={(e) => setPartner1Dob(e.target.value)}
                          className="h-11 rounded-xl border-border/80"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="hero-partner2-dob">Partner 2 date *</Label>
                        <Input
                          id="hero-partner2-dob"
                          type="date"
                          value={partner2Dob}
                          onChange={(e) => setPartner2Dob(e.target.value)}
                          className="h-11 rounded-xl border-border/80"
                        />
                      </div>
                    </div>
                  ) : null}

                  {tab === "Child" ? (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="hero-child-name">Your child&apos;s name *</Label>
                        <Input
                          id="hero-child-name"
                          autoComplete="nickname"
                          placeholder={"First name"}
                          value={childName}
                          onChange={(e) => setChildName(e.target.value)}
                          className="h-11 rounded-xl border-border/80"
                        />
                      </div>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <div className="min-w-0 flex-1 space-y-2">
                          <Label htmlFor="hero-child-dob">Birth date *</Label>
                          <Input
                            id="hero-child-dob"
                            type="date"
                            value={childDob}
                            onChange={(e) => setChildDob(e.target.value)}
                            className="h-11 rounded-xl border-border/80"
                          />
                        </div>
                        <div className="space-y-2 sm:shrink-0">
                          <span className="text-sm font-medium text-foreground">Gender</span>
                          <GenderToggle value={childGender} onChange={setChildGender} idPrefix="child" />
                        </div>
                      </div>
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="mt-6 h-11 w-full rounded-xl font-semibold"
                  >
                    {loading ? "Working…" : "Run preview"}
                  </Button>
                </form>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div
              className={cn(
                "relative mx-auto w-full overflow-hidden rounded-3xl border border-border/60 bg-muted/20 shadow-md ring-1 ring-border/40",
                "aspect-[5/6] max-w-md sm:aspect-[4/3] sm:max-w-xl",
                "lg:mx-0 lg:aspect-[3/4] lg:max-w-none",
              )}
            >
              <Image
                src={HERO_SIDE_IMAGE.src}
                alt={HERO_SIDE_IMAGE.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 480px"
                priority
              />
              <p className="pointer-events-none absolute bottom-4 left-4 right-4 z-[1] rounded-xl border border-border/60 bg-background px-3 py-2 text-xs text-muted-foreground sm:text-sm">
                {HERO_SIDE_IMAGE.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

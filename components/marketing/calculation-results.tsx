"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCalculationFlow } from "@/components/marketing/calculation-flow-context";
import type { CalculationPreviewData, MatrixSectionItem } from "@/types/calculation";

function NumCircle({ value }: { value: number }) {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-sm font-semibold text-foreground">
      {value}
    </span>
  );
}

function MatrixEnginePanel({ matrix }: { matrix: NonNullable<CalculationPreviewData["matrixEngine"]> }) {
  const pr = matrix.purposes;
  return (
    <section
      aria-labelledby="matrix-engine-heading"
      className="rounded-xl border border-border/80 bg-card p-5 shadow-sm sm:p-6"
    >
      <h3 id="matrix-engine-heading" className="text-lg font-semibold tracking-tight">
        Matrix engine (dynamic)
      </h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Arcana band 1–22 — formulas aligned with the public Destiny Matrix reference implementation. Birth date:{" "}
        <span className="font-mono text-foreground">{matrix.sourceDate}</span>
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold text-foreground">Soul &amp; social lines</h4>
          <dl className="mt-2 space-y-1.5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Sky</dt>
              <dd className="font-mono font-medium">{pr.sky}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Earth</dt>
              <dd className="font-mono font-medium">{pr.earth}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Soul searching (Sky + Earth)</dt>
              <dd className="font-mono font-medium">{pr.soulSearching}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Socialization (F + M lines)</dt>
              <dd className="font-mono font-medium">{pr.socialization}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Spiritual knowledge</dt>
              <dd className="font-mono font-medium">{matrix.spiritualKnowledge}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground">Generation lines</h4>
          <p className="mt-2 text-xs text-muted-foreground">Male (F-corner chain)</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {matrix.maleGenerationTriple.map((n, i) => (
              <NumCircle key={`m-${i}`} value={n} />
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Female (G-corner chain)</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {matrix.femaleGenerationTriple.map((n, i) => (
              <NumCircle key={`f-${i}`} value={n} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold text-foreground">Core octagram points</h4>
        <ul className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
          {(["apoint", "bpoint", "cpoint", "dpoint", "epoint", "fpoint", "gpoint", "hpoint", "ipoint"] as const).map((key) => (
            <li key={key} className="rounded-md border border-border/70 bg-muted/30 px-2 py-1 font-mono text-foreground">
              {key.replace("point", "").toUpperCase()}={matrix.points[key] ?? "—"}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SectionAccordion({ item, defaultOpen }: { item: MatrixSectionItem; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(Boolean(defaultOpen));

  return (
    <details
      className="group border-b border-border/80 bg-card/40 open:bg-card"
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
        <span>{item.title}</span>
        <span className="flex shrink-0 items-center gap-2 text-muted-foreground">
          {item.locked ? (
            <Lock className="h-4 w-4" aria-label="Full text available after upgrade" />
          ) : null}
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
        </span>
      </summary>
      <div className="space-y-3 border-t border-border/60 bg-background/60 px-4 py-4 text-sm leading-relaxed text-muted-foreground">
        <p className="text-foreground/90">{item.teaser}</p>
        {!item.locked && item.body ? <p>{item.body}</p> : null}
        {item.locked ? (
          <p className="text-xs text-muted-foreground">
            Full interpretation is a placeholder for paid or authenticated access — connect your content service here.
          </p>
        ) : null}
      </div>
    </details>
  );
}

export function CalculationResultsPanel() {
  const { result, error, resultsRef } = useCalculationFlow();

  if (!result && !error) {
    return <div ref={resultsRef} id="calculation-results" className="scroll-mt-[4.5rem]" />;
  }

  return (
    <section
      ref={resultsRef}
      id="calculation-results"
      className="scroll-mt-[4.5rem] border-b bg-muted/20"
      aria-labelledby="matrix-results-heading"
      aria-live="polite"
    >
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        {error ? (
          <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        ) : null}

        {result ? (
          <article className="space-y-10">
            <header className="space-y-2 text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Matrix preview</p>
              <h2 id="matrix-results-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Information about your matrix
              </h2>
              <p className="text-lg font-medium text-foreground">{result.headline}</p>
              <p className="text-pretty text-sm text-muted-foreground sm:text-base">{result.matrixOverview}</p>
              <p className="sr-only">{result.seoDescription}</p>
            </header>

            {result.mode === "Personal" && result.personalSections ? (
              <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm">
                {result.personalSections.map((item, idx) => (
                  <SectionAccordion key={item.id} item={item} defaultOpen={idx === 0} />
                ))}
              </div>
            ) : null}

            {result.mode === "Compatibility" && result.compatibilityGroups ? (
              <div className="space-y-8">
                {result.compatibilityGroups.map((group) => (
                  <div key={group.id} className="space-y-2">
                    <h3 className="text-base font-semibold text-foreground">{group.heading}</h3>
                    <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm">
                      {group.items.map((item, idx) => (
                        <SectionAccordion key={item.id} item={item} defaultOpen={group.id === "positive" && idx === 0} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {result.mode === "Child" && result.childSections ? (
              <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm">
                {result.childSections.map((item, idx) => (
                  <SectionAccordion key={item.id} item={item} defaultOpen={idx === 0} />
                ))}
              </div>
            ) : null}

            {result.matrixEngine ? <MatrixEnginePanel matrix={result.matrixEngine} /> : null}

            {result.healthCard ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">{result.healthCard.title}</h3>
                  <p className="text-sm text-muted-foreground">{result.healthCard.subtitle}</p>
                </div>
                <div className="overflow-x-auto rounded-xl border border-border/80 bg-card shadow-sm">
                  <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                        <th className="px-3 py-2 font-medium">Chakra</th>
                        <th className="px-3 py-2 font-medium">Physics</th>
                        <th className="px-3 py-2 font-medium">Energy</th>
                        <th className="px-3 py-2 font-medium">Emotions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.healthCard.rows.map((row) => (
                        <tr key={row.id} className="border-b border-border/70 last:border-0">
                          <td className="px-3 py-3">
                            <div className="font-medium text-foreground">{row.label}</div>
                            <div className="text-xs text-muted-foreground">{row.hint}</div>
                          </td>
                          <td className="px-3 py-3 tabular-nums">{row.physics}</td>
                          <td className="px-3 py-3 tabular-nums">{row.energy}</td>
                          <td className="px-3 py-3 tabular-nums">{row.emotions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <figure className="rounded-xl border border-dashed border-border/80 bg-muted/20 p-6 text-center text-sm text-muted-foreground">
                  <figcaption className="font-medium text-foreground">
                    {result.matrixEngine ? "Diagram (values computed)" : "Diagram placeholder"}
                  </figcaption>
                  <p className="mt-2">{result.healthCard.diagramCaption}</p>
                </figure>
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={result.cta.hrefPrimary}>{result.cta.primaryLabel}</Link>
              </Button>
              {result.cta.secondaryLabel && result.cta.hrefSecondary ? (
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <Link href={result.cta.hrefSecondary}>{result.cta.secondaryLabel}</Link>
                </Button>
              ) : null}
              {result.authenticated ? (
                <p className="text-xs text-muted-foreground sm:ml-auto">Signed in — ready to wire save/history APIs.</p>
              ) : (
                <p className="text-xs text-muted-foreground sm:ml-auto">Guest preview — sign in later to persist readings.</p>
              )}
            </div>
          </article>
        ) : null}
      </div>
    </section>
  );
}

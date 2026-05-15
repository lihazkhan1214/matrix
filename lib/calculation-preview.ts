import type { HeroTabKey } from "@/lib/constants/hero-tab-media";
import type {
  CalculationPreviewData,
  MatrixSectionGroup,
  MatrixSectionItem,
} from "@/types/calculation";
import { reduceNumber } from "@/lib/destiny-matrix/reduce";
import type { DestinyMatrixCore } from "@/lib/destiny-matrix/calculate-points";
import { computeMatrixFromIso } from "@/lib/destiny-matrix/from-date";
import { buildHealthCardRows } from "@/lib/destiny-matrix/health-card";
import { buildChildSections, buildPersonalSections } from "@/lib/destiny-matrix/section-copy";

function formatIsoDate(iso: string | undefined) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function mergeHealthRows(a: DestinyMatrixCore, b: DestinyMatrixCore) {
  const ra = buildHealthCardRows(a.chartHeart).filter((r) => r.id !== "result");
  const rb = buildHealthCardRows(b.chartHeart).filter((r) => r.id !== "result");
  const merged = ra.map((row, i) => ({
    ...row,
    physics: reduceNumber(row.physics + rb[i]!.physics),
    energy: reduceNumber(row.energy + rb[i]!.energy),
    emotions: reduceNumber(row.emotions + rb[i]!.emotions),
  }));
  const phys = reduceNumber(merged.reduce((s, r) => s + r.physics, 0));
  const ener = reduceNumber(merged.reduce((s, r) => s + r.energy, 0));
  const emo = reduceNumber(merged.reduce((s, r) => s + r.emotions, 0));
  merged.push({
    id: "result",
    label: "Result",
    physics: phys,
    energy: ener,
    emotions: emo,
    hint: "Common energy-zone (merged partners)",
  });
  return merged;
}

function toMatrixEngine(iso: string, core: DestinyMatrixCore): NonNullable<CalculationPreviewData["matrixEngine"]> {
  return {
    sourceDate: iso,
    points: { ...core.points },
    purposes: {
      sky: core.purposes.skypoint,
      earth: core.purposes.earthpoint,
      soulSearching: core.purposes.perspurpose,
      femaleLine: core.purposes.femalepoint,
      maleLine: core.purposes.malepoint,
      socialization: core.purposes.socialpurpose,
      general: core.purposes.generalpurpose,
      planetary: core.purposes.planetarypurpose,
    },
    maleGenerationTriple: [core.points.f1point, core.points.fpoint, core.points.f2point],
    femaleGenerationTriple: [core.points.g1point, core.points.gpoint, core.points.g2point],
    spiritualKnowledge: core.purposes.planetarypurpose,
  };
}

function buildCompatibilityGroups(a: DestinyMatrixCore, b: DestinyMatrixCore): MatrixSectionGroup[] {
  const soulBridge = reduceNumber(a.purposes.perspurpose + b.purposes.perspurpose);
  const socialBridge = reduceNumber(a.purposes.socialpurpose + b.purposes.socialpurpose);
  const centerHarmonic = reduceNumber(a.points.epoint + b.points.epoint);

  const positiveItems: MatrixSectionItem[] = [
    {
      id: "why-met",
      title: "Why did the couple meet?",
      teaser: `Dynamic blend of soul lines: ${soulBridge} (from ${a.purposes.perspurpose} + ${b.purposes.perspurpose}).`,
      locked: false,
      body: `Couple synthesis snapshot — centers ${a.points.epoint} & ${b.points.epoint} → harmonic ${centerHarmonic}. Social stacks ${socialBridge}. Replace with licensed compatibility narrative.`,
    },
    {
      id: "show-up",
      title: "How the couple shows up",
      teaser: `Sky/Earth mix A: ${a.purposes.skypoint}/${a.purposes.earthpoint} · B: ${b.purposes.skypoint}/${b.purposes.earthpoint}.`,
      locked: true,
    },
    {
      id: "finance",
      title: "Financial wellbeing and happy relationship",
      teaser: `Male lines ${a.purposes.malepoint} + ${b.purposes.malepoint} → ${reduceNumber(a.purposes.malepoint + b.purposes.malepoint)}.`,
      locked: true,
    },
  ];

  const negativeItems: MatrixSectionItem[] = [
    {
      id: "problems",
      title: "Problems and difficulties",
      teaser: `Contrast vectors D:${a.points.dpoint} vs D:${b.points.dpoint}.`,
      locked: true,
    },
    {
      id: "karma",
      title: "If the couple does not fulfil what they met for",
      teaser: `Karmic pressure field ${reduceNumber(a.points.dpoint + b.points.dpoint)}.`,
      locked: true,
    },
  ];

  const groups: MatrixSectionGroup[] = [
    { id: "positive", heading: "Couple in a positive state", items: positiveItems },
    { id: "negative", heading: "Couple in a negative state", items: negativeItems },
    {
      id: "comfort",
      heading: "Comfort zone of the couple",
      items: [
        {
          id: "comfort",
          title: "Comfort zone",
          teaser: `Shared center band ${centerHarmonic}.`,
          locked: true,
        },
      ],
    },
    {
      id: "recs",
      heading: "Relationships of partners",
      items: [
        {
          id: "recs",
          title: "Recommendations for the couple",
          teaser: `Align social purposes (${socialBridge}) with practical rituals.`,
          locked: true,
        },
      ],
    },
    {
      id: "breakup",
      heading: "Reason for breakup",
      items: [{ id: "breakup", title: "Reason for breakup", teaser: "Stress-test only — not deterministic.", locked: true }],
    },
    {
      id: "goals",
      heading: "Goals for a couple",
      items: [
        {
          id: "adjust",
          title: "Relationship adjustment goals",
          teaser: `Repair arc ${reduceNumber(a.points.jpoint + b.points.jpoint)}.`,
          locked: true,
        },
        {
          id: "society",
          title: "Integration into society",
          teaser: `Public resonance ${reduceNumber(a.purposes.socialpurpose + b.purposes.socialpurpose)}.`,
          locked: true,
        },
        {
          id: "resources",
          title: "Couple's resources",
          teaser: `Stacked vitality ${reduceNumber(a.points.upoint + b.points.upoint)}.`,
          locked: true,
        },
        {
          id: "forecast",
          title: "Pair forecast",
          teaser: `Year nodes bridge ${reduceNumber(a.points.vpoint + b.points.vpoint)}.`,
          locked: true,
        },
      ],
    },
  ];

  return groups;
}

export function buildCalculationPreview(mode: HeroTabKey, body: Record<string, unknown>): CalculationPreviewData {
  if (mode === "Personal") {
    const name = String(body.name ?? "Reader");
    const dob = String(body.dateOfBirth ?? "");
    const headline = `${name} · ${formatIsoDate(dob)}`;
    const core = computeMatrixFromIso(dob);
    const matrixOverview = core
      ? `Live matrix computed from your birth date (arcana 1–22). Center = ${core.points.epoint}, first synthesis = ${core.points.dpoint}.`
      : "We could not read that birth date — please use the calendar picker (YYYY-MM-DD).";

    return {
      mode,
      headline,
      seoDescription:
        "Destiny Matrix style reading: dynamic arcana grid, health card rows, and purposes derived from your birth date.",
      matrixOverview,
      personalSections: core ? buildPersonalSections(core) : undefined,
      healthCard: core
        ? {
            title: "Personal calculation",
            subtitle: "Health card (computed)",
            rows: buildHealthCardRows(core.chartHeart),
            diagramCaption:
              "Diagram rendering is UI-only for now — all numbers below come from the engine and match the standard octagram formulas.",
          }
        : undefined,
      matrixEngine: core ? toMatrixEngine(dob, core) : undefined,
      cta: {
        primaryLabel: "Save to dashboard",
        secondaryLabel: "Run another preview",
        hrefPrimary: "/signup",
        hrefSecondary: "/#hero",
      },
    };
  }

  if (mode === "Compatibility") {
    const d1 = String(body.partner1Date ?? "");
    const d2 = String(body.partner2Date ?? "");
    const headline = `${formatIsoDate(d1)} + ${formatIsoDate(d2)}`;
    const a = computeMatrixFromIso(d1);
    const b = computeMatrixFromIso(d2);
    const ok = Boolean(a && b);
    const matrixOverview = ok
      ? `Two charts computed separately, then bridged with simple harmonic blends (centers ${a!.points.epoint} & ${b!.points.epoint}).`
      : "One or both birth dates were invalid — use YYYY-MM-DD for each partner.";

    return {
      mode,
      headline,
      seoDescription: "Compatibility view with dynamic teasers built from two birth charts.",
      matrixOverview,
      compatibilityGroups: ok ? buildCompatibilityGroups(a!, b!) : undefined,
      matrixEngine:
        ok && a && b
          ? {
              sourceDate: d1,
              points: { ...a.points },
              purposes: {
                sky: reduceNumber(a.purposes.skypoint + b.purposes.skypoint),
                earth: reduceNumber(a.purposes.earthpoint + b.purposes.earthpoint),
                soulSearching: reduceNumber(a.purposes.perspurpose + b.purposes.perspurpose),
                femaleLine: reduceNumber(a.purposes.femalepoint + b.purposes.femalepoint),
                maleLine: reduceNumber(a.purposes.malepoint + b.purposes.malepoint),
                socialization: reduceNumber(a.purposes.socialpurpose + b.purposes.socialpurpose),
                general: reduceNumber(a.purposes.generalpurpose + b.purposes.generalpurpose),
                planetary: reduceNumber(a.purposes.planetarypurpose + b.purposes.planetarypurpose),
              },
              maleGenerationTriple: [
                reduceNumber(a.points.f1point + b.points.f1point),
                reduceNumber(a.points.fpoint + b.points.fpoint),
                reduceNumber(a.points.f2point + b.points.f2point),
              ],
              femaleGenerationTriple: [
                reduceNumber(a.points.g1point + b.points.g1point),
                reduceNumber(a.points.gpoint + b.points.gpoint),
                reduceNumber(a.points.g2point + b.points.g2point),
              ],
              spiritualKnowledge: reduceNumber(a.purposes.planetarypurpose + b.purposes.planetarypurpose),
            }
          : undefined,
      healthCard:
        ok && a && b
          ? {
              title: "Dual health snapshot",
              subtitle: "Physics / Energy / Emotions per partner (side-by-side energetics)",
              rows: mergeHealthRows(a, b),
              diagramCaption:
                "Compatibility merges chakra rows by adding partner values then reducing to the 1–22 band — informational demo.",
            }
          : undefined,
      cta: {
        primaryLabel: "Unlock full compatibility",
        secondaryLabel: "Adjust dates",
        hrefPrimary: "/signup",
        hrefSecondary: "/#hero",
      },
    };
  }

  const childName = String(body.childName ?? "Child");
  const dob = String(body.childDateOfBirth ?? "");
  const headline = `${childName} · ${formatIsoDate(dob)}`;
  const core = computeMatrixFromIso(dob);
  const matrixOverview = core
    ? `Child chart uses the same deterministic engine as personal mode — interpretations should stay guardian-led and non-clinical.`
    : "Birth date missing or invalid — please pick a valid date.";

  return {
    mode,
    headline,
    seoDescription: "Child matrix preview powered by the same arcana engine with softer copy.",
    matrixOverview,
    childSections: core ? buildChildSections(core) : undefined,
    healthCard: core
      ? {
          title: "Child calculation",
          subtitle: "Health card (computed)",
          rows: buildHealthCardRows(core.chartHeart),
          diagramCaption: "Numbers mirror the personal engine; swap in educator-reviewed language before publishing.",
        }
      : undefined,
    matrixEngine: core ? toMatrixEngine(dob, core) : undefined,
    cta: {
      primaryLabel: "Share with guardian",
      hrefPrimary: "/signup",
    },
  };
}

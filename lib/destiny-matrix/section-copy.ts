import type { MatrixSectionItem } from "@/types/calculation";
import type { DestinyMatrixCore } from "@/lib/destiny-matrix/calculate-points";

const BASE_SECTIONS: Omit<MatrixSectionItem, "teaser" | "body">[] = [
  { id: "qualities", title: "Personal qualities", locked: false },
  { id: "previous-life", title: "Previous life", locked: true },
  { id: "scenario", title: "Scenario of life", locked: true },
  { id: "talents", title: "Talents", locked: true },
  { id: "destiny", title: "Destiny", locked: true },
  { id: "money", title: "Money", locked: true },
  { id: "programs", title: "Programs", locked: true },
  { id: "sexiness", title: "Sexiness", locked: true },
  { id: "parents", title: "Parents", locked: true },
  { id: "kids", title: "Kids", locked: true },
  { id: "relationship", title: "Relationship", locked: true },
  { id: "guidance", title: "Life guidance", locked: true },
  { id: "forecast", title: "Year's forecast", locked: true },
  { id: "brand", title: "Personal brand", locked: true },
  { id: "health", title: "Health", locked: true },
];

export function buildPersonalSections(core: DestinyMatrixCore): MatrixSectionItem[] {
  const { points, purposes } = core;
  return BASE_SECTIONS.map((s) => {
    if (s.id !== "qualities") {
      return {
        ...s,
        teaser: `Arcana anchors from your chart (center ${points.epoint}, synthesis ${points.dpoint}) — replace with licensed copy keyed to your engine.`,
      };
    }
    return {
      ...s,
      teaser: `Core arcana snapshot: day ${points.apoint}, month ${points.bpoint}, year ${points.cpoint}, center ${points.epoint}.`,
      body: `Computed highlights (1–22 band): A=${points.apoint} B=${points.bpoint} C=${points.cpoint} D=${points.dpoint} E=${points.epoint}. Soul line (Sky+Earth)=${purposes.perspurpose}. Social line=${purposes.socialpurpose}. Swap this block for full prose from your content library.`,
    };
  });
}

export function buildChildSections(core: DestinyMatrixCore): MatrixSectionItem[] {
  const { points, purposes } = core;
  return [
    {
      id: "temperament",
      title: "Temperament",
      teaser: `Chart center ${points.epoint}, outer year ring derived from birth date — gentle framing only.`,
      locked: false,
      body: `Numbers for caregivers to discuss, not clinical labels: synthesis ${points.dpoint}, soul blend ${purposes.perspurpose}. Replace with child-safe interpretations.`,
    },
    { id: "talents", title: "Talents", locked: true, teaser: "Derived arcana lines from the same matrix as personal mode." },
    { id: "learning", title: "Learning style", locked: true, teaser: "Map matrix social line to pacing and environment." },
    { id: "family", title: "Family harmony", locked: true, teaser: "Relational nodes from compatibility of household charts later." },
    { id: "health", title: "Wellbeing", locked: true, teaser: "Uses the health card grid — informational only, not medical advice." },
  ];
}

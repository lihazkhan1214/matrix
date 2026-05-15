import type { HealthCardRow } from "@/types/calculation";
import { reduceNumber } from "@/lib/destiny-matrix/reduce";
import type { DestinyChartHeart } from "@/lib/destiny-matrix/calculate-points";

const CHAKRA_DEFS: {
  id: HealthCardRow["id"];
  label: string;
  hint: string;
  p: keyof DestinyChartHeart;
  e: keyof DestinyChartHeart;
  em: keyof DestinyChartHeart;
}[] = [
  { id: "sahasrara", label: "Sahasrara", hint: "Mission, meaning", p: "sahphysics", e: "sahenergy", em: "sahemotions" },
  { id: "ajna", label: "Ajna", hint: "Destiny, egregores", p: "ajphysics", e: "ajenergy", em: "ajemotions" },
  { id: "vissudha", label: "Vissudha", hint: "Destiny, egregores", p: "vishphysics", e: "vishenergy", em: "vishemotions" },
  { id: "anahata", label: "Anahata", hint: "Relationships, picture of the world", p: "anahphysics", e: "anahenergy", em: "anahemotions" },
  { id: "manipura", label: "Manipura", hint: "Status, possessions", p: "manphysics", e: "manenergy", em: "manemotions" },
  { id: "svadhisthana", label: "Svadhisthana", hint: "Love of children, joy", p: "svadphysics", e: "svadenergy", em: "svademotions" },
  { id: "muladhara", label: "Muladhara", hint: "Body, materia", p: "mulphysics", e: "mulenergy", em: "mulemotions" },
];

export function buildHealthCardRows(chart: DestinyChartHeart): HealthCardRow[] {
  const rows: HealthCardRow[] = CHAKRA_DEFS.map((d) => ({
    id: d.id,
    label: d.label,
    hint: d.hint,
    physics: chart[d.p],
    energy: chart[d.e],
    emotions: chart[d.em],
  }));

  const phys = reduceNumber(rows.reduce((s, r) => s + r.physics, 0));
  const ener = reduceNumber(rows.reduce((s, r) => s + r.energy, 0));
  const emo = reduceNumber(rows.reduce((s, r) => s + r.emotions, 0));

  rows.push({
    id: "result",
    label: "Result",
    physics: phys,
    energy: ener,
    emotions: emo,
    hint: "Common energy-zone",
  });

  return rows;
}

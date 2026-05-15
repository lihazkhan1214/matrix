import { calculatePoints } from "@/lib/destiny-matrix/calculate-points";
import { reduceNumber } from "@/lib/destiny-matrix/reduce";
import type { DestinyMatrixCore } from "@/lib/destiny-matrix/calculate-points";

export type ParsedBirthDate = {
  day: number;
  month: number;
  year: number;
};

/** Parse `YYYY-MM-DD` (from `<input type="date">`) as calendar date parts in local time. */
export function parseIsoDateParts(iso: string): ParsedBirthDate | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (!year || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const check = new Date(year, month - 1, day);
  if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) return null;
  return { day, month, year };
}

export function calculateYearDigits(year: number): number {
  let y = 0;
  let remaining = year;
  while (remaining > 0) {
    y += remaining % 10;
    remaining = Math.floor(remaining / 10);
  }
  return reduceNumber(y);
}

export function computeMatrixFromParts(parts: ParsedBirthDate): DestinyMatrixCore {
  const aPoint = reduceNumber(parts.day);
  const bPoint = parts.month;
  const cPoint = calculateYearDigits(parts.year);
  return calculatePoints(aPoint, bPoint, cPoint);
}

export function computeMatrixFromIso(iso: string): DestinyMatrixCore | null {
  const parts = parseIsoDateParts(iso);
  if (!parts) return null;
  return computeMatrixFromParts(parts);
}

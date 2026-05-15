/** Destiny Matrix / Major Arcana band: reduce until value is in 1..22. */
export function reduceNumber(n: number): number {
  let num = Math.trunc(Math.abs(n));
  if (num === 0) return 0;
  while (num > 22) {
    num = (num % 10) + Math.floor(num / 10);
  }
  return num;
}

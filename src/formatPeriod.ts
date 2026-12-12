/** Shows "05/2025 – 05/2025" as "05/2025". */
export function formatPeriod(period: string) {
  const [start, end] = period.split(" – ");
  return end && end !== start ? period : start;
}

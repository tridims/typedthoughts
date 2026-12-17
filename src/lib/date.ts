const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

/**
 * Format a date as a UTC ISO calendar day (`YYYY-MM-DD`).
 *
 * @param date Date to format
 * @returns The UTC calendar day, e.g. `2026-07-08`
 */
export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Format a date as a short UTC-based display string (e.g. `Jul 8, 2026`).
 *
 * Frontmatter dates parse as UTC midnight, so formatting in UTC keeps the
 * displayed day stable regardless of the build machine's timezone.
 *
 * @param date Date to format
 * @returns A display date, e.g. `Jul 8, 2026`
 */
export function formatShortDate(date: Date): string {
  return shortDateFormatter.format(date);
}

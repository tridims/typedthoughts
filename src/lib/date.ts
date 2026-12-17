const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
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

/**
 * Format a date as a month and year display string (e.g. `December 2026`).
 *
 * Formats in UTC so the displayed month stays stable regardless of the build
 * machine's timezone.
 *
 * @param date Date to format
 * @returns A display month and year, e.g. `December 2026`
 */
export function formatMonthYear(date: Date): string {
  return monthYearFormatter.format(date);
}

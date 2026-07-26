// Returns a color for the last workout stat: red if older than 7 days, otherwise blue

/**
 * Formats a date to 'Monday, 11 August 2025' style (includes day of week).
 *
 * @param date Date string, Date object, or timestamp (number)
 * @returns Formatted date string with day of week
 *
 * Example:
 *   formatDateWithDay('2025-08-11'); // 'Monday, 11 August 2025'
 */
export function formatDateWithDay(date: string | Date | number): string {
  const d =
    typeof date === "string" || typeof date === "number"
      ? new Date(date)
      : date;
  const dayOfWeek = d.toLocaleString("default", { weekday: "long" });
  const day = d.getDate();
  const month = d.toLocaleString("default", { month: "long" });
  const year = d.getFullYear();
  return `${dayOfWeek}, ${day} ${month} ${year}`;
}

/**
 * Formats a date to '11 August 2025' style (no day of week).
 */
export function formatDateLong(date: string | Date | number): string {
  const d =
    typeof date === "string" || typeof date === "number"
      ? new Date(date)
      : date;
  const day = d.getDate();
  const month = d.toLocaleString("default", { month: "long" });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}
// src/utils/formatDate.ts

/**
 * Formats a date string (ISO or Date) to 'MMM DD, YYYY' (e.g., 'May 17, 2026').
 * Returns '-' if input is falsy or invalid.
 */
export function formatDisplayDate(
  date: string | Date | null | undefined,
): string {
  if (!date) return "-";
  try {
    const d = typeof date === "string" ? new Date(date) : date;
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "-";
  }
}

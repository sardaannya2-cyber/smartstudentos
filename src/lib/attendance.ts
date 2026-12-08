export interface AttendanceResult {
  percent: number;
  /** Consecutive classes to attend to reach the target (0 if already there). */
  needed: number;
  /** Classes that can be missed while staying at or above the target. */
  canSkip: number;
}

export function calcAttendance(attended: number, total: number, target: number): AttendanceResult | null {
  if (!Number.isFinite(attended) || !Number.isFinite(total) || !Number.isFinite(target)) return null;
  if (total <= 0 || attended < 0 || attended > total || target <= 0 || target > 100) return null;
  const t = target / 100;
  const percent = (attended / total) * 100;
  let needed = 0;
  let canSkip = 0;
  if (attended / total < t) {
    needed = t >= 1 ? Infinity : Math.ceil((t * total - attended) / (1 - t) - 1e-9);
  } else {
    canSkip = Math.floor(attended / t - total + 1e-9);
  }
  return { percent, needed, canSkip };
}

/** Whole days from `today` to an ISO date (YYYY-MM-DD); negative when past. */
export function daysUntil(isoDate: string, today: Date): number {
  const d = new Date(isoDate + "T00:00:00");
  const t = new Date(today);
  t.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - t.getTime()) / 86400000);
}

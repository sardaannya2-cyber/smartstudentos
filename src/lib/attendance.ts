
export interface AttendanceResult {
  percent: number;
  /** Consecutive classes to attend to reach the target (0 if already there). */
  needed: number;
  /** Classes that can be missed while staying at or above the target. */
  canSkip: number;
}

export function calcAttendance(
  attended: number,
  total: number,
  target: number
): AttendanceResult | null {
  if (
    !Number.isFinite(attended) ||
    !Number.isFinite(total) ||
    !Number.isFinite(target)
  ) {
    return null;
  }

  if (
    total <= 0 ||
    attended < 0 ||
    attended > total ||
    target <= 0 ||
    target > 100
  ) {
    return null;
  }

  const currentAttendance = attended / total;
  const targetRatio = target / 100;
  const percent = currentAttendance * 100;

  let needed = 0;
  let canSkip = 0;

  if (currentAttendance < targetRatio) {
    if (target === 100) {
      needed = Infinity;
    } else {
      needed = Math.ceil(
        (targetRatio * total - attended) / (1 - targetRatio) - 1e-9
      );
    }
  } else {
    canSkip = Math.floor(
      attended / targetRatio - total + 1e-9
    );
  }

  return {
    percent,
    needed,
    canSkip,
  };
}

/** Whole days from today to an ISO date (YYYY-MM-DD). */
export function daysUntil(isoDate: string, today: Date): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return NaN;
  }

  const d = new Date(`${isoDate}T00:00:00`);
  const t = new Date(today);

  if (Number.isNaN(d.getTime()) || Number.isNaN(t.getTime())) {
    return NaN;
  }

  t.setHours(0, 0, 0, 0);

  return Math.round(
    (d.getTime() - t.getTime()) / 86400000
  );
}

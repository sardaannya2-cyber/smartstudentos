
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
    !Number.isInteger(attended) ||
    !Number.isInteger(total) ||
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
        (targetRatio * total - attended) /
          (1 - targetRatio) - 1e-9
      );
    }
  } else {
    canSkip = Math.max(
      0,
      Math.floor(
        attended / targetRatio - total + 1e-9
      )
    );
  }

  return {
    percent,
    needed,
    canSkip,
  };
}

/**
 * Whole days from today to an ISO date (YYYY-MM-DD).
 * Returns a negative number for past dates.
 */
export function daysUntil(
  isoDate: string,
  today: Date
): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return NaN;
  }

  const [year = NaN, month = NaN, day = NaN] = isoDate.split("-").map(Number);

  const targetDate = new Date(Date.UTC(year, month - 1, day));

  // Reject invalid calendar dates such as February 30.
  if (
    targetDate.getUTCFullYear() !== year ||
    targetDate.getUTCMonth() !== month - 1 ||
    targetDate.getUTCDate() !== day ||
    Number.isNaN(today.getTime())
  ) {
    return NaN;
  }

  const todayDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  return Math.round(
    (targetDate.getTime() - todayDate) / 86400000
  );
}


import { describe, expect, it } from "vitest";
import { calcAttendance, daysUntil } from "@/lib/attendance";

describe("attendance calculator", () => {
  it("counts classes needed to reach the target", () => {
    // 60/100 at 75%: need x with (60+x)/(100+x) >= .75 → x = 60
    expect(calcAttendance(60, 100, 75)?.needed).toBe(60);
  });
  it("counts classes that can be skipped above target", () => {
    // 90/100 at 75%: 90/(100+y) >= .75 → y = 20
    expect(calcAttendance(90, 100, 75)?.canSkip).toBe(20);
  });
  it("rejects attended greater than total", () => {
    expect(calcAttendance(11, 10, 75)).toBeNull();
  });
});

describe("exam countdown", () => {
  it("returns days until a future date", () => {
    expect(daysUntil("2026-01-11", new Date("2026-01-01T15:00:00"))).toBe(10);
  });
});

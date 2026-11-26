import { describe, expect, it } from "vitest";
import { getMinimumTime, isDateTimeInPast, toDateKey } from "./date";

describe("task date and time validation", () => {
  const now = new Date(2026, 10, 26, 10, 30, 45);
  const today = toDateKey(now);

  it("rounds the minimum time up to the next selectable minute", () => {
    expect(getMinimumTime(today, now)).toBe("10:31");
    expect(getMinimumTime("2026-11-27", now)).toBe("");
  });

  it("rejects past dates and times, but accepts now or a future date", () => {
    expect(isDateTimeInPast("2026-11-25", "", now)).toBe(true);
    expect(isDateTimeInPast(today, "10:30", now)).toBe(true);
    expect(isDateTimeInPast(today, "10:31", now)).toBe(false);
    expect(isDateTimeInPast("2026-11-27", "08:00", now)).toBe(false);
    expect(isDateTimeInPast(today, "", now)).toBe(false);
  });
});

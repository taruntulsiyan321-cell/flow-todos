import assert from "node:assert/strict";
import { test } from "bun:test";
import { summarizeTimeUse } from "./time-use.ts";

test("derives daily minutes and shares from saved time classes", () => {
  const summary = summarizeTimeUse([
    { time_class: "study", start_time: "2026-12-09T08:00:00Z", end_time: "2026-12-09T09:30:00Z", duration_minutes: 90 },
    { time_class: "productive", start_time: "2026-12-09T09:30:00Z", end_time: "2026-12-09T10:00:00Z", duration_minutes: 30 },
    { time_class: "wasted", start_time: "2026-12-09T10:00:00Z", end_time: "2026-12-09T10:30:00Z", duration_minutes: 30 },
  ]);

  assert.equal(summary.totalMinutes, 150);
  assert.deepEqual(summary.byClass.study, { minutes: 90, share: 60 });
  assert.deepEqual(summary.byClass.productive, { minutes: 30, share: 20 });
  assert.deepEqual(summary.byClass.wasted, { minutes: 30, share: 20 });
});

test("includes elapsed minutes for an ongoing timer", () => {
  const nowMs = Date.parse("2026-12-09T10:30:00Z");
  const summary = summarizeTimeUse([
    { time_class: "wasted", start_time: "2026-12-09T10:00:00Z", end_time: null, duration_minutes: null },
  ], nowMs);

  assert.equal(summary.totalMinutes, 30);
  assert.equal(summary.byClass.wasted.minutes, 30);
  assert.equal(summary.byClass.wasted.share, 100);
});

test("returns zero shares when nothing has been logged", () => {
  const summary = summarizeTimeUse([]);

  assert.equal(summary.totalMinutes, 0);
  assert.equal(summary.byClass.productive.share, 0);
  assert.equal(summary.byClass.study.share, 0);
  assert.equal(summary.byClass.wasted.share, 0);
  assert.equal(summary.byClass.personal.share, 0);
});
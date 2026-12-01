import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, dayRange, previousDay } from "./days.mjs";

test("a day runs midnight to midnight Eastern, in winter and summer", () => {
  assert.deepEqual(dayRange("2026-11-30"), { start: "2026-11-30T05:00:00Z", end: "2026-12-01T04:59:59Z" });
  assert.deepEqual(dayRange("2026-07-04"), { start: "2026-07-04T04:00:00Z", end: "2026-07-05T03:59:59Z" });
});

test("days the clocks change are 23 and 25 hours long", () => {
  assert.deepEqual(dayRange("2026-03-08"), { start: "2026-03-08T05:00:00Z", end: "2026-03-09T03:59:59Z" });
  assert.deepEqual(dayRange("2026-11-01"), { start: "2026-11-01T04:00:00Z", end: "2026-11-02T04:59:59Z" });
});

test("consecutive days neither overlap nor leave a gap", () => {
  let date = "2026-01-01";
  for (let count = 0; count < 800; count++) {
    const next = addDays(date, 1);
    assert.equal(Date.parse(dayRange(date).end) + 1000, Date.parse(dayRange(next).start), date);
    date = next;
  }
});

test("previousDay is yesterday in Eastern time", () => {
  assert.equal(previousDay(new Date("2026-12-01T04:59:59Z")), "2026-11-29");
  assert.equal(previousDay(new Date("2026-12-01T05:15:00Z")), "2026-11-30");
  assert.equal(previousDay(new Date("2026-07-05T05:15:00Z")), "2026-07-04");
  assert.equal(previousDay(new Date("2026-12-01T16:08:24Z")), "2026-11-30");
});

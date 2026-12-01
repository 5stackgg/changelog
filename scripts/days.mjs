// A changelog day runs from midnight to midnight Eastern, where daylight
// saving makes the UTC offset vary and two days a year 23 and 25 hours long.
export const TIME_ZONE = "America/New_York";

const calendar = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  hourCycle: "h23",
});

export function addDays(date, count) {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + count);
  return day.toISOString().slice(0, 10);
}

export function previousDay(now = new Date()) {
  const parts = Object.fromEntries(calendar.formatToParts(now).map(({ type, value }) => [type, value]));
  return addDays(`${parts.year}-${parts.month}-${parts.day}`, -1);
}

// 05:00 UTC is midnight in winter and 01:00 in summer, both before the 02:00
// clock change, so the hour it shows is how far past midnight it is.
function startOf(date) {
  const start = new Date(`${date}T05:00:00Z`);
  start.setUTCHours(start.getUTCHours() - Number(clock.format(start)));
  return start;
}

function stamp(instant) {
  return instant.toISOString().replace(".000Z", "Z");
}

// The first and last second of a day, as GitHub search takes them.
export function dayRange(date) {
  const end = startOf(addDays(date, 1));
  end.setUTCSeconds(end.getUTCSeconds() - 1);
  return { start: stamp(startOf(date)), end: stamp(end) };
}

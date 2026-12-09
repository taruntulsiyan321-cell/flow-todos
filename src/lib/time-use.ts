export const TIME_CLASSES = [
  { key: "productive", label: "Productive" },
  { key: "study", label: "Study" },
  { key: "wasted", label: "Wasted" },
  { key: "personal", label: "Personal / Break" },
] as const;

export type TimeClass = (typeof TIME_CLASSES)[number]["key"];

export type TimeUseEntry = {
  time_class: TimeClass;
  start_time: string;
  end_time: string | null;
  duration_minutes: number | null;
};

export type TimeClassTotals = Record<TimeClass, { minutes: number; share: number }>;

export function timeLogDurationMinutes(entry: TimeUseEntry, nowMs = Date.now()) {
  if (entry.duration_minutes !== null) return Math.max(0, entry.duration_minutes);

  const startMs = Date.parse(entry.start_time);
  const endMs = entry.end_time ? Date.parse(entry.end_time) : nowMs;
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) return 0;
  return Math.max(0, Math.round((endMs - startMs) / 60_000));
}

export function summarizeTimeUse(entries: TimeUseEntry[], nowMs = Date.now()) {
  const byClass: TimeClassTotals = {
    productive: { minutes: 0, share: 0 },
    study: { minutes: 0, share: 0 },
    wasted: { minutes: 0, share: 0 },
    personal: { minutes: 0, share: 0 },
  };

  for (const entry of entries) {
    byClass[entry.time_class].minutes += timeLogDurationMinutes(entry, nowMs);
  }

  const totalMinutes = TIME_CLASSES.reduce(
    (total, timeClass) => total + byClass[timeClass.key].minutes,
    0,
  );

  for (const timeClass of TIME_CLASSES) {
    const minutes = byClass[timeClass.key].minutes;
    byClass[timeClass.key].share = totalMinutes > 0
      ? Math.round((minutes / totalMinutes) * 1000) / 10
      : 0;
  }

  return { totalMinutes, byClass };
}
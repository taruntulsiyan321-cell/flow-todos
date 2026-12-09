# Time-use classification

## What will change
- Add a clear classification to every time entry: Productive, Study, Wasted, or Personal / Break.
- Keep the existing activity name and category, while making classification part of quick logs, timers, and manual entries.
- Add a daily utilization summary with minutes and shares by classification, so the selected day shows where logged time went.
- Preserve existing records with reasonable defaults and keep the labels user-selected rather than guessing what counts as wasted.

## Technical details
- Add a constrained `time_class` field to `public.time_logs`, backfill Study and Personal/Break from existing categories, and default other existing entries to Productive.
- Update Time Log reads/writes and add focused tests for the classification summaries.
- Keep the current app theme, date navigation, and undo behavior.

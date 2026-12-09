ALTER TABLE public.time_logs
  ADD COLUMN time_class text;

UPDATE public.time_logs
SET time_class = CASE lower(coalesce(category, ''))
  WHEN 'study' THEN 'study'
  WHEN 'personal' THEN 'personal'
  WHEN 'break' THEN 'personal'
  ELSE 'productive'
END;

ALTER TABLE public.time_logs
  ALTER COLUMN time_class SET DEFAULT 'productive',
  ALTER COLUMN time_class SET NOT NULL,
  ADD CONSTRAINT time_logs_time_class_check
    CHECK (time_class IN ('productive', 'study', 'wasted', 'personal'));
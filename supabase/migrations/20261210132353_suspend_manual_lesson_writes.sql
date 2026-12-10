-- Pause manual writes until the automatic integration is designed and verified.
drop policy if exists lessons_insert_own on public.lessons;
revoke insert (student_id, completed_at, duration_minutes, summary) on public.lessons from authenticated;
